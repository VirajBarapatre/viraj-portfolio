import { flushSync } from "react-dom";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

function subscribe(change: () => void) {
  window.addEventListener("themechange", change);
  return () => window.removeEventListener("themechange", change);
}
export function ThemeSwitch() {
  const light = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
  const label = light ? "Use dark theme" : "Use light theme";
  return (
    <button
      className="theme"
      aria-label={label}
      title={label}
      onClick={() => {
        const theme = light ? "dark" : "light";
        const apply = () => {
          document.documentElement.dataset.theme = theme;
          flushSync(() => window.dispatchEvent(new Event("themechange")));
        };
        apply();
        try {
          localStorage.setItem("portfolio-theme", theme);
        } catch {
          /* Storage may be disabled. */
        }
      }}
    >
      {light ? <Moon /> : <Sun />}
    </button>
  );
}
