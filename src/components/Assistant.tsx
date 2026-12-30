import { projects } from "../lib/project-data";
import { slugs } from "../lib/portfolio";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, MessagesSquare } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "./ui/dialog";

const hosted = "https://virajs-ask-my-portfolio.streamlit.app/";
export function Assistant({ close }: { close?: (href: string) => void }) {
  const [history, setHistory] = useState<{ question: string; answer: string[] }[]>([]);
  const [live, setLive] = useState(false);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!live) return;
    const timer = setTimeout(() => setSlow(true), 12000);
    return () => clearTimeout(timer);
  }, [live]);
  const context = useRef(-1);
  const messages = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = messages.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history]);
  async function ask(q: string) {
    if (!q.trim()) return;
    const { retrieve } = await import("../lib/retrieve");
    const answer = retrieve(q.trim(), context.current);
    context.current = slugs.findIndex(
      (slug, i) =>
        answer[3] === "/projects/" + slug ||
        answer[3] === "https://github.com/VirajBarapatre/" + projects[i].repo,
    );
    setHistory((h) => [...h.slice(-9), { question: q.trim(), answer }]);
  }
  return (
    <div className="assistant">
      <div className="choices modes">
        <button aria-pressed={!live} onClick={() => setLive(false)}>
          Local answers
        </button>
        <button
          aria-pressed={live}
          onClick={() => {
            if (!live) setSlow(false);
            setLive(true);
          }}
        >
          Live RAG <ArrowUpRight />
        </button>
      </div>
      {live ? (
        <div className="remote">
          <small>
            Hosted by Streamlit. Only questions entered inside this app go to the hosted service. If
            it’s asleep, switch to local answers or{" "}
            <a href={hosted} target="_blank" rel="noreferrer">
              open the full app
            </a>
            .
          </small>
          {slow && (
            <button className="text-action" onClick={() => setLive(false)}>
              Still waiting? Continue locally
            </button>
          )}
          <iframe
            title="Ask My Portfolio on Streamlit"
            src={hosted + "?embedded=true"}
            referrerPolicy="no-referrer"
          />
        </div>
      ) : (
        <>
          <div className="messages" ref={messages} role="log" aria-label="Portfolio answers">
            {!history.length && <p>What would you like to know about Viraj?</p>}
            {history.map(({ question: q, answer: response }, i) => {
              const [, answer, label, href] = response;
              return (
                <div key={i}>
                  <div className="question">{q}</div>
                  <p>{answer}</p>
                  {!close && (
                    <div className="evidence-path" aria-label="Local answer source">
                      Question →{" "}
                      {href.includes("certificate")
                        ? "Credential"
                        : href.includes("projects")
                          ? "Project notes"
                          : href.includes("resume")
                            ? "Résumé"
                            : href.includes("contact")
                              ? "Contact"
                              : "Portfolio"}{" "}
                      → {label === "Contact Viraj" ? "Ask directly" : "Source"}
                    </div>
                  )}
                  <a
                    href={!close && href.startsWith("#") ? "/" + href : href}
                    onClick={(event) => {
                      if (close && href.startsWith("#") && !event.ctrlKey && !event.metaKey) {
                        event.preventDefault();
                        close(href);
                      }
                    }}
                    target={href.startsWith("#") ? undefined : "_blank"}
                    rel="noreferrer"
                  >
                    {label}
                    <ArrowUpRight />
                  </a>
                </div>
              );
            })}
          </div>
          <div className="suggestions">
            {(context.current >= 0
              ? ["Results", "Limitations", "Source code", "Next experiment"]
              : ["Internship", "Best data engineering project", "IEEE paper", "Skills"]
            ).map((q) => (
              <button key={q} onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const form = event.currentTarget;
              ask(String(new FormData(form).get("question")));
              form.reset();
            }}
          >
            <input
              aria-label="Question about Viraj"
              name="question"
              placeholder="Ask about a project or skill…"
              maxLength={200}
              required
              autoComplete="off"
            />
            <button aria-label="Send question">
              <ArrowUp />
            </button>
          </form>
          <small>Local questions stay in this tab. Live RAG connects to Streamlit.</small>
        </>
      )}
    </div>
  );
}
export function AskButton() {
  const [open, setOpen] = useState(false);
  const destination = useRef("");
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="btn ask">
          <MessagesSquare />
          Ask Viraj’s portfolio
        </button>
      </DialogTrigger>
      <DialogContent
        className="ask-window"
        onCloseAutoFocus={(event) => {
          const href = destination.current;
          if (!href) return;
          destination.current = "";
          event.preventDefault();
          requestAnimationFrame(() => {
            const target = document.getElementById(href.slice(1));
            if (!target) return;
            window.location.hash = href;
            target.focus({ preventScroll: true });
            target.scrollIntoView();
          });
        }}
      >
        <DialogTitle>Ask my portfolio</DialogTitle>
        <DialogDescription>Explore my background, projects and research.</DialogDescription>
        <Assistant
          close={(href) => {
            destination.current = href;
            setOpen(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
