"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { registerLenis } from "@/lib/motion";

const FONT_BASE = 16;
const BASE_W = 1920;
const COEF = 0.6666;

/** Above 1920px, scale the root font-size up (damped) so the rem layout keeps growing. */
function applyAdaptiveGrid() {
  const w = window.innerWidth;
  const reduction = ((BASE_W - w) / BASE_W) * 100 * COEF;
  const size = FONT_BASE - (FONT_BASE * reduction) / 100;
  if (size > FONT_BASE) document.documentElement.style.fontSize = `${size}px`;
  else document.documentElement.style.removeProperty("font-size");
}

export function SmoothScroll() {
  useEffect(() => {
    applyAdaptiveGrid();
    window.addEventListener("resize", applyAdaptiveGrid);

    const lenis = new Lenis({ smoothWheel: true });
    registerLenis(lenis);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", applyAdaptiveGrid);
      cancelAnimationFrame(raf);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);
  return null;
}
