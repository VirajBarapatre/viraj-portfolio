import { transitionFor } from "../lib/motion";
import { useDemo, demoQuery } from "../lib/use-demo";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Database,
  Network,
  ScanEye,
  MessagesSquare,
  Fingerprint,
  ChartNoAxesCombined,
  Github,
  Expand,
  ChevronLeft,
  ChevronRight,
  Link2,
} from "lucide-react";
import { Assistant } from "./Assistant";
import { Pricing, PricingResult, Anomalies } from "./Charts";
import { slugs } from "../lib/portfolio";
import { designs, projects as descriptions } from "../lib/project-data";
import { Architecture } from "./Architecture";
import { evaluation } from "../lib/demo-data.json";
import { Link, useNavigate, useLocation, useHydrated } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const github = "https://github.com/VirajBarapatre/";
const reports = [
  ["overview", "Market overview"],
  ["stock", "Stock detail"],
  ["pipeline-health", "Pipeline health"],
];
function Market() {
  const [report, choose] = useDemo("report", 0);
  const [src, name] = reports[report];
  return (
    <div>
      <div className="choices">
        {reports.map(([, label], i) => (
          <button key={label} aria-pressed={report === i} onClick={() => choose(i)}>
            {label}
          </button>
        ))}
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <button className="report" aria-label={"Expand " + name}>
            <img
              loading="lazy"
              fetchPriority="low"
              width="1200"
              height="675"
              src={"/work/" + src + "-preview.webp"}
              srcSet={`/work/${src}-560.webp 560w, /work/${src}-preview.webp 720w`}
              sizes="(max-width: 740px) calc(88vw - 46px), (max-width: 900px) 82vw, min(56vw, 720px)"
              alt={name + " Power BI report"}
            />
            <span className="report-expand">
              Enlarge <Expand />
            </span>
          </button>
        </DialogTrigger>
        <DialogContent className="viewer wide">
          <DialogTitle>{name}</DialogTitle>
          <DialogDescription>Power BI · Nifty 50 market pipeline</DialogDescription>
          <a href={"/work/" + src + ".png"} target="_blank" rel="noreferrer">
            <img src={"/work/" + src + ".png"} alt={name + " Power BI report"} />
            <span className="report-original">
              Open full resolution <ArrowUpRight aria-hidden="true" />
            </span>
          </a>
        </DialogContent>
      </Dialog>
      <small>Power BI report · Full resolution available in the viewer.</small>
    </div>
  );
}
const paths = [
  [
    "Search",
    "Which project uses Airflow?",
    "FAISS",
    "Find the market pipeline README and cite the description of ingestion.",
  ],
  [
    "Query",
    "How many records match a filter?",
    "SQLite",
    "Count matching rows in the read-only database. Check the filter before reporting the result.",
  ],
  [
    "Calculate",
    "What percentage is 37 out of 40?",
    "Calculator",
    "Divide 37 by 40 and multiply by 100 to get 92.5%.",
  ],
  [
    "Decline",
    "What is the applicant’s unlisted salary?",
    "Refusal",
    "The documents contain no salary information. Decline to guess.",
  ],
] as const;
function Decisions() {
  const [index, set] = useDemo("decision", 0);
  const [, question, tool, answer] = paths[index];
  return (
    <div className="decision">
      <b>Trace an example decision</b>
      <div className="choices">
        {paths.map(([label], i) => (
          <button key={label} aria-pressed={index === i} onClick={() => set(i)}>
            {label}
          </button>
        ))}
      </div>
      <div key={index} aria-live="polite">
        <p>{question}</p>
        <b>→ {tool}</b>
        <p>{answer}</p>
      </div>
      <small>Illustrative routes, separate from the measured benchmark.</small>
    </div>
  );
}
const groups = [
  ["Single tool", 14, 14],
  ["Multi-step", 10, 10],
  ["Refusals", 10, 10],
  ["Adversarial", 3, 6],
] as const;
export function Evaluation({ hero = false }: { hero?: boolean } = {}) {
  const [mode, setMode] = useDemo("tool", 0);
  const [local, setLocal] = useState(false);
  const tool = hero ? local : !!mode;
  const setTool = hero ? setLocal : (value: boolean) => setMode(+value);
  return (
    <div className="eval">
      <div className="choices">
        <button aria-pressed={!tool} onClick={() => setTool(false)}>
          Answer quality
        </button>
        <button aria-pressed={tool} onClick={() => setTool(true)}>
          Tool selection
        </button>
      </div>
      <strong>{tool ? 39 : 37} / 40</strong>
      <p>{tool ? "Correct tool choices" : "Correct answers"}</p>
      {groups.map(([name, hits, n]) => {
        const score = tool && n === 6 ? 5 : hits;
        return (
          <div className="matrix" key={name}>
            <span>{name}</span>
            <div>
              {Array.from({ length: n }, (_, i) => (
                <i key={i} className={i >= score ? "miss" : ""} />
              ))}
            </div>
            {score}/{n}
          </div>
        );
      })}
      <small>One dot per question · Coral marks a miss · 12 Nov 2026</small>
      {!hero && <Decisions />}
    </div>
  );
}
const events = ["Entry detected", "Second arrival", "Exit detected"];
function Campus() {
  const [frame, seek] = useDemo("frame", 0);
  return (
    <div>
      <div className="frame">
        <svg
          viewBox="0 0 500 220"
          className="plot"
          role="img"
          aria-label="Illustrated campus entrance with event markers"
        >
          <path
            d="M0 140H500 M210 140L70 220M290 140L430 220 M0 175H500 M0 205H500 M40 140V50H195V140 M305 140V50H460V140 M195 140V16H305V140 M214 140V40H286V140"
            fill="none"
            stroke="#6387a4"
            strokeWidth="2"
          />
          {[60, 106, 152, 323, 369, 415].map((x) => (
            <path key={x} d={"M" + x + " 64h26v30h-26z m0 41h26v25h-26z"} fill="#233b59" />
          ))}
          {(frame === 0 ? [175] : frame === 1 ? [224, 315] : [340]).map((x) => (
            <g key={x} transform={"translate(" + x + " 105)"}>
              <circle cy="5" r="10" fill="#aac7df" />
              <path
                d="M-9 24v18l-4 34M9 24v18l4 34M-18 45V28Q0 10 18 28V45"
                fill="none"
                stroke="#aac7df"
                strokeWidth="7"
              />
              <rect
                x="-29"
                y="-14"
                width="58"
                height="102"
                fill="none"
                stroke="#74dfda"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>
      </div>
      <div className="choices event-track">
        {events.map((name, i) => (
          <button key={name} aria-pressed={frame === i} onClick={() => seek(i)}>
            00:{[12, 24, 39][i]}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {events[frame]} · Event {frame + 1} of 3
      </p>
      <small>Illustrated event review · Sample timestamps and figures, no student footage.</small>
    </div>
  );
}
const projects = descriptions.map((project, i) => ({
  ...project,
  icon: [Database, Network, ChartNoAxesCombined, Fingerprint, MessagesSquare, ScanEye][i],
  Demo: [Market, Evaluation, Pricing, Anomalies, Assistant, Campus][i],
}));
export function Projects({
  index: active,
  standalone = false,
}: {
  index: number;
  standalone?: boolean;
}) {
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const rail = useRef<HTMLDivElement>(null);
  const swipe = useRef<[number, number] | null>(null);
  const [copied, setCopied] = useState(false);
  const slug = slugs[active];
  const path = "/projects/" + slug;
  const design = designs[slug];
  useEffect(() => {
    const row = rail.current;
    const item = row?.children[active] as HTMLElement | undefined;
    if (row && item && row.scrollWidth > row.clientWidth) {
      row.scrollLeft = item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2;
    }
    setCopied(false);
  }, [active]);
  function choose(i: number) {
    if (i === active) return;
    const top = document.getElementById("projects");
    if (top && top.getBoundingClientRect().top < -110) top.scrollIntoView();
    const next = slugs[(i + projects.length) % projects.length];
    void navigate({
      to: "/",
      viewTransition: transitionFor(i < active ? "project-back" : "project-forward"),
      search: { project: next },
      hash: "projects",
      resetScroll: false,
      hashScrollIntoView: false,
    });
  }
  async function copyLink() {
    const url = new URL(path + demoQuery(location.search), location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy project link", url);
    }
  }
  const p = projects[active];
  const Demo = p.Demo;
  const query = demoQuery(useLocation().searchStr);
  const previous = (active + projects.length - 1) % projects.length,
    next = (active + 1) % projects.length;
  if (standalone)
    return (
      <article id="projects" className="study section" key={slug}>
        <div className="eyebrow">
          <p.icon /> {p.category} · {active === 5 ? "Team research" : "Personal project"} · 0
          {active + 1} / 06
        </div>
        <h1 className="case-title">{p.title}</h1>
        <div className="finding">
          <strong>
            {
              [
                "≈37,000 rows",
                "37/40 answers",
                "50 prices",
                "150 profiles",
                "Two modes",
                "IEEE RECCAP",
              ][active]
            }
          </strong>
          {active === 2 ? <PricingResult /> : <p>{p.result}</p>}
        </div>
        <div className="source">
          <a href={github + p.repo} target="_blank" rel="noreferrer">
            <Github /> Source code <ArrowUpRight />
          </a>
          {p.host && (
            <a href={p.host} target="_blank" rel="noreferrer">
              Open hosted app <ArrowUpRight />
            </a>
          )}
          {active === 5 && (
            <a href="https://ieeexplore.ieee.org/document/11724117">
              IEEE paper <ArrowUpRight />
            </a>
          )}
          <button data-copied={copied} disabled={!hydrated} onClick={copyLink}>
            <Link2 /> <span role="status">{copied ? "Link copied" : "Copy demo link"}</span>
          </button>
        </div>
        {p.host && (
          <p className="host-note">
            {active === 2
              ? "Render may need time to start. Try the simulator below while it loads."
              : "Streamlit may ask you to wake the app. Local answers are available immediately."}
          </p>
        )}
        <div className="showcase">
          <h2>
            {
              [
                "Inspect the reports",
                "Explore the benchmark",
                "Test a price",
                "Set a review threshold",
                "Ask a question",
                "Review a timestamp",
              ][active]
            }
          </h2>
          <fieldset className="demo" aria-label={p.title + " demo"} disabled={!hydrated}>
            <Demo />
          </fieldset>
          {active === 2 && (
            <p>
              On {evaluation.heldout.toLocaleString("en-US")} held-out rows from{" "}
              {evaluation.rows.toLocaleString("en-US")} synthetic records, Extra Trees achieved{" "}
              {evaluation.rmse} units RMSE. Predicting the training mean gave {evaluation.baseline}.
              This random split tests similar records, so future demand remains untested.
            </p>
          )}
          <Architecture index={active} standalone />
        </div>
        <div className="notes">
          {[
            ["The problem", p.problem],
            ["My approach", p.solution],
            ["Limitations", design.constraint],
            ["Next experiment", design.next],
          ].map(([title, body]) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <nav aria-label="More case studies">
          <Link
            to="/projects/$slug"
            params={{ slug: slugs[previous] }}
            viewTransition={transitionFor("case-back")}
          >
            <small>← Previous</small>
            {projects[previous].title}
          </Link>
          <Link
            to="/projects/$slug"
            params={{ slug: slugs[next] }}
            viewTransition={transitionFor("case-forward")}
          >
            <small>Next →</small>
            {projects[next].title}
          </Link>
        </nav>
      </article>
    );
  return (
    <section tabIndex={-1} id="projects" className="section">
      <div className="heading">
        <h2>Selected projects</h2>
        <a href={github + "?tab=repositories"}>
          All repositories <ArrowUpRight />
        </a>
      </div>
      <label className="project-picker">
        Choose a project
        <select
          disabled={!hydrated}
          value={active}
          onChange={(e) => choose(Number(e.target.value))}
        >
          {projects.map(({ title }, i) => (
            <option key={title} value={i}>
              {i + 1}. {title}
            </option>
          ))}
        </select>
      </label>
      <div className="workbench">
        <div
          ref={rail}
          className="selector"
          role="group"
          aria-label="Choose a project"
          onKeyDown={(e) => {
            if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
            e.preventDefault();
            const i =
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? projects.length - 1
                  : (active + projects.length + (e.key === "ArrowUp" ? -1 : 1)) % projects.length;
            choose(i);
            (rail.current?.children[i] as HTMLButtonElement)?.focus();
          }}
        >
          {projects.map(({ title, icon: Icon, category }, i) => (
            <button
              disabled={!hydrated}
              key={title}
              aria-pressed={active === i}
              onClick={() => choose(i)}
            >
              <Icon />
              <span>
                {title}
                <small>{category}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="pager">
          <button
            disabled={!hydrated}
            aria-label="Previous project"
            onClick={() => choose(active - 1)}
          >
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            {active + 1} of {projects.length}
          </span>
          <div className="dots">
            {projects.map((item, i) => (
              <i key={item.title} className={i === active ? "current" : ""} />
            ))}
          </div>
          <button disabled={!hydrated} aria-label="Next project" onClick={() => choose(active + 1)}>
            <ChevronRight />
          </button>
        </div>
        <div
          className="showcase"
          onTouchStart={(e) => {
            const t = e.touches[0];
            swipe.current =
              e.touches.length === 1 &&
              !(e.target as Element).closest("a,button,input,select,iframe,.graph")
                ? [t.clientX, t.clientY]
                : null;
          }}
          onTouchEnd={(e) => {
            if (!swipe.current) return;
            const [x, y] = swipe.current;
            swipe.current = null;
            const t = e.changedTouches[0],
              dx = t.clientX - x;
            if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(t.clientY - y) * 2)
              choose(active + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="project-body" key={active}>
            <div className="case-heading">
              <h3>{p.title}</h3>
              <button
                className="copy-link"
                data-copied={copied}
                disabled={!hydrated}
                onClick={copyLink}
                aria-label="Copy project link"
                title="Copy project link"
              >
                <Link2 />
              </button>
            </div>
            <span className="copy-note" role="status">
              {copied ? "Project link copied" : ""}
            </span>
            <p>{p.intro}</p>
            <fieldset className="demo" aria-label={p.title + " demo"} disabled={!hydrated}>
              <Demo />
            </fieldset>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <Architecture index={active} standalone={standalone} />
            <details>
              <summary>Case study</summary>
              {[
                ["Problem", p.problem],
                ["Approach", p.solution],
                [
                  "Outcome",
                  active === 2
                    ? "Compare the selected price with the baseline and the best of 50 sampled prices in the chart above."
                    : p.result,
                ],
                ["Limitations", design.constraint],
                ["Next experiment", design.next],
              ].map(([title, body]) => (
                <p key={title}>
                  <b>{title} </b>
                  {body}
                </p>
              ))}
            </details>
            <div className="source">
              <Link
                to="/projects/$slug"
                params={{ slug }}
                search={Object.fromEntries(
                  Array.from(new URLSearchParams(query), ([key, value]) => [key, Number(value)]),
                )}
                viewTransition={transitionFor("case-forward")}
              >
                Full case study <ArrowRight />
              </Link>
              <a href={github + p.repo} target="_blank" rel="noreferrer">
                <Github />
                Source code
                <ArrowUpRight />
              </a>
              {p.host && (
                <a href={p.host} target="_blank" rel="noreferrer">
                  Hosted app (may sleep)
                  <ArrowUpRight />
                </a>
              )}
              {p.Demo === Campus && (
                <a href="/#research">
                  Research
                  <ArrowRight />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
