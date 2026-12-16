"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Move, Palette, Sparkles, Sliders } from "lucide-react";

type MoodKey = "cobalt" | "coral" | "lavender" | "lime";

const moodConfigs: Record<
  MoodKey,
  { label: string; bg: string; text: string; hex: string }
> = {
  cobalt: {
    label: "Verdigris Teal",
    bg: "bg-cobalt",
    text: "text-[#FAF5EE]",
    hex: "#0E7C66",
  },
  coral: {
    label: "Burnt Terracotta",
    bg: "bg-coral",
    text: "text-[#FAF5EE]",
    hex: "#C44B28",
  },
  lavender: {
    label: "Celadon Sage",
    bg: "bg-lavender",
    text: "text-[#142220]",
    hex: "#C5DFD3",
  },
  lime: {
    label: "Champagne Ochre",
    bg: "bg-lime",
    text: "text-[#142220]",
    hex: "#EDB847",
  },
};

const cycleSteps = [
  { label: "01. Ideate", angle: 0, note: "Framing questions & visual mood" },
  { label: "02. Prototype", angle: 90, note: "Motion studies & interactive flows" },
  { label: "03. Engineer", angle: 180, note: "Type-safe architecture & models" },
  { label: "04. Polish", angle: 270, note: "Micro-interactions & details" },
];

function FrostedGlassCard({
  numeral,
  children,
  className = "",
  delay = 0,
  reducedMotion,
  onPointerMoveExtra,
  onPointerLeaveExtra,
}: {
  numeral: string;
  children: ReactNode;
  className?: string;
  delay?: number;
  reducedMotion: boolean | null;
  onPointerMoveExtra?: (e: React.MouseEvent<HTMLDivElement>) => void;
  onPointerLeaveExtra?: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 220, damping: 22 });
  const sy = useSpring(my, { stiffness: 220, damping: 22 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onPointerMoveExtra?.(e);
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    onPointerLeaveExtra?.();
    mx.set(0);
    my.set(0);
  };

  return (
    <div className={`perspective-1200 ${className}`}>
      <motion.div
        ref={cardRef}
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay }}
        whileHover={reducedMotion ? undefined : { y: -4 }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX: reducedMotion ? 0 : rotateX,
          rotateY: reducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
          boxShadow:
            "inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 1px 0 0 rgba(255, 255, 255, 0.14), 0 26px 60px -18px rgba(0, 0, 0, 0.68)",
        }}
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/18 bg-[#112320]/62 p-6 backdrop-blur-2xl"
      >
        {/* Translucent Watermark Index Numeral */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-5 z-0 font-display text-7xl font-bold leading-none tracking-tighter text-white/[0.06] select-none sm:text-8xl"
        >
          {numeral}
        </span>

        {children}
      </motion.div>
    </div>
  );
}

