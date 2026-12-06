"use client";

import { useRef, useState, type CSSProperties, type ElementType } from "react";
import { useInView, useIsoLayoutEffect, usePlay } from "@/lib/motion";

type Mode = "lines" | "words" | "letters";

type Props = {
  text: string;
  mode?: Mode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** If provided, controls when the reveal plays. Otherwise plays on first view. */
  trigger?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
  easing?: string;
  /** translateY start value, e.g. "110%" or "18px". */
  from?: string;
  /** Mask each unit with overflow:hidden (slide-out-of-a-slot look). */
  mask?: boolean;
};

/**
 * Text reveal — splits text into words or letters and animates each slot up
 * from below. In "lines" mode, words are grouped by their rendered line and
 * each line shares one delay (line-by-line reveal).
 */
export function RevealText({
  text,
  mode = "lines",
  as = "span",
  className,
  style,
  trigger,
  delay = 0,
  stagger = mode === "letters" ? 52 : mode === "words" ? 22 : 90,
  duration = 850,
  easing = "var(--ease-expo)",
  from = "110%",
  mask = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, trigger === undefined);
  const play = usePlay(trigger ?? inView);

  const units =
    mode === "letters" ? Array.from(text) : text.split(/\s+/).filter(Boolean);
  const [lineOf, setLineOf] = useState<number[] | null>(null);

  // Group words into rendered lines.
  useIsoLayoutEffect(() => {
    if (mode !== "lines" || !ref.current) return;
    const measure = () => {
      const masks = ref.current!.querySelectorAll<HTMLElement>("[data-rv]");
      let line = -1;
      let lastTop = -Infinity;
      const next: number[] = [];
      masks.forEach((m) => {
        const top = m.offsetTop;
        if (top > lastTop + 2) {
          line++;
          lastTop = top;
        }
        next.push(line);
      });
      setLineOf(next);
    };
    measure();
    if (play) return;
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [mode, text, play]);

  const vars = {
    "--rv-dur": `${duration}ms`,
    "--rv-ease": easing,
    "--rv-from": from,
  } as CSSProperties;

  const children = units.map((u, i) => {
    const order = mode === "lines" ? (lineOf?.[i] ?? 0) : i;
    const unit = (
      <span
        className="rv-unit"
        style={
          { "--rv-delay": `${delay + order * stagger}ms` } as CSSProperties
        }
      >
        {u === " " ? " " : u}
      </span>
    );
    const sep = mode !== "letters" && i > 0 ? " " : null;
    return (
      <span key={i} style={{ display: "contents" }}>
        {sep}
        <span data-rv className={mask ? "rv-mask" : "inline-block"}>
          {unit}
        </span>
      </span>
    );
  });

  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={`${className ?? ""}${play ? " is-in" : ""}`}
      style={{ ...vars, ...style }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>{children}</span>
    </Tag>
  );
}
