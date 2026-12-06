"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { LiquidImage } from "./LiquidImage";
import { Reveal } from "./Reveal";
import { RevealText } from "./RevealText";

const headingCls = "font-display uppercase tracking-[-0.01em]";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-eyebrow font-medium tracking-[0.22em] text-muted uppercase">
      <span className="size-2 rounded-full bg-accent" />
      {children}
    </p>
  );
}

/* ── Marquee ─────────────────────────────────────────────── */
export function Marquee() {
  const words = [...site.marquee, ...site.marquee];
  return (
    <section
      aria-label="Operating principles"
      className="overflow-hidden border-y border-line py-8"
    >
      <div className="marquee-track flex w-max flex-nowrap items-center">
        {words.map((w, i) => (
          <div
            key={i}
            className="flex items-center"
            aria-hidden={i >= site.marquee.length}
          >
            <span className={`${headingCls} text-h2 whitespace-nowrap`}>
              {w}
            </span>
            <span className="mx-8 size-2.5 rounded-full bg-accent" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Verse ───────────────────────────────────────────────── */
export function Verse() {
  const { verse } = site;
  return (
    <section aria-label="Verse" className="px-(--gutter) pt-(--section)">
      <figure className="flex flex-col items-center text-center">
        <blockquote>
          <p className="text-[1.125rem] leading-[1.4] font-medium tracking-[-0.01em] whitespace-nowrap sm:text-h3">
            <span className="text-accent">“</span>
            <RevealText
              text={verse.text}
              mode="words"
              stagger={40}
              duration={700}
              easing="var(--ease-quart)"
              from="18px"
              mask={false}
            />
            <span className="text-accent">”</span>
          </p>
        </blockquote>
        <Reveal
          as="figcaption"
          delay={400}
          y={8}
          className="mt-4 flex items-center gap-2.5 text-[0.625rem] tracking-[0.2em] text-muted uppercase sm:mt-5 sm:gap-3 sm:text-eyebrow sm:tracking-[0.22em]"
        >
          <span className="h-px w-4 bg-accent sm:w-6" />
          {verse.source}
          <span className="h-px w-4 bg-accent sm:w-6" />
        </Reveal>
      </figure>
    </section>
  );
}

/* ── Story ───────────────────────────────────────────────── */
export function Story() {
  const { story } = site;
  return (
    <section id="story" className="px-(--gutter) py-(--section)">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-(--gutter)">
        <div className="lg:col-span-6">
          <Eyebrow>{story.eyebrow}</Eyebrow>
          <RevealText
            as="h2"
            text={story.heading}
            className={`${headingCls} mt-6 block max-w-[16ch] text-h2 leading-[0.95] sm:text-h1 sm:leading-[0.95]`}
          />
          {story.paragraphs.map((p, i) => (
            <Reveal
              key={i}
              delay={i * 90}
              duration={520}
              className="mt-8 max-w-[46ch] text-lead text-muted"
            >
              <p>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={180} duration={520} className="mt-10 max-w-[46ch]">
            <p className="text-eyebrow tracking-[0.2em] text-muted uppercase">
              {site.meta.location} · @{site.meta.handle}
            </p>
            <ul
              aria-label="Core technologies"
              className="mt-4 flex flex-wrap gap-2"
            >
              {story.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-line px-3 py-1 text-eyebrow tracking-[0.14em] text-muted uppercase"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ul className="lg:col-span-6 lg:pt-2">
          {story.principles.map((pr, i) => (
            <Reveal
              as="li"
              key={pr.title}
              delay={i * 90}
              className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-line py-8 last:border-b"
            >
              <span className="text-h3 font-semibold text-accent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-h3 font-semibold tracking-[-0.01em]">
                  {pr.title}
                </h3>
                {pr.body && (
                  <p className="mt-3 max-w-[44ch] text-body text-muted">
                    {pr.body}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Ventures ────────────────────────────────────────────── */
export function Ventures() {
  const { ventures } = site;
  return (
    <section id="ventures" className="px-(--gutter) py-(--section)">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>{ventures.eyebrow}</Eyebrow>
          <RevealText
            as="h2"
            text={ventures.heading}
            className={`${headingCls} mt-6 block max-w-[14ch] text-h2 leading-[0.95] sm:text-h1 sm:leading-[0.95]`}
          />
        </div>
        <p className="text-eyebrow tracking-[0.22em] text-muted uppercase">
          {String(ventures.items.length).padStart(2, "0")} / Ventures
        </p>
      </div>

      <ul className="mt-16 grid grid-cols-1 gap-x-(--gutter) gap-y-16 md:grid-cols-2">
        {ventures.items.map((v, i) => (
          <Reveal
            as="li"
            key={v.name}
            y={60}
            duration={620}
            delay={i % 2 ? 120 : 0}
            className={i % 2 ? "md:mt-24" : ""}
          >
            <article className="group">
              <LiquidImage
                src={v.image}
                alt={v.imageAlt}
                placeholderLabel={v.name}
                objectPosition="center top"
                sizes="(max-width: 768px) 100vw, 50vw"
                dim={0.18}
                className="aspect-[16/11] w-full rounded-[0.125rem]"
              />
              <div className="mt-6 flex flex-col-reverse gap-2 border-t border-line pt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-h3 font-semibold tracking-[-0.01em] transition-colors duration-[340ms] ease-out group-hover:text-accent">
                    {v.name}
                  </h3>
                  <p className="mt-2 max-w-[42ch] text-body text-muted">
                    {v.blurb}
                  </p>
                </div>
                <p className="shrink-0 text-eyebrow tracking-[0.18em] text-muted uppercase sm:text-right">
                  {v.year}
                </p>
              </div>
              <p className="mt-4 max-w-[48ch] text-body font-medium text-accent">
                {v.outcome}
              </p>
              <p className="mt-3 text-eyebrow tracking-[0.22em] text-muted uppercase">
                {v.category}
              </p>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ── Impact ──────────────────────────────────────────────── */
export function Impact() {
  const { impact } = site;
  return (
    <section id="impact" className="px-(--gutter) py-(--section)">
      <Eyebrow>{impact.eyebrow}</Eyebrow>
      <RevealText
        as="h2"
        text={impact.heading}
        className={`${headingCls} mt-6 block text-h2 leading-none`}
      />

      <dl className="mt-16 grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {impact.stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 110}
            className="stat-cell group flex flex-col gap-4 border-b border-line py-10 lg:py-12"
          >
            <dd className="font-display text-display leading-none tracking-[-0.01em] transition-colors duration-[340ms] ease-out group-hover:text-accent">
              {s.value}
            </dd>
            <dt className="max-w-[20ch] text-body tracking-[0.14em] text-muted uppercase">
              {s.label}
            </dt>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

/* ── Experience ──────────────────────────────────────────── */
export function Experience() {
  const { experience: ex } = site;
  const row =
    "group grid grid-cols-1 gap-3 border-t border-line py-8 last:border-b sm:grid-cols-12 sm:items-center sm:gap-(--gutter) lg:py-10";

  return (
    <section id="experience" className="px-(--gutter) py-(--section)">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>{ex.eyebrow}</Eyebrow>
          <RevealText
            as="h2"
            text={ex.heading}
            className={`${headingCls} mt-6 block max-w-[14ch] text-h2 leading-[0.95] sm:text-h1 sm:leading-[0.95]`}
          />
        </div>
        <p className="text-eyebrow tracking-[0.22em] text-muted uppercase">
          {ex.since}
        </p>
      </div>

      <ul className="mt-16">
        {ex.roles.map((r, i) => (
          <Reveal as="li" key={r.company} delay={i * 90} className={row}>
            <p className="flex items-center gap-2 text-eyebrow tracking-[0.18em] text-muted uppercase tabular-nums sm:col-span-3">
              {r.current && (
                <span
                  className="size-1.5 rounded-full bg-accent"
                  aria-label="Current"
                />
              )}
              {r.period}
            </p>
            <h3
              className={`${headingCls} text-h2 leading-none transition-colors duration-[340ms] ease-out group-hover:text-accent sm:col-span-5`}
            >
              {r.company}
            </h3>
            <div className="sm:col-span-4 sm:text-right">
              <p className="text-body">{r.role}</p>
              <p className="mt-1 text-eyebrow tracking-[0.18em] text-muted uppercase">
                {r.location}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-24">
        <Eyebrow>{ex.educationEyebrow}</Eyebrow>
      </Reveal>
      <ul className="mt-8">
        {ex.education.map((e, i) => (
          <Reveal as="li" key={e.degree} delay={i * 90} className={row}>
            <p className="text-eyebrow tracking-[0.18em] text-muted uppercase tabular-nums sm:col-span-3">
              {e.period}
            </p>
            <h3 className="text-h3 font-semibold tracking-[-0.01em] sm:col-span-5">
              {e.degree}
            </h3>
            <p className="text-body text-muted sm:col-span-4 sm:text-right">
              {e.school}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ── Voices ──────────────────────────────────────────────── */
export function Voices() {
  const { voices } = site;
  const [active, setActive] = useState(0);
  const v = voices.items[active];
  const multi = voices.items.length > 1;

  return (
    <section id="voices" className="px-(--gutter) py-(--section)">
      <Eyebrow>{voices.eyebrow}</Eyebrow>
      <RevealText
        as="h2"
        text={voices.heading}
        className={`${headingCls} mt-6 block text-h2 leading-none`}
      />

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-(--gutter)">
        {multi && (
          <ul className="lg:col-span-5">
            {voices.items.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.name}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`flex w-full items-baseline gap-5 border-t border-line py-7 text-left ${
                      i === voices.items.length - 1 ? "border-b" : ""
                    }`}
                  >
                    <span
                      className={`text-eyebrow tracking-[0.18em] tabular-nums transition-colors ${on ? "text-accent" : "text-muted"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block text-h3 font-semibold tracking-[-0.01em] transition-colors ${on ? "text-foreground" : "text-muted"}`}
                      >
                        {item.name}
                      </span>
                      <span className="mt-1 block text-eyebrow tracking-[0.18em] text-muted uppercase">
                        {item.role}
                      </span>
                    </span>
                    <span
                      className="h-px self-center bg-accent transition-[width] duration-300 ease-out"
                      style={{ width: on ? "2.5rem" : 0 }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div
          className={`grid grid-cols-1 items-start gap-10 sm:grid-cols-[1fr_auto] ${
            multi ? "lg:col-span-7" : "lg:col-span-12"
          }`}
        >
          <blockquote className="order-2 sm:order-1">
            <RevealText
              key={active}
              as="p"
              mode="words"
              text={`“${v.quote}”`}
              stagger={22}
              duration={520}
              easing="var(--ease-quart)"
              from="18px"
              mask={false}
              className={`block text-h3 leading-[1.3] font-medium tracking-[-0.01em] ${
                multi ? "max-w-[30ch]" : "max-w-[40ch]"
              }`}
            />
            <footer className="mt-8 text-eyebrow tracking-[0.18em] text-muted uppercase">
              {v.name} — {v.role}
            </footer>
          </blockquote>
          {v.image && (
            <Reveal
              y={0}
              scale={1.06}
              duration={640}
              className="order-1 w-full sm:order-2 sm:w-64"
            >
              <LiquidImage
                src={v.image}
                alt={v.imageAlt ?? v.name}
                intensity={22}
                vignette={false}
                sizes="(max-width: 640px) 100vw, 16rem"
                className="aspect-[4/5] w-full rounded-[0.125rem]"
              />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── Contact + footer ────────────────────────────────────── */
export function ContactFooter() {
  const { contact } = site;
  return (
    <footer id="contact" className="px-(--gutter) pt-(--section)">
      <Eyebrow>{contact.eyebrow}</Eyebrow>
      <RevealText
        as="h2"
        text={contact.heading}
        className={`${headingCls} mt-6 block max-w-[18ch] text-h1 leading-[0.95] sm:text-display sm:leading-[0.95]`}
      />
      <Reveal duration={520} className="mt-8 max-w-[44ch] text-lead text-muted">
        <p>{contact.body}</p>
      </Reveal>

      <a
        href={`mailto:${contact.email}`}
        className="group mt-12 inline-flex items-baseline gap-3 text-[1.3rem] font-semibold tracking-[-0.01em] break-all sm:gap-4 sm:text-h2 xl:text-h1"
      >
        <span className="transition-[color,transform] duration-[340ms] ease-out group-hover:translate-x-3.5 group-hover:text-accent">
          {contact.email}
        </span>
        <span className="text-accent transition-transform duration-[340ms] ease-out group-hover:translate-x-3.5">
          ↗
        </span>
      </a>

      <div className="mt-(--section) grid grid-cols-1 gap-10 border-t border-line py-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className={`${headingCls} text-h2 leading-none`}>
            {contact.signature}
          </p>
          <p className="mt-4 text-eyebrow tracking-[0.22em] text-muted uppercase">
            {contact.tagline}
          </p>
          <p className="mt-2 text-eyebrow tracking-[0.18em] text-muted uppercase">
            {site.meta.location} · {site.meta.url.replace(/^https?:\/\/(www\.)?/, "")}
          </p>
        </div>
        <nav aria-label="Social" className="lg:col-span-3">
          <ul className="flex flex-col gap-2">
            {contact.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group inline-flex items-center gap-0 text-body text-muted transition-colors hover:gap-2 hover:text-foreground"
                >
                  <span className="h-px w-0 bg-accent transition-[width] duration-300 ease-out group-hover:w-6" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-eyebrow tracking-[0.18em] text-muted uppercase lg:col-span-3 lg:text-right">
          {contact.copyright}
        </p>
      </div>
    </footer>
  );
}
