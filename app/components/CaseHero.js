"use client";

import { useEffect, useRef } from "react";

// Case hero, as on the reference: the image drifts down at 30% of the scroll speed and its panel
// tilts back in 3D and shrinks while the page content slides up over it.
export default function CaseHero({ src, alt }) {
  const heroRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const panel = panelRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tk = 0;
    const run = () => {
      tk = 0;
      const s = Math.max(0, window.scrollY);
      const h = hero.offsetHeight || 1;
      if (s > h * 1.6) return; // covered by the content, nothing to draw
      const p = Math.min(1, s / (h * 0.5));
      const e = 1 - Math.pow(1 - p, 2);
      hero.style.transform = `translate3d(0,${(s * 0.3).toFixed(1)}px,0)`;
      panel.style.transform = `translate3d(0,${(s * 0.1).toFixed(1)}px,0) rotateX(${(67 * e).toFixed(2)}deg) scale(${(1 - 0.27 * e).toFixed(4)})`;
    };
    const req = () => {
      if (!tk) tk = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    run();
    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      cancelAnimationFrame(tk);
    };
  }, []);

  return (
    <div className="chero" ref={heroRef}>
      <div className="chero-in" ref={panelRef}>
        <img src={src} alt={alt} />
      </div>
    </div>
  );
}
