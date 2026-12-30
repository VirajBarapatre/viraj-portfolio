import { useEffect, useRef } from "react";

export const cloudSrcSet = [400, 520, 600, 900, 1200]
  .map((width) => `/work/trefoil-${width}.avif?v=1 ${width}w`)
  .join(", ");
export const cloudSizes = "(max-width:740px) min(77.44vw, 295px), (max-width:1300px) 41vw, 534px";

export function PointCloud() {
  const artwork = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const frame = artwork.current;
    const element = frame?.querySelector("img");
    if (!frame || !element) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    const release = () => {
      element.style.rotate = "";
    };
    motion.addEventListener("change", release);
    const tilt = (event: PointerEvent) => {
      if (!motion.matches) return;
      const { left, top, width, height } = frame.getBoundingClientRect();
      const x = (event.clientX - left) / width - 0.5;
      const y = (event.clientY - top) / height - 0.5;
      element.style.rotate = [-y, x, 0.12].join(" ") + " " + Math.hypot(x, y) * 24 + "deg";
    };

    frame.addEventListener("pointermove", tilt);
    frame.addEventListener("pointerleave", release);
    return () => {
      motion.removeEventListener("change", release);
      frame.removeEventListener("pointermove", tilt);
      frame.removeEventListener("pointerleave", release);
    };
  }, []);
  return (
    <div ref={artwork} className="art" aria-hidden="true">
      <picture style={{ display: "contents" }}>
        <source type="image/avif" srcSet={cloudSrcSet} sizes={cloudSizes} />
        <img
          alt=""
          width="1200"
          height="1060"
          src="/work/trefoil-600.webp?v=2"
          srcSet={cloudSrcSet.replaceAll(".avif?v=1", ".webp?v=2")}
          sizes={cloudSizes}
          fetchPriority="high"
          decoding="async"
          draggable={false}
        />
      </picture>
      <i />
      <i />
      <i />
      <i />
    </div>
  );
}
