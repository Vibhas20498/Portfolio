"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import gsap from "gsap";
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { ensureGsapRegistered } from "@/lib/motion";
import { MagneticButton } from "./MagneticButton";

const HeroSculptShapesCanvas = dynamic(
  () => import("./three/HeroSculptShapesCanvas"),
  { ssr: false }
);

const HeroAvatarCanvas = dynamic(
  () => import("./three/HeroAvatarCanvas"),
  { ssr: false }
);

const marqueeItems = [
  "Creative Technologist",
  "AI & Machine Learning",
  "Data Analytics",
  "Full-Stack Software",
  "UI/UX & Motion Craft",
];

type SculptGlyph = {
  char: string;
  color: string;
  depthColor: string;
  y: number;
  rotate: number;
  scaleY?: number;
  delay: number;
};

const topWordGlyphs: SculptGlyph[] = [
  { char: "D", color: "#5C8D82", depthColor: "#3B6259", y: -2, rotate: -3, scaleY: 1.06, delay: 0.05 },
  { char: "e", color: "#85BCA8", depthColor: "#508672", y: 8, rotate: 2, scaleY: 0.92, delay: 0.1 },
  { char: "S", color: "#0E7C66", depthColor: "#084E40", y: -4, rotate: -2, scaleY: 1.02, delay: 0.14 },
  { char: "i", color: "#D56B4E", depthColor: "#9A3F26", y: 4, rotate: 2, scaleY: 0.96, delay: 0.18 },
  { char: "G", color: "#C44B28", depthColor: "#7F2A12", y: -8, rotate: -2, scaleY: 1.06, delay: 0.22 },
  { char: "n", color: "#0A6352", depthColor: "#053B30", y: 6, rotate: 2, scaleY: 0.95, delay: 0.26 },
];

const bottomWordGlyphs: SculptGlyph[] = [
  { char: "E", color: "#C44B28", depthColor: "#7F2A12", y: -6, rotate: -2, scaleY: 1.06, delay: 0.14 },
  { char: "n", color: "#5C8D82", depthColor: "#3B6259", y: 10, rotate: 2, scaleY: 0.92, delay: 0.18 },
  { char: "G", color: "#0E7C66", depthColor: "#084E40", y: -2, rotate: -2, scaleY: 1.04, delay: 0.22 },
  { char: "i", color: "#85BCA8", depthColor: "#508672", y: 6, rotate: 2, scaleY: 0.96, delay: 0.25 },
  { char: "N", color: "#D56B4E", depthColor: "#9A3F26", y: -6, rotate: -1, scaleY: 1.05, delay: 0.29 },
  { char: "e", color: "#0A6352", depthColor: "#053B30", y: 8, rotate: 2, scaleY: 0.92, delay: 0.33 },
  { char: "e", color: "#C44B28", depthColor: "#7F2A12", y: 4, rotate: -2, scaleY: 0.94, delay: 0.37 },
  { char: "R", color: "#0E7C66", depthColor: "#084E40", y: -6, rotate: 2, scaleY: 1.06, delay: 0.41 },
];

const emptySubscribe = () => () => {};

function buildExtrusionShadow(depthColor: string) {
  return `1px 1px 0 ${depthColor}, 2px 2px 0 ${depthColor}, 3px 3px 0 ${depthColor}, 4px 4px 0 ${depthColor}, 5px 6px 14px rgba(20, 34, 32, 0.16)`;
}

