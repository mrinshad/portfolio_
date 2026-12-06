"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { canHover, createSpring } from "@/lib/motion";

type Props = {
  src: string | null;
  alt: string;
  className?: string;
  /** Hero mode: no surface, veil, glow or vignette — just the filtered image. */
  bare?: boolean;
  /** Displacement scale at full hover. */
  intensity?: number;
  /** Transparent video sources (VP9-alpha WebM + optional HEVC-alpha MOV for Safari). */
  video?: { webm: string; mov?: string } | null;
  objectPosition?: string;
  placeholderLabel?: string;
  /**
   * Dim bright/light-mode screenshots so they sit in the dark UI
   * (lifts on hover). 0 = off, e.g. 0.42.
   */
  dim?: number;
  /** Greyscale at rest, colour on hover (default). Turn off for logos/brand colours. */
  grayscale?: boolean;
  /** Dark bottom vignette (off for light images like logos on white). */
  vignette?: boolean;
  /** Responsive `sizes` hint so the optimiser serves the right width. */
  sizes?: string;
  /** Above-the-fold (LCP) image: preload it instead of lazy-loading. */
  preload?: boolean;
};

const BASE_FREQ = 0.009;
const HOVER_FREQ = 0.022;

export function LiquidImage({
  src,
  alt,
  className = "",
  bare = false,
  intensity = 28,
  video,
  objectPosition = "center",
  placeholderLabel,
  dim = 0,
  grayscale = true,
  vignette = true,
  sizes = "100vw",
  preload = false,
}: Props) {
  const filterId = `liquid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const figRef = useRef<HTMLElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const [hovered, setHovered] = useState(false);
  const [failed, setFailed] = useState(false);

  // Imperatively drive filter attributes with a loose, watery spring.
  useEffect(() => {
    const fig = figRef.current;
    if (!fig || !canHover()) return;
    const spring = createSpring(0, { tension: 140, friction: 13 }, (p) => {
      const t = Math.max(0, p);
      dispRef.current?.setAttribute("scale", String(1 + (intensity - 1) * t));
      turbRef.current?.setAttribute(
        "baseFrequency",
        String(BASE_FREQ + (HOVER_FREQ - BASE_FREQ) * Math.min(1.2, t)),
      );
    });
    const enter = () => {
      setHovered(true);
      spring.set(1);
    };
    const leave = () => {
      setHovered(false);
      spring.set(0);
    };
    fig.addEventListener("pointerenter", enter);
    fig.addEventListener("pointerleave", leave);
    return () => {
      fig.removeEventListener("pointerenter", enter);
      fig.removeEventListener("pointerleave", leave);
      spring.stop();
    };
  }, [intensity]);

  const showMedia = src && !failed;
  const usesImgTag = Boolean(showMedia && !video);
  const mediaStyle = {
    filter: `url(#${filterId})`,
    objectPosition,
  };

  return (
    <figure
      ref={figRef}
      role={usesImgTag ? undefined : "img"}
      aria-label={usesImgTag ? undefined : alt}
      className={`relative overflow-hidden ${bare ? "" : "bg-surface"} ${className}`}
    >
      <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
        <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            ref={turbRef}
            type="fractalNoise"
            baseFrequency={BASE_FREQ}
            numOctaves={2}
            result="noise"
          />
          <feDisplacementMap
            ref={dispRef}
            in="SourceGraphic"
            in2="noise"
            scale={1}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      {!bare && !showMedia && (
        <div
          className="absolute inset-0 grid place-items-center"
          style={{
            background:
              "radial-gradient(130% 130% at 30% 15%, var(--surface-2), var(--background))",
          }}
        >
          {placeholderLabel && (
            <span className="font-display text-h2 uppercase tracking-[-0.01em] text-line-strong">
              {placeholderLabel}
            </span>
          )}
        </div>
      )}

      {showMedia &&
        (video ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            style={mediaStyle}
            poster={src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            {/* Safari picks the HEVC-alpha file; others skip it and use WebM. */}
            {video.mov && (
              <source src={video.mov} type='video/mp4; codecs="hvc1"' />
            )}
            <source src={video.webm} type="video/webm" />
          </video>
        ) : (
          <Image
            className="object-cover"
            style={mediaStyle}
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={preload}
            loading={preload ? undefined : "lazy"}
            onError={() => setFailed(true)}
          />
        ))}

      {!bare && (
        <>
          {/* grayscale → colour veil */}
          {grayscale && (
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-[380ms] ease-out"
              style={{
                background: "var(--background)",
                mixBlendMode: "color",
                opacity: hovered ? 0 : 0.88,
              }}
            />
          )}
          {/* dim layer for light screenshots */}
          {dim > 0 && (
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-[380ms] ease-out"
              style={{
                background: "var(--background)",
                opacity: hovered ? dim * 0.15 : dim,
              }}
            />
          )}
          {/* accent glow sweep */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-[340ms] ease-out"
            style={{
              background:
                "linear-gradient(120deg, transparent 30%, color-mix(in srgb, var(--accent) 35%, transparent) 50%, transparent 70%)",
              mixBlendMode: "screen",
              opacity: hovered ? 1 : 0,
            }}
          />
          {/* vignette */}
          {vignette && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 120% at 50% 120%, color-mix(in srgb, #08080a 70%, transparent), transparent 60%)",
              }}
            />
          )}
        </>
      )}
    </figure>
  );
}
