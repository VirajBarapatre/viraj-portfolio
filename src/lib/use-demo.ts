import { useLocation, useNavigate } from "@tanstack/react-router";
const ranges = {
  report: [0, 2],
  product: [0, 2],
  price: [0, 49],
  threshold: [38, 78],
  frame: [0, 2],
  tool: [0, 1],
  decision: [0, 3],
  profile: [0, 150],
  stage: [0, 4],
};
type Key = keyof typeof ranges;
export function demoQuery(raw: string) {
  const input = new URLSearchParams(raw),
    out = new URLSearchParams();
  for (const k of Object.keys(ranges) as Key[]) {
    const value = input.get(k),
      [min, max] = ranges[k];
    if (value && /^\d{1,3}$/.test(value) && +value >= min && +value <= max)
      out.set(k, String(+value));
  }
  const str = out.toString();
  return str ? "?" + str : "";
}
export function useDemo(key: Key, initial: number) {
  const location = useLocation(),
    navigate = useNavigate();
  const v = new URLSearchParams(demoQuery(location.searchStr)).get(key);
  function set(value: number, extra: Partial<Record<Key, number>> = {}) {
    const search = {
      ...location.search,
      [key]: value,
      ...extra,
      ...(key === "product" ? { price: 25 } : {}),
    };
    void navigate({
      to: ".",
      search,
      hash: location.hash,
      replace: true,
      resetScroll: false,
      hashScrollIntoView: false,
    });
  }
  return [v === null ? initial : Number(v), set] as const;
}
