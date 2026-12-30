import { useEffect } from "react";

export const motionAllowed = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

export function transitionFor(type: string) {
  return motionAllowed() ? { types: [type] } : false;
}

// Keep all content visible until its first entry. Deep links never wait for an animation.
export function useReveals() {
  useEffect(() => {
    if (!motionAllowed() || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          const el = entry.target;
          if (
            !motionAllowed() ||
            entry.boundingClientRect.top < 80 ||
            el.matches(":target") ||
            el.closest(":target")
          )
            continue;
          const paper = el.matches(".paper");
          const row = el.matches(".row");
          el.animate(
            [
              {
                opacity: paper ? 0.82 : 0.68,
                transform: paper ? "scale(.985)" : row ? "translateX(-9px)" : "translateY(10px)",
              },
              { opacity: 1, transform: "none" },
            ],
            { duration: paper ? 420 : 320, easing: "cubic-bezier(.2,.7,.2,1)" },
          );
        }
      },
      { rootMargin: "0px 0px -16px" },
    );
    const nodes = document.querySelectorAll(
      ".section .heading,.section > h2,.paper,.bio,.section .row",
    );
    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top >= window.innerHeight) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);
}
