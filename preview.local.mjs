import { createServer } from "node:http";
import handler from "./api/index.js";
if (!process.env.CI) process.env.PORTFOLIO_LOCAL_STATS = "1";
createServer(handler).listen(5173, "127.0.0.1", () => console.log("ready"));
