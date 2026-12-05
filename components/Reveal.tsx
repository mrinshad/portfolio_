"use client";

import {
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { useInView, usePlay } from "@/lib/motion";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** Controls when it plays. Omit to play on first view. */
  trigger?: boolean;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
};

/** Fade + slide-up block (spring-feel ease-out-expo). */
export function Reveal({
  children,
  as = "div",
  className,
  style,
  trigger,
  delay = 0,
  duration = 560,
  y = 24,
  scale = 1,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, trigger === undefined);
  const play = usePlay(trigger ?? inView);

  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={`rv-block ${className ?? ""}${play ? " is-in" : ""}`}
      style={
        {
          "--rv-y": `${y}px`,
          "--rv-scale": scale,
          "--rv-dur": `${duration}ms`,
          "--rv-delay": `${delay}ms`,
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
