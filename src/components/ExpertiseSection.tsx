"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Play, RotateCcw } from "lucide-react";
import { expertiseDomains, type ExpertiseDomain } from "@/data/portfolio";

const accentThemeMap = {
  cobalt: {
    cardBg: "surface-domain-cobalt border-cobalt/25",
    badge: "bg-cobalt text-[#FAF5EE]",
    pill: "border-cobalt/25 bg-card-surface/85 text-navy hover:bg-cobalt hover:text-[#FAF5EE]",
    glow: "bg-cobalt/20",
  },
  coral: {
    cardBg: "surface-domain-coral border-coral/25",
    badge: "bg-coral text-[#FAF5EE]",
    pill: "border-coral/25 bg-card-surface/85 text-navy hover:bg-coral hover:text-[#FAF5EE]",
    glow: "bg-coral/20",
  },
  lime: {
    cardBg: "surface-domain-lime border-navy/15",
    badge: "bg-lime text-[#142220]",
    pill: "border-navy/15 bg-card-surface/85 text-navy hover:bg-lime hover:text-[#142220]",
    glow: "bg-lime/25",
  },
  lavender: {
    cardBg: "surface-domain-lavender border-lavender/35",
    badge: "bg-lavender text-[#142220]",
    pill: "border-navy/15 bg-card-surface/85 text-navy hover:bg-lavender hover:text-[#142220]",
    glow: "bg-lavender/25",
  },
};

const neuralEdges = [
  [38, 25, 115, 22, 0],
  [38, 25, 115, 55, 0],
  [38, 55, 115, 22, 1],
  [38, 55, 115, 88, 1],
  [38, 85, 115, 55, 2],
  [38, 85, 115, 88, 2],
  [115, 22, 195, 38, 3],
  [115, 55, 195, 38, 4],
  [115, 55, 195, 75, 4],
  [115, 88, 195, 75, 5],
  [195, 38, 248, 55, 6],
  [195, 75, 248, 55, 7],
] as const;

const neuralNodes = [
  { cx: 38, cy: 25, r: 5, c: "#CBE3D7" },
  { cx: 38, cy: 55, r: 5, c: "#0E7C66" },
  { cx: 38, cy: 85, r: 5, c: "#CBE3D7" },
  { cx: 115, cy: 22, r: 5.5, c: "#0E7C66" },
  { cx: 115, cy: 55, r: 6.5, c: "#EDB847" },
  { cx: 115, cy: 88, r: 5.5, c: "#0E7C66" },
  { cx: 195, cy: 38, r: 6, c: "#C44B28" },
  { cx: 195, cy: 75, r: 6, c: "#CBE3D7" },
  { cx: 248, cy: 55, r: 7, c: "#EDB847" },
] as const;

const analyticsBars = [
  { label: "SQL", height: 42 },
  { label: "Clean", height: 68 },
  { label: "EDA", height: 54 },
  { label: "Stats", height: 86 },
  { label: "BI", height: 64 },
  { label: "Python", height: 94 },
  { label: "Viz", height: 76 },
];

const designSwatches = [
  { hex: "#0E7C66", bg: "bg-cobalt", accent: "bg-lime" },
  { hex: "#CBE3D7", bg: "bg-lavender", accent: "bg-cobalt" },
  { hex: "#C44B28", bg: "bg-coral", accent: "bg-navy" },
  { hex: "#EDB847", bg: "bg-lime", accent: "bg-coral" },
] as const;

