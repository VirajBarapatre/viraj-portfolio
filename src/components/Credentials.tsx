import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { motionAllowed } from "../lib/motion";
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Expand,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";

const groups = [
  {
    label: "Certifications",
    icon: BadgeCheck,
    items: [
      {
        id: "oci-ai",
        name: "OCI 2025 AI Foundations Associate",
        issuer: "Oracle",
        date: "Sep 2025",
      },
      { id: "computer-science", name: "Computer Science", issuer: "Codecademy", date: "Aug 2025" },
    ],
  },
  {
    label: "Courses & training",
    icon: BookOpen,
    items: [
      {
        id: "power-bi",
        name: "BI Dashboards with Power BI",
        issuer: "Codecademy",
        date: "Sep 2025",
      },
      { id: "python", name: "Learn Python 3", issuer: "Codecademy", date: "Sep 2025" },
      {
        id: "php-mysql",
        name: "PHP and MySQL",
        issuer: "EduPyramids, SINE, IIT Bombay",
        date: "Jun 2025",
      },
      {
        id: "postgresql",
        name: "RDBMS PostgreSQL",
        issuer: "Spoken Tutorial Project, IIT Bombay",
        date: "Jan 2025",
      },
    ],
  },
  {
    label: "Job simulations",
    icon: BriefcaseBusiness,
    items: [
      {
        id: "citi",
        name: "Technology Software Development",
        issuer: "Citi · Forage",
        date: "Jun 2026",
      },
      { id: "goldman-sachs", name: "Risk", issuer: "Goldman Sachs · Forage", date: "Jun 2026" },
      { id: "deloitte", name: "Technology", issuer: "Deloitte · Forage", date: "Jun 2025" },
    ],
  },
];
const credentials = groups.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.label, icon: group.icon })),
);

function CertificateImage({
  item,
  direction,
}: {
  item: (typeof credentials)[number];
  direction: number;
}) {
  const [displayed, setDisplayed] = useState(item.id);
  const changing = displayed !== item.id;
  return (
    <div className="certificate-stage" data-direction={direction}>
      {changing && (
        <img
          key={displayed}
          src={"/certificates/" + displayed + ".jpg"}
          alt=""
          aria-hidden="true"
        />
      )}
      <img
        key={item.id}
        className={changing ? "incoming" : "loaded"}
        onLoad={() => setDisplayed(item.id)}
        src={"/certificates/" + item.id + ".jpg"}
        alt={item.name + " certificate for Viraj Barapatre"}
      />
    </div>
  );
}
export function Credentials() {
  const list = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState(1);
  function rearrange(update: () => void) {
    const grid = list.current;
    if (!grid || !motionAllowed()) {
      update();
      return;
    }
    const height = grid.getBoundingClientRect().height;
    const before = new Map(
      Array.from(grid.querySelectorAll<HTMLElement>(".credential"))
        .filter((card) => card.offsetHeight)
        .map((card) => [card, card.getBoundingClientRect()]),
    );
    grid.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    flushSync(update);
    const target = grid.offsetHeight;
    const timing = { duration: 300, easing: "cubic-bezier(.2,.75,.25,1)" };
    for (const card of grid.querySelectorAll<HTMLElement>(".credential")) {
      if (!card.offsetHeight) continue;
      const start = before.get(card),
        end = card.getBoundingClientRect();
      const from = start
        ? { translate: start.left - end.left + "px " + (start.top - end.top) + "px" }
        : { opacity: 0, translate: "0 8px" };
      card.animate([from, { translate: "0 0", opacity: 1 }], timing);
    }
    if (height !== target)
      grid.animate(
        [
          { height: height + "px", overflow: "clip" },
          { height: target + "px", overflow: "clip" },
        ],
        timing,
      );
  }
  const [expanded, expand] = useState(false);
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(0);
  const visible = credentials.filter((entry) => filter === "All" || entry.group === filter);
  const current = visible[index];
  function move(step: number) {
    setDirection(step);
    setIndex((previous) => (previous + step + visible.length) % visible.length);
  }
  return (
    <section tabIndex={-1} id="credentials" className="section">
      <div className="heading">
        <h2>Credentials</h2>
        <div className="filters" role="group" aria-label="Filter credentials">
          {["All", ...groups.map((g) => g.label)].map((label) => (
            <button
              key={label}
              aria-pressed={filter === label}
              onClick={() => {
                rearrange(() => {
                  setFilter(label);
                  expand(false);
                  setIndex(0);
                });
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div
        className={"credential-list" + (!expanded && filter === "All" ? " compact" : "")}
        ref={list}
      >
        {visible.map(({ id, name, issuer, date, icon: Icon, group }, i) => (
          <Dialog key={id}>
            <DialogTrigger asChild>
              <button className="credential" onClick={() => setIndex(i)} aria-haspopup="dialog">
                <span className="credential-meta">
                  <Icon />
                  {group}
                  <Expand />
                </span>
                <span className="credential-name">{name}</span>
                <span className="credential-info">
                  {issuer}
                  <span>{date}</span>
                </span>
              </button>
            </DialogTrigger>
            <DialogContent
              className="viewer certificate-viewer"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") move(1);
                if (e.key === "ArrowLeft") move(-1);
              }}
            >
              <div aria-live="polite">
                <DialogTitle className="viewer-title">{current.name}</DialogTitle>
                <DialogDescription>
                  {current.issuer} · {current.date}
                </DialogDescription>
              </div>
              <CertificateImage item={current} direction={direction} />
              <div className="viewer-actions">
                <a
                  href={"/certificates/" + current.id + ".pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open PDF <ArrowUpRight />
                </a>
                <button aria-label="Previous certificate" onClick={() => move(-1)}>
                  <ChevronLeft />
                </button>
                <span>
                  {index + 1} / {visible.length}
                </span>
                <button aria-label="Next certificate" onClick={() => move(1)}>
                  <ChevronRight />
                </button>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
      {filter === "All" && (
        <button
          className="expand-list"
          aria-expanded={expanded}
          onClick={() => {
            rearrange(() => expand(!expanded));
            if (expanded) document.getElementById("credentials")?.scrollIntoView();
          }}
        >
          {expanded ? "Show fewer credentials" : "Show all 9 credentials"}
        </button>
      )}
    </section>
  );
}
