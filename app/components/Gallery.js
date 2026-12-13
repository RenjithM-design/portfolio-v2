"use client";

import { useEffect, useRef } from "react";
import { gallery } from "../data";

// Six mockups in three columns; the grid zooms from 1.5x to 1x as it scrolls in, the middle column catches up
export default function Gallery() {
  const galRef = useRef(null);

  useEffect(() => {
    const gal = galRef.current;
    const mid = gal.children[1];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let tk = 0;
    const zoom = () => {
      tk = 0;
      if (still.matches) {
        gal.style.transform = mid.style.transform = "";
        return;
      }
      const vh = window.innerHeight;
      const top = gal.parentElement.getBoundingClientRect().top;
      const end = 60;
      let p = (vh - top) / (vh - end);
      p = Math.min(1, Math.max(0, p));
      const e = 1 - Math.pow(1 - p, 2);
      gal.style.transform = "scale(" + (1.5 - 0.5 * e).toFixed(4) + ")";
      mid.style.transform = "translateY(" + (-18 * (1 - e)).toFixed(2) + "%)";
    };
    const req = () => {
      if (!tk) tk = requestAnimationFrame(zoom);
    };
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    zoom();
    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      cancelAnimationFrame(tk);
    };
  }, []);

  const columns = [0, 1, 2].map((c) => [gallery[c], gallery[c + 3]].filter(Boolean));

  return (
    <div className="galw">
      <div className="gal" id="gal" ref={galRef}>
        {columns.map((col, i) => (
          <div className="gcol" key={i}>
            {col.map((g) => (
              <a key={g.src} href={g.href} aria-label={g.alt} {...(g.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener" })}>
                <img src={g.src} alt={g.alt} loading="lazy" />
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