export function DesignPlaygroundSection() {
  const shouldReduceMotion = useReducedMotion();
  const [mood, setMood] = useState<MoodKey>("cobalt");
  const [serifActive, setSerifActive] = useState(true);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const dragAreaRef = useRef<HTMLDivElement>(null);

  const activeMood = moodConfigs[mood];
  const activeStep = cycleSteps[cycleIndex];

  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setSpotlight({ x, y, active: true });
  };

  return (
    <section
      id="playground"
      className="relative overflow-hidden border-t border-white/10 bg-[#0C1816] bg-atelier-constellation-dark py-24 text-[#FAF5EE] sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-cobalt/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-80 w-80 rounded-full bg-coral/18 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-lime">
                06 // Design Playground
              </span>
              <span className="h-px w-12 bg-white/20" />
            </motion.div>

            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="font-display text-3xl font-bold tracking-[-0.03em] text-[#FAF5EE] sm:text-5xl"
            >
              Beyond code:{" "}
              <span className="font-serif font-normal italic text-lavender">
                visual &amp; motion experiments.
              </span>
            </motion.h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#FAF5EE]/70 sm:text-base">
            A playful sandbox of frosted glass lighting, 3D hover tilt, spring
            physics, and type specimens—because craft lives in the smallest
            details.
          </p>
        </div>

        {/* Frosted Cards Stage with Luminous Floating Spheres Behind Glass */}
        <div className="relative">
          {/* Sphere 1: Terracotta-Ochre Orb peeking behind lower-left of Exp 01 */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion ? undefined : { y: [-8, 8, -8], scale: [1, 1.04, 1] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-10 -left-10 z-0 h-48 w-48 rounded-full shadow-[0_0_65px_rgba(196,75,40,0.45)] sm:h-56 sm:w-56"
            style={{
              background:
                "linear-gradient(135deg, #EDB847 0%, #C44B28 70%, #8C2B11 100%)",
            }}
          />

          {/* Sphere 2: Floating Ochre-Amber Pearl between Exp 01 & Exp 02 */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion ? undefined : { y: [6, -10, 6] }
            }
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-[18%] left-[53%] z-0 hidden h-28 w-28 rounded-full shadow-[0_0_45px_rgba(237,184,71,0.4)] lg:block"
            style={{
              background:
                "linear-gradient(145deg, #F8D882 0%, #EDB847 55%, #C44B28 100%)",
            }}
          />

          {/* Sphere 3: Large Verdigris-Celadon Luminous Sphere behind Exp 02 / Exp 04 */}
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion ? undefined : { y: [10, -10, 10], scale: [1, 1.05, 1] }
            }
            transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute top-[22%] -right-10 z-0 h-60 w-60 rounded-full shadow-[0_0_75px_rgba(14,124,102,0.48)] sm:h-72 sm:w-72"
            style={{
              background:
                "linear-gradient(135deg, #CBE3D7 0%, #0E7C66 55%, #074337 100%)",
            }}
          />

          <div className="relative z-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {/* Experiment 1 */}
            <FrostedGlassCard
              numeral="01"
              reducedMotion={shouldReduceMotion}
              className="lg:col-span-7"
            >
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-lavender">
                  <Palette className="h-4 w-4" />
                  <span>Exp 01 // Color &amp; Type Specimen</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSerifActive((prev) => !prev)}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-display text-[11px] text-[#FAF5EE] transition-colors hover:bg-[#FAF5EE] hover:text-[#142220]"
                >
                  Style: {serifActive ? "Editorial Serif" : "Modern Sans"}
                </button>
              </div>

              <motion.div
                layout
                className={`relative z-10 my-6 flex min-h-[168px] flex-col justify-between rounded-2xl p-6 shadow-lg transition-colors duration-300 ${activeMood.bg} ${activeMood.text}`}
              >
                <div className="flex items-center justify-between font-display text-[11px] opacity-85">
                  <span>{activeMood.label}</span>
                  <span>{activeMood.hex}</span>
                </div>
                <p
                  className={`mt-4 text-3xl leading-tight sm:text-4xl ${
                    serifActive
                      ? "font-serif italic tracking-normal"
                      : "font-display font-bold tracking-tight"
                  }`}
                >
                  Intelligence feels effortless when design leads the way.
                </p>
              </motion.div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-display text-xs text-[#FAF5EE]/65">
                  Switch art-direction mood:
                </span>
                <div className="flex items-center gap-2">
                  {(Object.keys(moodConfigs) as MoodKey[]).map((key) => {
                    const item = moodConfigs[key];
                    const selected = mood === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMood(key)}
                        aria-label={`Select ${item.label}`}
                        className={`h-8 w-8 rounded-full border-2 transition-transform ${
                          item.bg
                        } ${
                          selected
                            ? "scale-110 border-[#FAF5EE] ring-2 ring-white/40"
                            : "border-transparent opacity-75 hover:opacity-100"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </FrostedGlassCard>

            {/* Experiment 2 */}
            <FrostedGlassCard
              numeral="02"
              delay={0.08}
              reducedMotion={shouldReduceMotion}
              className="lg:col-span-5"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-lime">
                  <Move className="h-4 w-4" />
                  <span>Exp 02 // Spring Physics</span>
                </div>
                <span className="font-display text-[11px] text-[#FAF5EE]/60">
                  Drag &amp; release
                </span>
              </div>

              <div
                ref={dragAreaRef}
                className="relative z-10 my-5 flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/20 bg-[#07110F]/75 backdrop-blur-sm"
              >
                <span className="pointer-events-none font-display text-[10px] uppercase tracking-wider text-[#FAF5EE]/35">
                  Elastic Boundary
                </span>
                <motion.div
                  drag={!shouldReduceMotion}
                  dragConstraints={dragAreaRef}
                  dragElastic={0.45}
                  dragSnapToOrigin
                  whileDrag={{ scale: 1.12 }}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  data-cursor="Drag"
                  className="touch-none absolute flex h-20 w-20 cursor-grab items-center justify-center rounded-3xl bg-gradient-to-br from-lime via-coral to-lavender font-display text-sm font-bold text-[#142220] shadow-xl active:cursor-grabbing"
                >
                  Pull Me
                </motion.div>
              </div>

              <p className="relative z-10 text-xs leading-relaxed text-[#FAF5EE]/70">
                Tactile spring-physics feedback makes interfaces feel alive
                rather than mechanical.
              </p>
            </FrostedGlassCard>

            {/* Experiment 3 */}
            <FrostedGlassCard
              numeral="03"
              reducedMotion={shouldReduceMotion}
              onPointerMoveExtra={handleSpotlightMove}
              onPointerLeaveExtra={() =>
                setSpotlight((prev) => ({ ...prev, active: false }))
              }
              className="lg:col-span-6"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
                style={{
                  opacity: spotlight.active ? 1 : 0.35,
                  background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(197, 223, 211, 0.26), transparent 70%)`,
                }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <div className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-coral">
                  <Sparkles className="h-4 w-4" />
                  <span>Exp 03 // Surface Lighting</span>
                </div>
                <span className="font-display text-[11px] text-[#FAF5EE]/65">
                  X:{spotlight.x}% · Y:{spotlight.y}%
                </span>
              </div>

              <div className="relative z-10 my-6">
                <p className="font-display text-2xl font-semibold leading-snug text-[#FAF5EE]">
                  Subtle radial illumination guides visual focus without
                  cluttering the layout.
                </p>
              </div>

              <span className="relative z-10 font-display text-[11px] text-[#FAF5EE]/60">
                Move pointer across card to inspect 3D tilt &amp; lighting
              </span>
            </FrostedGlassCard>

            {/* Experiment 4 */}
            <FrostedGlassCard
              numeral="04"
              delay={0.08}
              reducedMotion={shouldReduceMotion}
              className="lg:col-span-6"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-lavender">
                  <Sliders className="h-4 w-4" />
                  <span>Exp 04 // Craft Cycle</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setCycleIndex((prev) => (prev + 1) % cycleSteps.length)
                  }
                  className="rounded-full bg-lime px-3.5 py-1 font-display text-[11px] font-semibold text-[#142220] shadow-md transition-transform hover:scale-105"
                >
                  Next Phase →
                </button>
              </div>

              <div className="relative z-10 my-5 flex items-center gap-6">
                <motion.div
                  animate={{ rotate: activeStep.angle }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-lavender/40 bg-[#07110F]/85"
                >
                  <span className="absolute -top-1.5 h-3 w-3 rounded-full bg-lime" />
                  <span className="font-display text-xs text-lavender">
                    0{cycleIndex + 1}
                  </span>
                </motion.div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#FAF5EE]">
                    {activeStep.label}
                  </h3>
                  <p className="mt-1 text-sm text-[#FAF5EE]/72">
                    {activeStep.note}
                  </p>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-4 gap-2">
                {cycleSteps.map((step, i) => (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => setCycleIndex(i)}
                    className={`h-1.5 rounded-full transition-colors ${
                      i === cycleIndex
                        ? "bg-lime"
                        : "bg-white/15 hover:bg-white/35"
                    }`}
                    aria-label={`Select ${step.label}`}
                  />
                ))}
              </div>
            </FrostedGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
