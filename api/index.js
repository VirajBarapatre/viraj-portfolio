import { gzip } from "node:zlib";
import { promisify } from "node:util";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const staticRoot = path.join(__dirname, "../dist/client");
let server;

// Persist only the UTC day and page. Never store request parameters or identifiers.
async function countView(req, pathname, status) {
  if (
    req.method !== "GET" ||
    status !== 200 ||
    req.headers.dnt === "1" ||
    req.headers["sec-gpc"] === "1" ||
    req.headers["sec-fetch-dest"] !== "document"
  )
    return;
  const day = new Date().toISOString().slice(0, 10);
  const page = pathname === "/" ? "home" : pathname;
  if (page !== "home" && !/^projects\/[a-z0-9-]{1,50}$/.test(page.slice(1))) return;
  if (process.env.PORTFOLIO_LOCAL_STATS === "1") {
    const dir = path.resolve(".local");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, day + ".log"), page + "\n");
  } else if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    const response = await fetch(process.env.KV_REST_API_URL, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.KV_REST_API_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["HINCRBY", "portfolio:" + day, page, 1]),
      signal: AbortSignal.timeout(600),
    });
    if (!response.ok) throw new Error("Count unavailable");
  }
}

const contentTypeMap = {
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".json": "application/json; charset=utf-8",
};

const staticExtensions = new Set(Object.keys(contentTypeMap));

function contentTypeFor(filePath) {
  return contentTypeMap[path.extname(filePath).toLowerCase()] || "application/octet-stream";
}

async function getServer() {
  if (!server) {
    const imported = await import("../dist/server/server.js");
    server = imported.default ?? imported;
  }
  return server;
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  if (!chunks.length) return null;
  return Buffer.concat(chunks);
}

const compress = promisify(gzip);
async function send(req, res, data) {
  if (
    data.length > 1024 &&
    !res.hasHeader("content-encoding") &&
    /^(text\/|application\/(json|javascript|xml))/.test(String(res.getHeader("content-type")))
  ) {
    res.appendHeader("Vary", "Accept-Encoding");
    if (/(?:^|,)\s*gzip\s*(?:,|$)/i.test(req.headers["accept-encoding"] || "")) {
      data = await compress(data);
      res.removeHeader("content-length");
      res.setHeader("content-encoding", "gzip");
    }
  }
  res.end(data);
}
async function tryServeStatic(pathname, req, res) {
  const relativePath = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  const safePath = path.normalize(relativePath);
  const filePath = path.join(staticRoot, safePath);
  const relative = path.relative(staticRoot, filePath);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    return false;
  }

  try {
    const data = await fs.readFile(filePath);
    res.statusCode = 200;
    res.setHeader("content-type", contentTypeFor(filePath));
    if (relative.startsWith("assets" + path.sep))
      res.setHeader("cache-control", "public,max-age=31536000,immutable");
    else res.setHeader("cache-control", "public,max-age=3600");
    await send(req, res, data);
    return true;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  const protocol = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers.host || "localhost";
  const url = new URL(req.url || "/", `${protocol}://${host}`);

  if (staticExtensions.has(path.extname(url.pathname))) {
    const served = await tryServeStatic(url.pathname, req, res);
    if (served) return;
  }

  const headers = new Headers();
  Object.entries(req.headers).forEach(([key, value]) => {
    if (!value) return;
    if (Array.isArray(value)) {
      value.forEach((v) => headers.append(key, v));
    } else {
      headers.set(key, value);
    }
  });

  const body = await readBody(req);
  const requestInit = {
    method: req.method,
    headers,
    body: body?.length ? body : undefined,
  };

  const request = new Request(url.toString(), requestInit);
  const serverEntry = await getServer();
  const response = await serverEntry.fetch(request);

  const count = countView(req, url.pathname, response.status).catch(() =>
    console.warn("View count unavailable"),
  );
  res.statusCode = response.status;
  response.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });

  const buffer = Buffer.from(await response.arrayBuffer());
  await send(req, res, buffer);
  await count;
}
