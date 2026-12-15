"use client";

import { useEffect, useRef } from "react";

// Case hero, from the reference's own settings:
// - the hero drifts down at 30% of the scroll speed (parallax speed 70), the panel at 10% (speed 90)
// - the panel tilts back toward rotateX 90deg / scale .6 as you scroll; measured on the reference it
//   settles at 2/3 of that (60deg, .733) by ~0.74x the hero height, easing out
// - that tilt follows the scroll through a spring (stiffness 300, damping 40, mass 1), so it glides
//   and catches up after the scroll instead of being locked to it
const ROT = 90,
  SCALE = 0.6,
  MAX = 0.668,
  RANGE = 0.74,
  K = 300,
  C = 40;

export default function CaseHero({ src, alt }) {
  const heroRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const panel = panelRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0,
      last = 0,
      x = 0, // spring position (tilt progress)
      v = 0; // spring velocity
    const target = (s, h) => {
      const p = Math.min(1, s / (h * RANGE));
      return MAX * (1 - (1 - p) * (1 - p));
    };
    const draw = (s, h) => {
      hero.style.transform = `translate3d(0,${(s * 0.3).toFixed(1)}px,0)`;
      panel.style.transform = `translate3d(0,${(s * 0.1).toFixed(1)}px,0) rotateX(${(ROT * x).toFixed(2)}deg) scale(${(1 - (1 - SCALE) * x).toFixed(4)})`;
    };
    const step = (now) => {
      raf = 0;
      const s = Math.max(0, window.scrollY);
      const h = hero.offsetHeight || 1;
      if (s > h * 1.6 && Math.abs(v) < 0.001) {
        last = 0;
        return; // covered by the content, nothing to draw
      }
      const goal = target(s, h);
      // integrate the spring in small steps (frames can be uneven)
      let dt = last ? Math.min(0.064, (now - last) / 1000) : 0.016;
      last = now;
      while (dt > 0) {
        const d = Math.min(dt, 0.004);
        const a = -K * (x - goal) - C * v;
        v += a * d;
        x += v * d;
        dt -= d;
      }
      draw(s, h);
      if (Math.abs(x - goal) > 0.0005 || Math.abs(v) > 0.0005) raf = requestAnimationFrame(step);
      else {
        x = goal;
        v = 0;
        last = 0;
        draw(s, h);
      }
    };
    const req = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };
    // start already settled where the page is (e.g. after a reload mid-page)
    x = target(Math.max(0, window.scrollY), hero.offsetHeight || 1);
    draw(Math.max(0, window.scrollY), hero.offsetHeight || 1);
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      cancelAnimationFrame(raf);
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
