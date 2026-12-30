import { useDemo } from "../lib/use-demo";

import { useHydrated } from "@tanstack/react-router";
import {
  ChevronRight,
  ChartCandlestick,
  Workflow,
  Database,
  GitBranch,
  ChartColumn,
} from "lucide-react";
import { slugs } from "../lib/portfolio";

import { designs } from "../lib/project-data";
export function Architecture({ index, standalone }: { index: number; standalone: boolean }) {
  const ready = useHydrated();
  const [requested, set] = useDemo("stage", 0);
  const stage = Math.min(requested, designs[slugs[index]].steps.length - 1);
  const { steps } = designs[slugs[index]];
  return (
    <div className="architecture">
      {standalone ? <h3>How it works</h3> : <h4>How it works</h4>}
      <div
        className={index === 0 ? "stages pipeline" : "stages"}
        role="group"
        aria-label="Architecture steps"
      >
        {steps.map(([label], i) => {
          const Icon = [ChartCandlestick, Workflow, Database, GitBranch, ChartColumn][i];
          return (
            <button disabled={!ready} key={label} aria-pressed={stage === i} onClick={() => set(i)}>
              {index === 0 && <Icon aria-hidden className="flow-icon" />}
              {label}
              {i < steps.length - 1 && <ChevronRight aria-hidden />}
            </button>
          );
        })}
      </div>
      {index === 0 && (
        <div className="trace-line" aria-hidden="true">
          <span key={stage} style={{ width: ((stage + 1) / steps.length) * 100 + "%" }} />
        </div>
      )}
      <p key={stage} aria-live="polite">
        {steps[stage][1]}
      </p>
    </div>
  );
}
