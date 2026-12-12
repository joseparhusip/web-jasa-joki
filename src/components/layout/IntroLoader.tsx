"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { INTRO_STORAGE_KEY } from "@/lib/intro";

/*
  First-visit brand intro. Shown once per browser session, never as a progress
  percentage. The page is already rendered underneath; the intro only covers it
  until the window has loaded (min 0.9s so the mark reads, max 2.2s so a slow
  image never holds the visitor). A CSS fallback in globals.css removes it after
  3s even if this script never runs. The inline script in the root layout sets
  html[data-intro] before first paint, so return visits never flash it.
*/
const MIN_MS = 900;
const MAX_MS = 2200;
const LEAVE_MS = 500;

export function IntroLoader() {
  const [state, setState] = useState<"showing" | "leaving" | "done">("showing");

  useEffect(() => {
    const root = document.documentElement;
    // Return visit: CSS already hides the intro (html[data-intro="skip"]), nothing to run.
    if (root.dataset.intro === "skip") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDelay = new Promise((resolve) => setTimeout(resolve, reduced ? 300 : MIN_MS));
    const loaded = new Promise((resolve) => {
      if (document.readyState === "complete") resolve(null);
      else window.addEventListener("load", () => resolve(null), { once: true });
    });
    const cap = new Promise((resolve) => setTimeout(resolve, MAX_MS));

    let cancelled = false;
    let leaveTimer: ReturnType<typeof setTimeout>;
    Promise.race([Promise.all([minDelay, loaded]), cap]).then(() => {
      if (cancelled) return;
      setState("leaving");
      root.dataset.intro = "done";
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
      } catch {
        // Private mode can block storage; the intro then simply shows again next session.
      }
      leaveTimer = setTimeout(() => setState("done"), LEAVE_MS);
    });

    return () => {
      cancelled = true;
      clearTimeout(leaveTimer);
    };
  }, []);

  if (state === "done") return null;

  return (
    <div className="intro" data-state={state} aria-hidden="true">
      <div className="intro__brand">
        <svg className="intro__mark" viewBox="170 170 660 660" focusable="false">
          <g strokeWidth="52" strokeLinejoin="round">
            <path
              className="intro__chevron"
              d="M343 336.8L506.2 500L343 663.2L294.8 615L409.8 500L294.8 385Z"
              fill="var(--accent)"
              stroke="var(--accent)"
            />
            <path
              className="intro__bar intro__bar--top"
              d="M438.8 281L487 232.8L680.2 426L583.8 426Z"
              fill="var(--primary-foreground)"
              stroke="var(--primary-foreground)"
            />
            <path
              className="intro__bar intro__bar--bottom"
              d="M583.8 574L680.2 574L487 767.2L438.8 719Z"
              fill="var(--primary-foreground)"
              stroke="var(--primary-foreground)"
            />
          </g>
        </svg>
        <div className="intro__text">
          <span className="intro__name">{siteConfig.shortName}</span>
          <span className="intro__tagline">{siteConfig.tagline}</span>
        </div>
      </div>
    </div>
  );
}
