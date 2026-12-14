"use client";

import { useEffect, useRef } from "react";

// Large centred line between case sections; words light up one by one as it scrolls through the view
export default function Statement({ text }) {
  const ref = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    const spans = [...el.querySelectorAll("span")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = 1));
      return;
    }
    let tk = 0;
    const run = () => {
      tk = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lit = p * spans.length * 1.15;
      spans.forEach((s, i) => (s.style.opacity = Math.min(1, Math.max(0.2, lit - i)).toFixed(3)));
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
    <section className="stmt rule">
      <div className="blur"></div>
      <h2 ref={ref}>
        {words.map((w, i) => (
          <span key={i}>{w + (i < words.length - 1 ? " " : "")}</span>
        ))}
      </h2>
    </section>
  );
}
