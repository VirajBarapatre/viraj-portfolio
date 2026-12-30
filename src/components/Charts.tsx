import { useDemo } from "../lib/use-demo";
import { motionAllowed } from "../lib/motion";
import { useRef, useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { prices, alerts } from "../lib/demo-data.json";

const money = (v: number) =>
  v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const dollars = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD" });
function useScenario() {
  const [product, select] = useDemo("product", 0),
    [index, move] = useDemo("price", 25);
  const { name, points, cost } = prices[product];
  const profit = points.map(([x, y]) => (x - cost) * y);
  const max = Math.max(...profit);
  return {
    product,
    select,
    index,
    move,
    name,
    points,
    cost,
    profit,
    max,
    best: profit.indexOf(max),
  };
}
export function PricingResult() {
  const { name, points, index, profit, max, best } = useScenario();
  return (
    <p aria-live="polite">
      {name} at {dollars(points[index][0])} gives {money(profit[index])} in simulated profit.{" "}
      {best === index
        ? "This is the highest of the 50 prices tested."
        : "The highest modeled profit is " + money(max) + " at " + dollars(points[best][0]) + "."}
    </p>
  );
}
const delta = (n: number) => (n > 0 ? "+" : "") + n;
function Axes({
  left,
  bottom,
  high,
  low,
  start,
  end,
  children,
}: {
  left: string;
  bottom: string;
  high: string;
  low: string;
  start: string;
  end: string;
  children: React.ReactNode;
}) {
  return (
    <div className="axes">
      <small>{left}</small>
      <div className="scale">
        <span>{high}</span>
        <span>{low}</span>
      </div>
      <div className="graph">{children}</div>
      <div className="x-axis">
        <span>{start}</span>
        {bottom}
        <span>{end}</span>
      </div>
    </div>
  );
}
// Announce the settled value once. The intermediate frames are purely visual.
function Reading({ value, format = String }: { value: number; format?: (n: number) => string }) {
  const node = useRef<HTMLSpanElement>(null);
  const [initial] = useState(value);
  const shown = useRef(value);
  useEffect(() => {
    const el = node.current;
    if (!el) return;
    const start = shown.current;
    if (!motionAllowed() || start === value) {
      shown.current = value;
      el.textContent = format(value);
      return;
    }
    const time = performance.now();
    let raf = 0;
    function step(now: number) {
      const t = Math.min(1, Math.max(0, (now - time) / 210));
      shown.current = Math.round(start + (value - start) * (1 - (1 - t) ** 3));
      if (node.current) node.current.textContent = format(shown.current);
      if (t < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, format]);
  return (
    <>
      <span ref={node} aria-hidden="true">
        {format(initial)}
      </span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}
export function Pricing() {
  const { product, select, index, move, name, points, cost, profit, max, best } = useScenario();
  const [hover, inspect] = useState<number | null>(null);
  const min = Math.min(...profit);
  const y = (i: number) => 150 - (140 * (profit[i] - min)) / (max - min || 1);
  const [price, units] = points[index];
  const pick = (el: SVGSVGElement, x: number) => {
    const box = el.getBoundingClientRect();
    return Math.max(0, Math.min(49, Math.round(((x - box.left) / box.width) * 49)));
  };
  const cursor = hover ?? index;
  return (
    <div>
      <div className="choices">
        {prices.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={i === product}
            onClick={() => {
              select(i);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="readings" aria-live="polite">
        {(
          [
            ["Demand", <Reading value={Math.round(units)} />],
            ["Revenue", <Reading value={Math.round(price * units)} format={money} />],
            ["Profit", <Reading value={Math.round(profit[index])} format={money} />],
          ] as const
        ).map(([label, value]) => (
          <div key={label}>
            {label}
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="comparison" aria-label={name + " modeled profit comparison"}>
        {(
          [
            ["Baseline", 25],
            ["Selected", index],
            ["Best sampled", best],
          ] as const
        ).map(([label, i]) => (
          <div key={label}>
            <span>{label}</span>
            <meter
              min={Math.min(0, min)}
              max={max}
              value={profit[i]}
              aria-label={label + " profit"}
            />{" "}
            <b>{money(profit[i])}</b>
          </div>
        ))}
      </div>
      <Axes
        left="Projected profit"
        high={money(max)}
        low={money(min)}
        start={money(points[0][0])}
        end={money(points[49][0])}
        bottom="Unit price"
      >
        <svg
          viewBox="0 0 490 160"
          onPointerMove={(e) => inspect(pick(e.currentTarget, e.clientX))}
          onPointerLeave={() => inspect(null)}
          onClick={(e) => move(pick(e.currentTarget, e.clientX))}
          role="img"
          aria-label="Projected profit by price. Use the unit price slider to select a point."
        >
          <polyline
            points={profit.map((_, i) => [i * 10, y(i)].join(",")).join(" ")}
            stroke="var(--blue)"
            strokeWidth="3"
            fill="none"
          />
          <path d={"M" + cursor * 10 + " 0v160"} stroke="currentColor" strokeDasharray="4 4" />
          <circle cx={index * 10} cy={y(index)} r="7" fill="var(--violet)" />
        </svg>
        {hover !== null && (
          <span
            className="tip"
            style={{ left: Math.max(23, Math.min(77, (hover / 49) * 100)) + "%" }}
          >
            {dollars(points[hover][0])} → {money(profit[hover])}
          </span>
        )}
      </Axes>
      <label>
        Unit price · {dollars(price)}
        <input
          type="range"
          aria-label="Unit price"
          aria-valuetext={price.toFixed(2) + " dollars"}
          min={0}
          max={49}
          value={index}
          onChange={(e) => move(+e.target.value)}
        />
      </label>
      <div className="tools">
        <button className="text-action" onClick={() => move(profit.indexOf(max))}>
          Show highest profit
        </button>
        <button
          onClick={() => {
            move(25);
            inspect(null);
          }}
        >
          <RotateCcw />
          Reset
        </button>
      </div>
      <p aria-live="polite">
        {profit[index] > profit[25] ? "+" : ""}
        {money(profit[index] - profit[25])} profit vs. {dollars(points[25][0])} baseline price
      </p>
      <small>
        50 price points · Synthetic data · Assumed cost {money(cost)} per unit. Revenue and profit
        use unrounded demand on a January weekday with no promotion.
      </small>
    </div>
  );
}
export function Anomalies() {
  const [cut, set] = useDemo("threshold", 60),
    [hover, show] = useState<number | null>(null),
    [pinned, pin] = useDemo("profile", 0);
  const point = hover ?? (pinned ? pinned - 1 : null);
  const queue = alerts
    .map((a, i) => ({ score: a[2], i }))
    .filter((a) => a.score >= cut)
    .sort((a, b) => b.score - a.score);
  const count = (n: number) => alerts.filter((a) => a[2] >= n).length;
  const total = count(cut);
  const selected = point === null ? null : alerts[point];
  return (
    <div>
      <div className="readings" aria-live="polite">
        <div>
          Flagged for review
          <strong>
            <Reading value={total} /> / {alerts.length}
          </strong>
        </div>
        <div>
          vs. threshold 60
          <strong>
            <Reading value={total - count(60)} format={delta} />
          </strong>
        </div>
      </div>
      <Axes left="Transaction amount" high="1,000" low="0" bottom="Transactions" start="0" end="34">
        <svg
          viewBox="0 0 510 200"
          role="img"
          aria-label="Transaction count and amount for 150 profiles. Larger coral circles are flagged."
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") show(null);
          }}
        >
          {alerts.map(([x, y, r], i) => (
            <circle
              key={i}
              cx={x * 15}
              cy={200 - y / 5}
              r={r >= cut ? 6 : 3.5}
              fill={r >= cut ? "var(--coral)" : "var(--blue)"}
              opacity={r >= cut ? 1 : 0.65}
              onPointerEnter={() => show(i)}
              onClick={() => pin(i + 1)}
            />
          ))}
        </svg>
        {selected && (
          <span className="tip">
            {selected[0]} tx · {selected[1]} amount · score {selected[2]}
          </span>
        )}
      </Axes>
      <label>
        Alert threshold · {cut}/100
        <input
          type="range"
          aria-label="Alert threshold"
          min={38}
          max={78}
          value={cut}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <div className="tools">
        <button
          onClick={() => {
            show(null);
            pin(point === null ? 1 : 1 + ((point + 1) % alerts.length));
          }}
        >
          Inspect next profile
        </button>
        <button
          onClick={() => {
            set(60, { profile: 0 });
            show(null);
          }}
        >
          <RotateCcw />
          Reset
        </button>
      </div>
      <div className="review-queue">
        <b>Highest scores in the queue</b>
        <div className="choices">
          {queue.slice(0, 3).map(({ score, i }) => (
            <button
              key={i}
              aria-pressed={pinned === i + 1}
              onClick={() => {
                show(null);
                pin(i + 1);
              }}
            >
              #{i + 1} · {score}/100
            </button>
          ))}
          {!total && <small>No profiles reach this threshold.</small>}
        </div>
        <small>
          Choose a profile to inspect its activity. A high score warrants review and cannot
          establish fraud.
        </small>
      </div>
      <small aria-live="polite">
        {selected
          ? "Profile " +
            (point! + 1) +
            " · " +
            selected[0] +
            " transactions · amount " +
            selected[1] +
            " · score " +
            selected[2] +
            " · " +
            (selected[2] >= cut ? "flagged" : "below threshold")
          : "Raise the threshold to reduce the review queue. Larger coral points are flagged. This example uses Isolation Forest scores on synthetic data."}
      </small>
    </div>
  );
}
