import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-end gap-8 px-(--gutter) pb-16">
      <p className="flex items-center gap-3 text-eyebrow font-medium tracking-[0.22em] text-muted uppercase">
        <span className="size-2 rounded-full bg-accent" />
        Error 404
      </p>
      <h1 className="font-display text-mega leading-[0.86] tracking-[-0.01em] uppercase sm:text-hero sm:leading-[0.78]">
        Lost<span className="text-accent">.</span>
      </h1>
      <p className="max-w-[36ch] text-lead text-muted">This page doesn&apos;t exist, but the rest of the site does.</p>
      <Link
        href="/"
        className="group inline-flex w-fit items-baseline gap-3 text-h3 font-semibold tracking-[-0.01em] transition-colors hover:text-accent"
      >
        Back home <span className="text-accent transition-transform group-hover:-translate-x-1">←</span>
      </Link>
    </main>
  );
}