function DomainIllustration({
  type,
}: {
  type: ExpertiseDomain["visualType"];
}) {
  const shouldReduceMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState<number>(4);
  const [activeBar, setActiveBar] = useState<number>(5);
  const [codeStep, setCodeStep] = useState<number>(0);
  const [swatchIdx, setSwatchIdx] = useState<number>(0);

  if (type === "neural") {
    return (
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-deep-surface p-4">
        <svg viewBox="0 0 280 110" className="h-full w-full" aria-hidden="true">
          {neuralEdges.map(([x1, y1, x2, y2, srcIdx], idx) => {
            const isHighlighted = srcIdx === activeNode;
            return (
              <motion.line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isHighlighted ? "#EDB847" : "#CBE3D7"}
                strokeWidth={isHighlighted ? "2.2" : "1.2"}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        strokeOpacity: isHighlighted
                          ? [0.6, 1, 0.6]
                          : [0.22, 0.55, 0.22],
                      }
                }
                transition={{
                  duration: isHighlighted ? 1.1 : 2.6,
                  repeat: Infinity,
                  delay: idx * 0.1,
                }}
              />
            );
          })}
          {neuralNodes.map((node, i) => {
            const selected = activeNode === i;
            return (
              <motion.circle
                key={i}
                cx={node.cx}
                cy={node.cy}
                r={selected ? node.r + 2 : node.r}
                fill={selected ? "#EDB847" : node.c}
                stroke={selected ? "#FAF5EE" : "none"}
                strokeWidth={selected ? "1.5" : "0"}
                className="cursor-pointer"
                onMouseEnter={() => setActiveNode(i)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveNode(i);
                }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.3 }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: selected ? [1.05, 1.28, 1.05] : [1, 1.14, 1] }
                }
                transition={{
                  duration: selected ? 1.2 : 2.2,
                  repeat: Infinity,
                  delay: i * 0.16,
                }}
              />
            );
          })}
        </svg>
        <span className="pointer-events-none absolute bottom-2.5 right-3 font-display text-[10px] font-medium text-lavender/85">
          Hover nodes · Node 0{activeNode + 1}
        </span>
      </div>
    );
  }

  if (type === "analytics") {
    const activeItem = analyticsBars[activeBar];
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-2xl border border-coral/25 bg-card-surface p-4">
        <div className="flex items-center justify-between font-display text-[10px] font-semibold text-navy-muted">
          <span>EDA // INTERACTIVE BARS</span>
          <span className="rounded-full bg-coral/15 px-2 py-0.5 text-coral">
            {activeItem.label}
          </span>
        </div>
        <div className="flex h-20 items-end gap-2 pt-2">
          {analyticsBars.map((bar, idx) => {
            const selected = activeBar === idx;
            return (
              <motion.button
                key={bar.label}
                type="button"
                aria-label={`Inspect ${bar.label}`}
                onMouseEnter={() => setActiveBar(idx)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveBar(idx);
                }}
                initial={{ height: "20%" }}
                whileInView={{ height: `${bar.height}%` }}
                viewport={{ once: true }}
                whileHover={shouldReduceMotion ? undefined : { scaleY: 1.08 }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`flex-1 origin-bottom cursor-pointer rounded-t-lg transition-colors duration-200 focus:outline-none ${
                  selected
                    ? "bg-coral shadow-sm"
                    : idx === 3
                      ? "bg-cobalt/75 hover:bg-cobalt"
                      : "bg-navy/15 hover:bg-coral/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    );
  }

  if (type === "code") {
    const states = [
      { cmd: "buildSystem()", status: "ready", color: "text-lime" },
      { cmd: "runInference()", status: "compiling routes...", color: "text-lavender" },
      { cmd: "deployEdge()", status: "live on edge", color: "text-coral" },
    ];
    const current = states[codeStep];

    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-deep-surface p-4 text-[#FAF5EE]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-coral" />
            <span className="h-2.5 w-2.5 rounded-full bg-lime" />
            <span className="h-2.5 w-2.5 rounded-full bg-lavender" />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setCodeStep((s) => (s + 1) % states.length);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 font-display text-[10px] font-medium text-lime transition-colors hover:bg-lime hover:text-[#142220]"
          >
            {codeStep === 2 ? (
              <RotateCcw className="h-2.5 w-2.5" />
            ) : (
              <Play className="h-2.5 w-2.5" />
            )}
            <span>Run</span>
          </button>
        </div>
        <div className="space-y-1.5 font-display text-[11px] leading-tight">
          <div className="flex items-center gap-2">
            <span className="text-lavender">const</span>
            <span className="text-lime">pipeline</span>
            <span className="text-[#FAF5EE]/60">=</span>
            <span className="text-coral">{current.cmd}</span>
          </div>
          <div className="flex items-center gap-2 pl-3">
            <span className="text-[#FAF5EE]/55">stack:</span>
            <span className="text-[#FAF5EE]">
              [&quot;Next.js&quot;, &quot;FastAPI&quot;, &quot;TS&quot;]
            </span>
          </div>
          <motion.div
            key={codeStep}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex items-center gap-1.5 ${current.color}`}
          >
            <span>&gt;_</span>
            <span>{current.status}</span>
          </motion.div>
        </div>
      </div>
    );
  }

  const activeSwatch = designSwatches[swatchIdx];
  return (
    <div className="relative flex h-36 w-full items-center justify-between overflow-hidden rounded-2xl border border-navy/12 bg-card-surface p-4">
      <div className="relative flex h-24 w-40 flex-col justify-between rounded-xl border border-dashed border-cobalt/50 bg-lavender/20 p-2.5">
        <span className="absolute -top-1 -left-1 h-2 w-2 bg-cobalt" />
        <span className="absolute -top-1 -right-1 h-2 w-2 bg-cobalt" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 bg-cobalt" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-cobalt" />
        <div className="h-3 w-20 rounded-full bg-navy/80 transition-all duration-300" />
        <div className="flex gap-1.5">
          <motion.div
            layout
            className={`h-8 flex-1 rounded-lg transition-colors duration-300 ${activeSwatch.bg}`}
          />
          <motion.div
            layout
            className={`h-8 w-8 rounded-lg transition-colors duration-300 ${activeSwatch.accent}`}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        {designSwatches.map((swatch, idx) => {
          const active = swatchIdx === idx;
          return (
            <button
              key={swatch.hex}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSwatchIdx(idx);
              }}
              className={`flex items-center gap-2 rounded-full px-1.5 py-0.5 text-left transition-colors ${
                active ? "bg-navy/8 font-semibold" : "hover:bg-navy/5"
              }`}
            >
              <span
                className={`h-3 w-3 rounded-full border border-navy/20 ${swatch.bg} ${
                  active ? "scale-110 ring-2 ring-cobalt/40" : ""
                }`}
              />
              <span className="font-display text-[10px] text-navy-muted">
                {swatch.hex}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TiltExpertiseCard({
  domain,
  idx,
}: {
  domain: ExpertiseDomain;
  idx: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const theme = accentThemeMap[domain.accentColor];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: idx * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`perspective-1200 ${idx % 2 === 1 ? "md:mt-10" : ""}`}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
        }}
        whileHover={shouldReduceMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.25 }}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] transition-shadow duration-300 hover:shadow-[0_28px_60px_-22px_rgba(0,0,0,0.45)] sm:p-7 ${theme.cardBg}`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-125 ${theme.glow}`}
        />

        <div>
          <div className="mb-5 flex items-center justify-between">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 font-display text-xs font-semibold ${theme.badge}`}
            >
              {domain.index}
            </span>
            <span className="font-display text-[11px] font-medium uppercase tracking-wider text-navy/60">
              Interactive Domain
            </span>
          </div>

          <DomainIllustration type={domain.visualType} />

          <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-navy">
            {domain.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-navy-muted">
            {domain.description}
          </p>
        </div>

        <div className="mt-6 border-t border-navy/10 pt-5">
          <p className="mb-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-navy/60">
            Core Capabilities
          </p>
          <div className="flex flex-wrap gap-1.5">
            {domain.skills.map((skill) => (
              <span
                key={skill}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200 ${theme.pill}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative border-t border-navy/10 bg-ivory-soft/45 py-24 backdrop-blur-[1px] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
                02 // Expertise
              </span>
              <span className="h-px w-12 bg-navy/20" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="font-display text-3xl font-bold tracking-[-0.03em] text-navy sm:text-5xl"
            >
              Four disciplines,{" "}
              <span className="font-serif font-normal italic text-cobalt-ink">
                one creative workflow.
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md text-sm leading-relaxed text-navy-muted sm:text-base"
          >
            From training intelligent models and decoding datasets to shipping
            full-stack products and crafting intuitive visual interfaces.
          </motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {expertiseDomains.map((domain, idx) => (
            <TiltExpertiseCard key={domain.id} domain={domain} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
