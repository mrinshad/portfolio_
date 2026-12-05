"use client";

import type Lenis from "lenis";
import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

/* ── Lenis singleton (lets components stop/start/scroll before or after it mounts) ── */
let lenis: Lenis | null = null;
let stopped = false;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
  if (instance && stopped) instance.stop();
}
export function stopScroll() {
  stopped = true;
  lenis?.stop();
}
export function startScroll() {
  stopped = false;
  lenis?.start();
}
export function scrollToTarget(target: string | HTMLElement) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el);
  else el.scrollIntoView({ behavior: "smooth" });
}

export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Fires once when the element first enters the viewport (threshold 0). */
export function useInView(ref: RefObject<Element | null>, enabled = true) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || inView) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, enabled, inView]);
  return inView;
}

/**
 * Returns true one frame after `trigger` becomes true, so the initial
 * (hidden) state is painted before transitions start.
 */
export function usePlay(trigger: boolean) {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!trigger) return;
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setPlay(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [trigger]);
  return play;
}

/** Hover-capable desktop (> 768px). Liquid/hover effects are disabled otherwise. */
export function canHover() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (min-width: 769px)").matches &&
    !prefersReducedMotion()
  );
}

/**
 * Tiny physical spring (mass 1). Calls onUpdate each frame until at rest.
 * Returns a setter for the target and a stop fn.
 */
export function createSpring(
  initial: number,
  { tension, friction }: { tension: number; friction: number },
  onUpdate: (v: number) => void,
) {
  let value = initial;
  let velocity = 0;
  let target = initial;
  let raf = 0;
  let last = 0;

  const step = (now: number) => {
    const dt = Math.min(0.064, (now - last) / 1000 || 0.016);
    last = now;
    // sub-step for stability
    const n = 4;
    for (let i = 0; i < n; i++) {
      const h = dt / n;
      const a = -tension * (value - target) - friction * velocity;
      velocity += a * h;
      value += velocity * h;
    }
    onUpdate(value);
    if (Math.abs(velocity) < 0.001 && Math.abs(value - target) < 0.0005) {
      value = target;
      onUpdate(value);
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(step);
  };

  return {
    set(next: number) {
      target = next;
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}
