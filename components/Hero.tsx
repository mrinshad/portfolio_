"use client";

import { useEffect, useRef, useState } from "react";
import { REVEAL_DELAY, site } from "@/content/site";
import { prefersReducedMotion, useIsoLayoutEffect } from "@/lib/motion";
import { LiquidImage } from "./LiquidImage";
import { Reveal } from "./Reveal";
import { RevealText } from "./RevealText";

/**
 * Fit the giant name to the viewport width (any name length works),
 * capped at the design's hero (28rem) / mega (13rem) size.
 */
function useFitName(ref: React.RefObject<HTMLHeadingElement | null>) {
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const rootPx = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      );
      const cap = rootPx * (window.innerWidth >= 640 ? 28 : 13);
      el.style.fontSize = "100px";
      const lines = Array.from(
        el.querySelectorAll<HTMLElement>("[data-name-line] > span"),
      );
      const widest = Math.max(
        ...lines.map((l) => l.getBoundingClientRect().width),
        1,
      );
      const target = window.innerWidth * 0.92;
      el.style.fontSize = `${Math.min(cap, (100 * target) / widest)}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [ref]);
}

export function Hero() {
  const { hero, heroName } = site;
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [base, setBase] = useState<number | null>(null);
  useFitName(nameRef);

  // Start the entrance after the preloader (or immediately on repeat visit / reduced motion).
  useEffect(() => {
    const skip =
      prefersReducedMotion() ||
      window.sessionStorage.getItem("mr_preloaded") === "1";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read client-only media query / session once
    setBase(skip ? 0 : REVEAL_DELAY);
  }, []);
  const ready = base !== null;
  const d = (ms: number) => (base ?? 0) + ms;

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      {/* Top row */}
      <div className="relative z-30 flex flex-col gap-8 px-(--gutter) pt-28 sm:flex-row sm:items-start sm:justify-between sm:pt-32">
        <p className="font-display text-h3 leading-[1.05] tracking-[-0.01em] uppercase sm:text-h2 sm:leading-[1.05]">
          {hero.roles.map((r, i) => (
            <RevealText
              key={r}
              text={r}
              className="block"
              trigger={ready}
              delay={d(200 + i * 80)}
              duration={760}
            />
          ))}
        </p>

        <Reveal
          trigger={ready}
          delay={d(400)}
          duration={520}
          y={16}
          className="max-w-[28rem] sm:text-right lg:max-w-[20rem] 2xl:max-w-[28rem]"
        >
          <p className="text-h3 font-semibold tracking-[-0.01em]">
            {hero.title}
          </p>
          <p className="mt-4 hidden text-body text-muted sm:block">
            {hero.blurb}
          </p>
        </Reveal>
      </div>

      {/* Portrait */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 h-[62vh] w-[80vw] sm:h-[86vh] -translate-x-1/2 sm:w-[48vw] lg:w-[36vw]">
        <LiquidImage
          bare
          src={hero.portrait}
          video={hero.video}
          alt={hero.portraitAlt}
          intensity={30}
          objectPosition="center bottom"
          preload
          sizes="(max-width: 640px) 160vw, 130vh"
          className="pointer-events-auto h-full w-full"
        />
      </div>

      {/* Gradient base */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[26vh]"
        style={{
          background: "linear-gradient(to bottom, transparent, #08080a)",
        }}
      />

      {/* Giant name */}
      <h1
        ref={nameRef}
        className="absolute inset-x-0 bottom-0 z-10 flex translate-y-[6%] flex-col items-center font-display text-mega leading-[0.78] tracking-[-0.01em] text-accent uppercase sm:text-hero sm:leading-[0.78]"
      >
        <span className="sr-only">{site.name}</span>
        {heroName.map((line, i) => (
          <span
            key={line}
            data-name-line
            className="block whitespace-nowrap"
            aria-hidden
          >
            <RevealText
              text={line}
              mode="letters"
              mask={false}
              trigger={ready}
              delay={d(i * 240)}
              stagger={52}
              duration={900}
              from="100%"
            />
          </span>
        ))}
      </h1>

      {/* Scroll cue */}
      <Reveal
        trigger={ready}
        delay={d(900)}
        y={0}
        className="absolute bottom-8 left-(--gutter) z-30 hidden items-center sm:flex gap-3 text-eyebrow tracking-[0.22em] text-muted uppercase"
      >
        <span className="h-px w-10 bg-accent" />
        {hero.scrollCue}
      </Reveal>
    </section>
  );
}
