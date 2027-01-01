import { ResumeChooser } from "../components/ResumeChooser";
import { useReveals } from "../lib/motion";
import { ThemeSwitch } from "../components/ThemeSwitch";
import { metadata, slugs } from "../lib/portfolio";
import { Projects, Evaluation } from "../components/Projects";
import { AskButton } from "../components/Assistant";
import { Credentials } from "../components/Credentials";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Network,
  ChartNoAxesCombined,
  Database,
  Code2,
  Copy,
  Check,
  MapPin,
  BookOpen,
  ChartScatter,
  Orbit,
} from "lucide-react";
import { PointCloud, cloudSrcSet, cloudSizes } from "../components/PointCloud";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { project?: string } =>
    typeof search.project === "string" && slugs.some((s) => s === search.project)
      ? { project: search.project }
      : {},
  head: () => {
    const meta = metadata(
      "/",
      "Viraj Barapatre | AI & Data Engineer",
      "Explore Viraj Barapatre’s AI evaluations, data pipelines, fintech experience and IEEE research.",
      "ProfilePage",
    );
    return {
      ...meta,
      links: [
        ...meta.links,
        {
          rel: "preload",
          as: "image",
          type: "image/avif",
          imageSrcSet: cloudSrcSet,
          imageSizes: cloudSizes,
          fetchPriority: "high" as const,
        },
      ],
    };
  },
  component: Portfolio,
});
const github = "https://github.com/VirajBarapatre";
const linkedin = "https://www.linkedin.com/in/viraj-barapatre/";
const email = "virajbarapatre@outlook.com";
const paper = "https://ieeexplore.ieee.org/document/11724117";
const sections = [
  "Home",
  "Projects",
  "Research",
  "About",
  "Experience",
  "Skills",
  "Credentials",
  "Contact",
];
const skillIcons = [Network, Database, ChartNoAxesCombined, Code2];
const skills = [
  ["AI & machine learning", "scikit-learn, TensorFlow, PyTorch, OpenCV, LangGraph, FAISS"],
  ["Data engineering", "Python, SQL, PostgreSQL, MySQL, BigQuery, dbt, Airflow"],
  ["Analytics & reporting", "Pandas, NumPy, Power BI, Excel, Chart.js"],
  ["Software development", "FastAPI, Django, Flask, React, Docker, pytest, GitHub Actions"],
];
function Socials() {
  return (
    <div className="socials">
      <a aria-label="GitHub" href={github}>
        <Github />
      </a>
      <a aria-label="LinkedIn" href={linkedin}>
        <Linkedin />
      </a>
      <a aria-label="Email Viraj" href={"mailto:" + email}>
        <Mail />
      </a>
    </div>
  );
}
function PageTools({ variant }: { variant: string }) {
  return (
    <div className={"utilities " + variant}>
      <ThemeSwitch /> <ResumeChooser />
    </div>
  );
}
function Portfolio() {
  useReveals();
  const { project } = Route.useSearch();
  const [active, setActive] = useState("Home"),
    [menu, setMenu] = useState(false),
    [copied, setCopied] = useState(false);
  const [chart, showChart] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const nodes = sections.map((s) => document.getElementById(s.toLowerCase())!);
    function update() {
      const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      const credentials = document.getElementById("credentials")!;
      const filtering =
        (credentials.contains(document.activeElement) &&
          credentials.getBoundingClientRect().top >= -5) ||
        (location.hash === "#credentials" && credentials.getBoundingClientRect().top >= 0);
      const current = nodes.reduce(
        (last, node, i) => (node.getBoundingClientRect().top <= 145 ? i : last),
        0,
      );
      setActive(atBottom ? (filtering ? "Credentials" : "Contact") : sections[current]);
    }
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    const events = ["scroll", "resize", "hashchange", "focusin"];
    events.forEach((type) => window.addEventListener(type, update));
    update();
    return () => {
      observer.disconnect();
      events.forEach((type) => window.removeEventListener(type, update));
    };
  }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy email address", email);
    }
  }
  return (
    <>
      <a className="skip-content" href="#main">
        Skip to content
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            setMenu(false);
            toggle.current?.focus();
          }
        }}
      >
        <div
          className="wrap bar"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
          }}
        >
          <a className="brand" href="#home" onClick={() => setMenu(false)}>
            <img width="40" height="40" src="/favicon.svg" alt="" />
            Viraj Barapatre
          </a>
          <PageTools variant="mobile" />
          <button
            ref={toggle}
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            aria-controls="nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav className={menu ? "open" : ""} id="nav">
            {sections.map((s) => (
              <a
                key={s}
                aria-current={active === s ? "location" : undefined}
                href={"#" + s.toLowerCase()}
                onClick={() => {
                  setMenu(false);
                  setActive(s);
                  document.getElementById(s.toLowerCase())?.focus({ preventScroll: true });
                }}
              >
                {s}
              </a>
            ))}
          </nav>
          <PageTools variant="desktop" />
        </div>
      </header>
      <main id="main" tabIndex={-1} className="wrap" onClick={() => setMenu(false)}>
        <section tabIndex={-1} id="home" className="hero">
          {" "}
          <div className="hero-copy">
            <div className="intro">
              <span className="eyebrow place">
                <MapPin />
                Nagpur, India
              </span>
              <h1>
                Viraj Barapatre<span>.</span>
              </h1>
              <p className="role">AI &amp; Data Engineer</p>
              <p className="summary">
                I build systems that make errors easier to find, from a market dashboard that flags
                bad data to an AI agent tested on misleading questions.
              </p>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  View projects <ArrowDown />
                </a>
                <AskButton />
              </div>
              <div className="hero-links">
                <Socials />
                <a href="#contact">
                  Ask about availability <ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-stack" id="hero-display">
              <div className="cloud-layer" inert={chart}>
                <PointCloud />
              </div>
              <div className="hero-results" inert={!chart}>
                <div className="eyebrow">Agent evaluation</div>
                <Evaluation hero />
              </div>
            </div>
            <button
              className="visual-toggle"
              aria-controls="hero-display"
              onClick={() => showChart(!chart)}
            >
              {chart ? (
                <>
                  <Orbit />
                  View point cloud
                </>
              ) : (
                <>
                  <ChartScatter />
                  Explore agent results
                </>
              )}
            </button>
          </div>
          <div className="stats">
            {[
              ["50,000+", "Daily records validated", "#experience"],
              ["35%", "Less processing time", "#experience"],
              ["600/600", "SIG CodeSignal · résumé", "/resume.pdf"],
              ["1", "IEEE publication", "#research"],
            ].map(([value, label, href]) => (
              <div key={label}>
                <a
                  href={href}
                  className="metric"
                  target={href.endsWith("pdf") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  <strong>{value}</strong>
                  <span>
                    {label} <ArrowUpRight />
                  </span>
                </a>
              </div>
            ))}
          </div>
        </section>
        <Projects
          index={Math.max(
            0,
            slugs.findIndex((s) => s === project),
          )}
        />
        <section tabIndex={-1} id="research" className="section">
          <div className="paper">
            <div>
              <h2>Research</h2>
              <div className="eyebrow">
                <BookOpen />
                IEEE RECCAP 2026
              </div>
              <span>IIT Palakkad · Co-author</span>
            </div>
            <div>
              <h3>
                CampusEye: An AI-Driven Real-Time Surveillance System for Enhanced Campus Security
              </h3>
              <p>
                How can a campus team find relevant moments in video without watching every frame? I
                built the event review interface and tested YOLOv8 and SmolVLM on video feeds.
              </p>
              <p className="authors">
                K. Navghare, K. Prayagi, M. Wanjari, <b>V. Barapatre</b> &amp; A. Thomas
              </p>
              <a href={paper} target="_blank" rel="noreferrer">
                Read on IEEE Xplore <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
        <section tabIndex={-1} id="about" className="section bio">
          <img
            width="200"
            height="200"
            src="/portrait-small.webp"
            srcSet="/portrait-192.webp 192w, /portrait-288.webp 288w, /portrait-small.webp 480w, /portrait.jpg 1004w"
            sizes="(max-width: 740px) 94px, min(21.12vw, 225px)"
            loading="lazy"
            fetchPriority="low"
            alt="Viraj Barapatre"
          />
          <div>
            <h2>About me</h2>
            <p>
              I’m a computer science graduate from Nagpur. At Trust Fintech, I traced discrepancies
              between reports back to the source records. I take the same approach with AI agents,
              checking which tools they choose and what evidence supports their answers.
            </p>
            <a href="#contact">
              Discuss a role <ArrowUpRight />
            </a>
          </div>
        </section>
        <section tabIndex={-1} id="experience" className="section">
          <h2>Experience &amp; education</h2>
          <div className="row">
            <time>Dec 2025 – Jun 2026</time>
            <div>
              <h3>Data Science &amp; Quantitative Intern</h3>
              <b>Trust Fintech Limited · Nagpur</b>
              <p>
                I wrote Python pipelines to validate over 50,000 transaction records a day.
                Processing time fell by 35% while data integrity held at 99.9%.
              </p>
              <p>
                I also traced discrepancies to their source, tuned PostgreSQL and MySQL queries, and
                built Power BI dashboards for operations teams.
              </p>
            </div>
          </div>
          <div className="row">
            <time>2022 – Jun 2026</time>
            <div>
              <h3>B.Tech in Computer Science &amp; Engineering</h3>
              <b>G.H. Raisoni College of Engineering · Nagpur</b>
              <p>Artificial Intelligence specialization · CGPA 8.09/10</p>
            </div>
          </div>
        </section>
        <section tabIndex={-1} id="skills" className="section">
          <h2>Technical skills</h2>
          {skills.map(([name, tools], i) => {
            const Icon = skillIcons[i];
            return (
              <div className="row" key={name}>
                <b>
                  <Icon />
                  {name}
                </b>
                <span>{tools}</span>
              </div>
            );
          })}
        </section>
        <Credentials />
        <section tabIndex={-1} id="contact" className="section">
          <svg className="wave" viewBox="0 0 600 220" fill="none" aria-hidden="true">
            {Array.from({ length: 32 }, (_, i) => (
              <path
                key={i}
                d={`M0 ${168 + i} C180 ${94 - 5 * i} 288 ${310 - i * 3} 410 ${116 + i * 2} S570 ${12 + 6 * i} 600 ${40 + i * 4}`}
              />
            ))}
          </svg>
          <h2>Get in touch</h2>
          <p>For project inquiries, roles or availability, reach me by email or LinkedIn.</p>
          <div className="mail">
            <a href={"mailto:" + email}>{email}</a>
            <button data-copied={copied} onClick={copy} aria-label="Copy email address">
              {copied ? <Check /> : <Copy />}
            </button>
            <span role="status">{copied ? "Copied" : ""}</span>
          </div>
          <Socials />
        </section>
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} Viraj Ravindra Barapatre
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
