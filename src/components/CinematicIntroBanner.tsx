"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles } from "lucide-react";

export interface CinematicIntroBannerProps {
  label?: string;
  heading?: string;
  subtitle?: string;
}

const glyphPalette = [
  { color: "#5C8D82", depth: "#3B6259", rotate: -2, y: -2 },
  { color: "#0E7C66", depth: "#084E40", rotate: 2, y: 4 },
  { color: "#85BCA8", depth: "#508672", rotate: -1, y: -3 },
  { color: "#C44B28", depth: "#7F2A12", rotate: 2, y: 3 },
  { color: "#0A6352", depth: "#053B30", rotate: -2, y: -2 },
  { color: "#D56B4E", depth: "#9A3F26", rotate: 1, y: 4 },
];

function extrudeShadow(depthColor: string) {
  return `1px 1px 0 ${depthColor}, 2px 2px 0 ${depthColor}, 3px 3px 0 ${depthColor}, 4px 4px 0 ${depthColor}, 5px 6px 14px rgba(20, 34, 32, 0.14)`;
}

export function CinematicIntroBanner({
  label = "PORTFOLIO • 2026",
  heading = "Hello, I'm Vibhas.",
  subtitle = "Creative Thinker. Developer. Data Enthusiast.",
}: CinematicIntroBannerProps) {
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [typedHeadingCount, setTypedHeadingCount] = useState(0);
  const [typedSubtitleCount, setTypedSubtitleCount] = useState(0);
  const [activeLine, setActiveLine] = useState<"heading" | "subtitle">("heading");

  const overlayRef = useRef<HTMLDivElement>(null);
  const blockRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const subtitleWrapRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const subCursorRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const blinkTweenRef = useRef<gsap.core.Tween | null>(null);

  const finishImmediately = useCallback(() => {
    tlRef.current?.kill();
    blinkTweenRef.current?.kill();

    if (!overlayRef.current) {
      setPhase("done");
      return;
    }

    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
      onComplete: () => setPhase("done"),
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.pathname !== "/") return;

    let cancelled = false;
    const rafId = window.requestAnimationFrame(() => {
      if (!cancelled) {
        setTypedHeadingCount(0);
        setTypedSubtitleCount(0);
        setActiveLine("heading");
        setPhase("playing");
      }
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (phase !== "playing") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishImmediately();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const ctx = gsap.context(() => {
      const blinkTargets = [cursorRef.current, subCursorRef.current].filter(
        Boolean
      );
      if (blinkTargets.length > 0) {
        blinkTweenRef.current = gsap.to(blinkTargets, {
          opacity: 0,
          duration: 0.45,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          blinkTweenRef.current?.kill();
          setPhase("done");
        },
      });
      tlRef.current = tl;

      if (labelRef.current) {
        tl.fromTo(
          labelRef.current,
          { x: prefersReduced ? 0 : -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, ease: "power3.out" }
        );
      }

      if (blockRef.current) {
        tl.fromTo(
          blockRef.current,
          { x: prefersReduced ? 0 : -40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          "<0.05"
        );
      }

      // Slow, deliberate character-by-character typewriter for sculptural heading
      let prevPause = 0.14;
      const headingChars = Array.from(heading);
      headingChars.forEach((char, idx) => {
        const isSpace = char === " ";
        const isComma = char === ",";
        const isPeriod = char === ".";
        const pauseAfter = isComma
          ? 0.34
          : isPeriod
            ? 0.28
            : isSpace
              ? 0.085
              : 0.105;

        tl.call(
          () => {
            setTypedHeadingCount(idx + 1);
          },
          undefined,
          `+=${idx === 0 ? 0.12 : prevPause}`
        );
        prevPause = pauseAfter;
      });

      // Reveal & type supporting subtitle
      if (subtitleWrapRef.current) {
        tl.fromTo(
          subtitleWrapRef.current,
          { y: prefersReduced ? 0 : 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            onStart: () => setActiveLine("subtitle"),
          },
          "+=0.22"
        );
      }

      let subPrevPause = 0.05;
      const subChars = Array.from(subtitle);
      subChars.forEach((char, idx) => {
        const isSpace = char === " ";
        const isPeriod = char === ".";
        const pauseAfter = isPeriod ? 0.18 : isSpace ? 0.032 : 0.042;

        tl.call(
          () => {
            setTypedSubtitleCount(idx + 1);
          },
          undefined,
          `+=${idx === 0 ? 0.04 : subPrevPause}`
        );
        subPrevPause = pauseAfter;
      });

      // Hold cleanly, then smooth reveal into Hero
      tl.to({}, { duration: 0.65 });

      if (overlayRef.current) {
        tl.to(
          overlayRef.current,
          prefersReduced
            ? { opacity: 0, duration: 0.45, ease: "power2.out" }
            : {
                clipPath: "inset(0% 0% 100% 0%)",
                duration: 0.72,
                ease: "power3.inOut",
              }
        );
      }
    }, overlayRef);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      ctx.revert();
    };
  }, [phase, heading, subtitle, finishImmediately]);

  if (phase !== "playing") return null;

  // Split heading cleanly into Line 1 ("Hello, I'm") and Line 2 ("Vibhas.")
  const vibhasIdx = heading.indexOf("Vibhas");
  const splitPos = vibhasIdx > 0 ? vibhasIdx : heading.length;
  const line1Text = heading.slice(0, splitPos).trimEnd();
  const line2Text = heading.slice(splitPos);

  const line1Count = Math.min(typedHeadingCount, line1Text.length);
  const line2Start = heading.indexOf(line2Text);
  const line2Count =
    line2Start >= 0
      ? Math.max(0, typedHeadingCount - line2Start)
      : 0;

  const visibleSubtitle = subtitle.slice(0, typedSubtitleCount);
  const progressPct = Math.round(
    ((typedHeadingCount + typedSubtitleCount) /
      (heading.length + subtitle.length)) *
      100
  );

  const renderSculptLine = (
    fullText: string,
    visibleCount: number,
    offsetIndex: number,
    showCursorHere: boolean
  ) => {
    const visibleSlice = Array.from(fullText.slice(0, visibleCount));

    return (
      <div className="relative inline-block">
        {/* Ghost Reservation for Zero Layout Shift */}
        <span
          aria-hidden="true"
          className="font-sculpt pointer-events-none invisible inline-flex items-baseline gap-[0.03em] text-[clamp(3.3rem,9.8vw,7.4rem)] font-bold leading-[0.88] tracking-[-0.02em] select-none"
        >
          {Array.from(fullText).map((ch, i) => (
            <span key={i}>{ch === " " ? "\u00A0" : ch}</span>
          ))}
        </span>

        {/* Live Typed 3D Extruded Glyphs */}
        <span className="font-sculpt absolute inset-0 inline-flex items-baseline gap-[0.03em] text-[clamp(3.3rem,9.8vw,7.4rem)] font-bold leading-[0.88] tracking-[-0.02em]">
          {visibleSlice.map((ch, idx) => {
            const palette = glyphPalette[(idx + offsetIndex) % glyphPalette.length];
            if (ch === " ") {
              return <span key={idx}>{"\u00A0"}</span>;
            }
            return (
              <span
                key={idx}
                style={{
                  color: palette.color,
                  textShadow: extrudeShadow(palette.depth),
                  transform: `translateY(${palette.y}px) rotate(${palette.rotate}deg)`,
                }}
                className="inline-block"
              >
                {ch}
              </span>
            );
          })}
          {showCursorHere && (
            <span
              ref={cursorRef}
              aria-hidden="true"
              className="ml-1.5 inline-block h-[0.78em] w-[4px] translate-y-[0.06em] rounded-full bg-cobalt sm:w-[5px]"
            />
          )}
        </span>
      </div>
    );
  };

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-ivory bg-atelier-topography px-6 py-8 text-navy sm:px-10 sm:py-12"
      role="region"
      aria-label="Portfolio Introduction"
    >
      {/* Matching Clay Warmth Studio Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 62% at 50% 48%, rgba(235, 198, 180, 0.44) 0%, rgba(244, 224, 211, 0.24) 48%, transparent 80%)",
        }}
      />

      {/* Top Bar: Small Editorial Label + Non-blocking Skip */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between">
        <div
          ref={labelRef}
          className="inline-flex items-center gap-2.5 opacity-0"
        >
          <span className="h-2 w-2 rounded-full bg-cobalt" />
          <span className="font-intro-space text-xs font-medium tracking-[0.14em] text-navy/75 uppercase">
            {label}
          </span>
        </div>

        <button
          type="button"
          onClick={finishImmediately}
          className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-card-surface/90 px-4 py-1.5 font-intro-space text-xs font-medium text-navy shadow-sm transition-colors hover:border-cobalt hover:text-cobalt"
        >
          <span>Skip</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Center Stage: Sculptural 3D Typewriter Poster Matching Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <div ref={blockRef} className="relative flex flex-col items-center opacity-0">
          {/* Tilted Riveted Plaque */}
          <div className="mb-3 -rotate-6 self-start sm:-ml-6">
            <span className="inline-flex items-center gap-2 rounded-sm border border-[#142220]/20 bg-gradient-to-b from-[#F4EFE8] to-[#DED6CA] px-3 py-1 font-intro-space text-[10px] font-semibold uppercase tracking-[0.18em] text-[#142220] shadow-[0_6px_16px_rgba(20,34,32,0.14)]">
              <span className="h-1 w-1 rounded-full bg-[#142220]/55" />
              <span>VIBHAS KADAM · WELCOME</span>
              <span className="h-1 w-1 rounded-full bg-[#142220]/55" />
            </span>
          </div>

          <h2 className="sr-only">{heading}</h2>

          {/* Sculpted Line 1: Hello, I'm */}
          {renderSculptLine(
            line1Text,
            line1Count,
            0,
            activeLine === "heading" && typedHeadingCount <= line1Text.length
          )}

          {/* Sculptural Divider Pocket: Tilted Clay Rods + Mini Emblem */}
          <div className="my-2 flex items-center justify-center gap-4 sm:my-3 sm:gap-6">
            <span className="h-2.5 w-12 rotate-[14deg] rounded-full bg-[#C44B28] shadow-[0_5px_10px_rgba(127,42,18,0.25)] sm:w-16" />
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-navy/15 bg-deep-surface font-clash text-sm font-semibold text-[#FAF5EE] shadow-md sm:h-12 sm:w-12">
              VK
            </span>
            <span className="h-2.5 w-12 -rotate-[14deg] rounded-full bg-[#0E7C66] shadow-[0_5px_10px_rgba(8,78,64,0.25)] sm:w-16" />
          </div>

          {/* Sculpted Line 2: Vibhas. */}
          {line2Text &&
            renderSculptLine(
              line2Text,
              line2Count,
              3,
              activeLine === "heading" && typedHeadingCount > line1Text.length
            )}

          {/* Supporting Typewriter Subtitle Badge */}
          <div ref={subtitleWrapRef} className="relative mt-7 opacity-0">
            <div className="relative inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-cobalt-ink" />
              <div className="relative">
                <p
                  aria-hidden="true"
                  className="font-intro-space pointer-events-none invisible text-xs font-semibold tracking-[-0.01em] select-none sm:text-sm"
                >
                  {subtitle}
                </p>
                <p className="font-intro-space absolute inset-0 text-left text-xs font-semibold tracking-[-0.01em] text-[#142220] sm:text-sm">
                  <span>{visibleSubtitle}</span>
                  {activeLine === "subtitle" && (
                    <span
                      ref={subCursorRef}
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] rounded-full bg-[#142220]"
                    />
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Anchor + Live Typing Progress */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 border-t border-navy/10 pt-5">
        <span className="font-intro-space text-xs text-navy-muted">
          Vibhas Kadam
        </span>
        <div className="flex items-center gap-3">
          <div className="h-0.5 w-24 overflow-hidden rounded-full bg-navy/10">
            <div
              className="h-full bg-cobalt transition-all duration-100"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="font-intro-space text-xs text-navy/60">
            {progressPct}%
          </span>
        </div>
      </div>
    </div>
  );
}
