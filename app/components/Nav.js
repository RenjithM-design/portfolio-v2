"use client";

import { useEffect, useRef, useState } from "react";
import { nav, profile } from "../data";
import { ArrowUpRight, MenuIcon } from "./Icons";

// `onHome` false (case pages): section links point back to the home page
export default function Nav({ onHome = true }) {
  const base = onHome ? "" : "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openRef = useRef(false);
  openRef.current = open;

  // Hide on scroll down, show on scroll up; show the avatar after the hero
  useEffect(() => {
    let last = window.scrollY;
    let tk = 0;
    const run = () => {
      tk = 0;
      const y = window.scrollY;
      setScrolled(y > 400);
      if (y > 160 && y > last + 4 && !openRef.current) setHidden(true);
      else if (y < last - 4 || y <= 160) setHidden(false);
      last = y;
    };
    const onScroll = () => {
      if (!tk) tk = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    run();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(tk);
    };
  }, []);

  return (
    <header className={`nav${scrolled ? " sc" : ""}${hidden ? " hide" : ""}`} id="nav">
      <div className="in">
        <a className="brand" href={onHome ? "#top" : "/"}>
          <img src={profile.avatar} alt="" width="72" height="72" />
          <span>
            <b>{profile.name}</b>
            <small>{profile.navRole}</small>
          </span>
        </a>
        <nav
          className={`links${open ? " open" : ""}`}
          id="links"
          aria-label="Main"
          onClick={(e) => {
            if (e.target.closest("a")) setOpen(false);
          }}
        >
          {nav.map((l) => (
            <a key={l.href} href={base + l.href}>
              <span data-t={l.hoverLabel}>{l.label}</span>
            </a>
          ))}
        </nav>
        <a className="nres" href={profile.resume} target="_blank" rel="noopener">
          Resume
          <ArrowUpRight strokeWidth={1.4} stroke="currentColor" />
        </a>
        <button className="mbtn" id="mbtn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}
