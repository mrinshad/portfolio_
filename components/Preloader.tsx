"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { prefersReducedMotion, startScroll, stopScroll } from "@/lib/motion";

type Phase = "count" | "fade" | "wipe" | "done";

export function Preloader() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("count");

  useEffect(() => {
    if (
      prefersReducedMotion() ||
      window.sessionStorage.getItem("mr_preloaded") === "1"
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- skip intro when already seen or reduced motion
      setPhase("done");
      return;
    }
    stopScroll();
    window.scrollTo(0, 0);

    const timers: number[] = [];
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 800);
      // linear-ish with a soft finish
      const eased =
        t < 0.85 ? t : 0.85 + (1 - Math.pow(1 - (t - 0.85) / 0.15, 2)) * 0.15;
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        setPhase("fade");
        timers.push(window.setTimeout(() => setPhase("wipe"), 200 + 150));
        timers.push(
          window.setTimeout(
            () => {
              window.sessionStorage.setItem("mr_preloaded", "1");
              setPhase("done");
              startScroll();
            },
            200 + 150 + 550,
          ),
        );
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      startScroll();
    };
  }, []);

  if (phase === "done") return null;

  const labelsHidden = phase !== "count";

  return (
    <div
      aria-hidden={labelsHidden}
      className="preloader fixed inset-0 z-[100] flex flex-col items-start justify-end gap-3 p-(--gutter) sm:flex-row sm:items-end sm:justify-between sm:gap-4"
      style={{
        transform: phase === "wipe" ? "translateY(-100%)" : "translateY(0)",
        transition: "transform 550ms var(--ease-wipe)",
        pointerEvents: phase === "wipe" ? "none" : "auto",
      }}
    >
      <div className="absolute inset-0 -z-10 bg-background" />
      <p
        className="font-display text-h3 leading-none tracking-[-0.01em] uppercase transition-opacity duration-300"
        style={{ opacity: labelsHidden ? 0 : 1 }}
      >
        {site.shortName}
      </p>
      <p
        className="font-display text-display leading-none tabular-nums transition-opacity duration-300"
        style={{ opacity: labelsHidden ? 0 : 1 }}
      >
        {count}
        <span className="text-accent">%</span>
      </p>
    </div>
  );
}
