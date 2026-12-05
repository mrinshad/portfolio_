"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { site } from "@/content/site";
import { scrollToTarget, startScroll, stopScroll } from "@/lib/motion";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const wasOpen = useRef(false);

  // Lock scroll while the mobile menu is open (skip initial mount so the preloader keeps its lock).
  useEffect(() => {
    if (open) stopScroll();
    else if (wasOpen.current) startScroll();
    wasOpen.current = open;
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    // let the menu close before scrolling
    requestAnimationFrame(() => scrollToTarget(href));
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Soft backdrop once scrolled, so content doesn't collide with the nav */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-36 transition-opacity duration-500"
        style={{
          opacity: scrolled && !open ? 1 : 0,
          background:
            "linear-gradient(to bottom, var(--background) 60%, transparent)",
        }}
      />
      <nav className="pointer-events-auto relative z-10 flex items-center justify-between px-(--gutter) py-6">
        <a
          href="#top"
          onClick={(e) => go(e, "#top")}
          aria-label={`${site.shortName} — home`}
          className="flex items-center gap-3"
        >
          {/* Same mark as the browser-tab icon (app/icon.svg) */}
          <svg
            viewBox="0 0 64 64"
            aria-hidden
            className="size-10 rounded-full border border-line-strong"
          >
            <rect width="64" height="64" rx="32" fill="var(--background)" />
            <path
              d="M17 44V20h8.4c4.6 0 7.2 2.3 7.2 6.1 0 2.7-1.4 4.6-3.7 5.5l5.2 12.4h-4.6l-4.6-11.4h-3.5V44H17Zm4.4-14.6h3.4c2.3 0 3.5-1.1 3.5-3.2s-1.2-3.1-3.5-3.1h-3.4v6.3Z"
              fill="var(--foreground)"
            />
            <rect x="38" y="36" width="10" height="2" fill="var(--accent)" />
          </svg>
          <span className="hidden text-eyebrow font-medium tracking-[0.22em] text-muted uppercase sm:inline">
            {site.shortName}
          </span>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {site.nav.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="group relative text-eyebrow font-medium tracking-[0.18em] text-muted uppercase transition-colors duration-300 hover:text-foreground"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-[width] duration-300 ease-out group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex size-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          {[
            open ? "translateY(0.5rem) rotate(45deg)" : "none",
            null,
            open ? "translateY(-0.5rem) rotate(-45deg)" : "none",
          ].map((t, i) => (
            <span
              key={i}
              className="h-0.5 w-6 bg-foreground transition-[transform,opacity] duration-300 ease-out"
              style={
                i === 1
                  ? { opacity: open ? 0 : 1 }
                  : { transform: t ?? undefined }
              }
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        className="fixed inset-0 flex flex-col justify-center bg-background px-(--gutter) md:hidden"
        style={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 450ms ease-out",
        }}
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-4">
          {site.nav.map((l, i) => (
            <li
              key={l.href}
              style={{
                transform: open ? "none" : "translateY(48px)",
                opacity: open ? 1 : 0,
                transition: `transform 420ms var(--ease-expo) ${open ? 120 + i * 60 : 0}ms, opacity 420ms ease-out ${open ? 120 + i * 60 : 0}ms`,
              }}
            >
              <a
                href={l.href}
                tabIndex={open ? 0 : -1}
                onClick={(e) => go(e, l.href)}
                className="font-display text-h2 leading-none tracking-[-0.01em] uppercase"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