export function HeroSection() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const webglPointer = useRef({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();
  const [spinPulse, setSpinPulse] = useState(0);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 22 });

  const tiltX = useTransform(smoothY, [-1, 1], [4, -4]);
  const tiltY = useTransform(smoothX, [-1, 1], [-5, 5]);
  const plaqueShiftX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const plaqueShiftY = useTransform(smoothY, [-1, 1], [-6, 6]);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current || !stageRef.current) {
      return;
    }
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.to(stageRef.current, {
        yPercent: 8,
        opacity: 0.78,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(normX);
    pointerY.set(normY);
    webglPointer.current = { x: normX, y: normY };
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    webglPointer.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-transparent pt-24 pb-0 sm:pt-28"
    >
      {/* Tactile Clay Warmth Studio Backdrop Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 62% at 50% 45%, rgba(235, 198, 180, 0.44) 0%, rgba(244, 224, 211, 0.25) 48%, transparent 80%)",
        }}
      />

      {/* Full-Stage Floating 3D Clay Geometric Forms */}
      {mounted && !shouldReduceMotion && (
        <div className="pointer-events-none absolute inset-0 z-0 hidden sm:block">
          <HeroSculptShapesCanvas pointer={webglPointer} />
        </div>
      )}

      {/* Centerpiece Stage */}
      <div
        ref={stageRef}
        className="perspective-1200 relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 pt-4 pb-6 sm:px-6 lg:px-10"
      >
        <motion.div
          style={{
            rotateX: shouldReduceMotion ? 0 : tiltX,
            rotateY: shouldReduceMotion ? 0 : tiltY,
          }}
          className="relative flex flex-col items-center text-center"
        >
          {/* Tilted Pinned Metal Tag Plaque */}
          <motion.div
            style={{
              x: shouldReduceMotion ? 0 : plaqueShiftX,
              y: shouldReduceMotion ? 0 : plaqueShiftY,
            }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: -16, rotate: -14 }}
            animate={{ opacity: 1, y: 0, rotate: -8 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2 self-start sm:-ml-6 sm:mb-0"
          >
            <span className="inline-flex items-center gap-2 rounded-sm border border-[#142220]/20 bg-gradient-to-b from-[#F4EFE8] to-[#DED6CA] px-3 py-1 font-intro-space text-[10px] font-semibold uppercase tracking-[0.18em] text-[#142220] shadow-[0_6px_16px_rgba(20,34,32,0.14)] sm:text-[11px]">
              <span className="h-1 w-1 rounded-full bg-[#142220]/55" />
              <span>AI · ML · DATA · SOFTWARE</span>
              <span className="h-1 w-1 rounded-full bg-[#142220]/55" />
            </span>
          </motion.div>

          {/* Accessible H1 for screen readers & semantics */}
          <h1 className="sr-only">
            Vibhas Kadam — Design Engineer &amp; AI Builder
          </h1>

          {/* TOP SCULPTURAL WORD: CREATIVE */}
          <div
            aria-hidden="true"
            className="relative z-10 flex select-none items-end justify-center gap-[0.02em] sm:gap-[0.04em]"
          >
            {topWordGlyphs.map((glyph, idx) => (
              <motion.span
                key={`top-${idx}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : { y: 42, opacity: 0, scaleY: 0.8 }
                }
                animate={{
                  y: glyph.y,
                  opacity: 1,
                  scaleY: glyph.scaleY ?? 1,
                  rotate: glyph.rotate,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: glyph.y - 14,
                        scale: 1.08,
                        rotate: 0,
                        transition: { type: "spring", stiffness: 380, damping: 16 },
                      }
                }
                transition={{
                  duration: 0.72,
                  delay: glyph.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  color: glyph.color,
                  textShadow: buildExtrusionShadow(glyph.depthColor),
                }}
                className="font-sculpt inline-block cursor-default text-[clamp(4rem,11.4vw,8.4rem)] font-bold leading-[0.84] tracking-[-0.025em] origin-bottom"
              >
                {glyph.char}
              </motion.span>
            ))}
          </div>

          {/* CENTERPOCKET: Tilted Flanking Clay Rods + Interactive 3D Clay Portrait */}
          <div className="relative z-20 -my-1 flex items-center justify-center gap-3 sm:-my-2 sm:gap-6">
            {/* Left Tilted Clay Bar */}
            <motion.span
              initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1, rotate: 14 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              aria-hidden="true"
              className="hidden h-3 w-16 rounded-full bg-[#C44B28] shadow-[0_6px_12px_rgba(127,42,18,0.28)] sm:block md:w-20"
            />

            {/* Interactive 3D Clay Head Sculpture */}
            <motion.button
              type="button"
              onClick={() => setSpinPulse((p) => p + 1)}
              initial={shouldReduceMotion ? false : { scale: 0.65, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.18 }}
              aria-label="Interactive 3D portrait of Vibhas Kadam — click to spin"
              data-cursor="Spin Me"
              className="relative h-28 w-28 cursor-pointer rounded-full focus:outline-none sm:h-36 sm:w-36 md:h-40 md:w-40"
            >
              {mounted ? (
                <HeroAvatarCanvas pointer={webglPointer} spinPulse={spinPulse} />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full border border-navy/15 bg-card-surface/80 font-sculpt text-3xl font-bold text-navy shadow-md">
                  VK
                </div>
              )}
            </motion.button>

            {/* Right Tilted Clay Bar */}
            <motion.span
              initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1, rotate: -14 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              aria-hidden="true"
              className="hidden h-3 w-16 rounded-full bg-[#0E7C66] shadow-[0_6px_12px_rgba(8,78,64,0.28)] sm:block md:w-20"
            />
          </div>

          {/* BOTTOM SCULPTURAL WORD: DEVELOPER */}
          <div
            aria-hidden="true"
            className="relative z-10 flex select-none items-start justify-center gap-[0.015em] sm:gap-[0.03em]"
          >
            {bottomWordGlyphs.map((glyph, idx) => (
              <motion.span
                key={`bot-${idx}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : { y: 48, opacity: 0, scaleY: 0.8 }
                }
                animate={{
                  y: glyph.y,
                  opacity: 1,
                  scaleY: glyph.scaleY ?? 1,
                  rotate: glyph.rotate,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: glyph.y - 12,
                        scale: 1.08,
                        rotate: 0,
                        transition: { type: "spring", stiffness: 380, damping: 16 },
                      }
                }
                transition={{
                  duration: 0.72,
                  delay: glyph.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  color: glyph.color,
                  textShadow: buildExtrusionShadow(glyph.depthColor),
                }}
                className="font-sculpt inline-block cursor-default text-[clamp(3.75rem,10.8vw,8.1rem)] font-bold leading-[0.84] tracking-[-0.025em] origin-top"
              >
                {glyph.char}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Supporting Editorial Identity Strip & CTAs below Centerpiece */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45 }}
          className="mt-7 flex max-w-2xl flex-col items-center text-center sm:mt-8"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1 font-display text-[11px] font-semibold text-[#142220] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-cobalt-ink" />
              {siteConfig.tagline}
            </span>
            <span className="rounded-full border border-navy/15 bg-card-surface/85 px-3 py-1 font-intro-space text-[11px] font-medium text-navy-muted backdrop-blur-sm">
              Vibhas Kadam · Portfolio
            </span>
          </div>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-navy-muted sm:text-base">
            I blend <strong className="font-semibold text-navy">AI &amp; Machine Learning</strong>,{" "}
            <strong className="font-semibold text-navy">Data Analytics</strong>,{" "}
            <strong className="font-semibold text-navy">Full-Stack Software</strong>, and{" "}
            <strong className="font-semibold text-navy">UI/UX Design</strong> into expressive, human-centered digital products.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton
              href="#projects"
              cursorLabel="Explore"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#17947C] via-[#0E7C66] to-[#085546] px-7 py-3.5 text-sm font-semibold text-[#FAF5EE] transition-all duration-300 hover:brightness-110"
            >
              <span>Explore My Work</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime text-[#142220] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowDownRight className="h-3.5 w-3.5" />
              </span>
            </MagneticButton>

            <MagneticButton
              href="#contact"
              cursorLabel="Connect"
              className="group inline-flex items-center gap-2 rounded-full border border-navy/20 bg-gradient-to-b from-[#FFFDF9] to-[#EAE0D2] px-7 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:border-cobalt hover:from-[#F6CF73] hover:to-[#DF9F2B] hover:text-[#142220]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.72, duration: 0.6 }}
          className="mt-6 flex w-full items-center justify-between pt-2"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-3 font-display text-xs font-medium uppercase tracking-[0.06em] text-navy/70 transition-colors hover:text-cobalt-ink"
          >
            <span className="relative flex h-7 w-4.5 items-start justify-center rounded-full border border-navy/25 p-1">
              <motion.span
                animate={shouldReduceMotion ? undefined : { y: [0, 8, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-1.5 w-1.5 rounded-full bg-cobalt"
              />
            </span>
            <span>Scroll to explore</span>
          </a>

          <span className="hidden font-display text-xs text-navy/55 sm:inline">
            00 // CREATIVE TECHNOLOGIST PORTFOLIO
          </span>
        </motion.div>
      </div>

      {/* Kinetic Editorial Ticker Strip */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-deep-surface py-3 text-[#FAF5EE]">
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 whitespace-nowrap font-display text-xs font-medium uppercase tracking-[0.06em]"
        >
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
            (item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-lime" aria-hidden="true">
                  ✦
                </span>
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
