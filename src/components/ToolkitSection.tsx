"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  BarChart3,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Wrench,
} from "lucide-react";
import { toolkitCategories, type ToolkitCategory } from "@/data/portfolio";
import { SplitWords } from "./motion/SplitText";

const colorDotMap: Record<ToolkitCategory["color"], string> = {
  cobalt: "bg-cobalt text-[#FAF5EE] border-cobalt",
  coral: "bg-coral text-[#FAF5EE] border-coral",
  lime: "bg-lime text-[#142220] border-lime",
  lavender: "bg-lavender text-[#142220] border-lavender",
};

const tagActiveMap: Record<ToolkitCategory["color"], string> = {
  cobalt: "border-cobalt bg-cobalt text-[#FAF5EE] shadow-md",
  coral: "border-coral bg-coral text-[#FAF5EE] shadow-md",
  lime: "border-[#142220]/20 bg-lime text-[#142220] shadow-md",
  lavender: "border-[#142220]/20 bg-lavender text-[#142220] shadow-md",
};

const categoryIconMap: Record<string, React.ReactNode> = {
  "ai-ml": <BrainCircuit className="h-4 w-4" />,
  "data-analytics": <BarChart3 className="h-4 w-4" />,
  "software-dev": <Cpu className="h-4 w-4" />,
  "frontend-dev": <Code2 className="h-4 w-4" />,
  "tools-tech": <Wrench className="h-4 w-4" />,
};

export function ToolkitSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCluster, setActiveCluster] = useState<string>("all");
  const [hoveredSkill, setHoveredSkill] = useState<{
    name: string;
    note: string;
    category: string;
    relatedTo: string[];
  }>({
    name: "Python",
    note: "Core language across ML pipelines, data preprocessing, FastAPI backends, and remote sensing workflows.",
    category: "AI & Machine Learning",
    relatedTo: ["Scikit-learn", "Pandas", "FastAPI"],
  });

  const visibleCategories =
    activeCluster === "all"
      ? toolkitCategories
      : toolkitCategories.filter((c) => c.id === activeCluster);

  return (
    <section
      id="toolkit"
      className="relative overflow-hidden border-t border-navy/10 bg-ivory/45 py-24 backdrop-blur-[1px] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
                07 // Skills &amp; Toolkit
              </span>
              <span className="h-px w-12 bg-navy/20" />
            </motion.div>

            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-navy sm:text-5xl">
              <SplitWords text="An interactive" />{" "}
              <span className="font-serif font-normal italic text-cobalt-ink">
                technology constellation.
              </span>
            </h2>
          </div>

          {/* Animated Category Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-3xl border border-navy/10 bg-ivory-soft/80 p-1.5 lg:flex-nowrap">
            <button
              type="button"
              onClick={() => setActiveCluster("all")}
              className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 font-display text-xs font-semibold transition-colors ${
                activeCluster === "all"
                  ? "text-ivory"
                  : "text-navy/75 hover:text-navy"
              }`}
            >
              {activeCluster === "all" && (
                <motion.span
                  layoutId="toolkit-cat-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-navy"
                />
              )}
              <span className="relative z-10">All</span>
            </button>

            {toolkitCategories.map((cat) => {
              const active = activeCluster === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCluster(cat.id)}
                  className={`relative inline-flex whitespace-nowrap items-center gap-1.5 rounded-full px-3 py-1.5 font-display text-xs font-semibold transition-colors ${
                    active ? "text-ivory" : "text-navy/75 hover:text-navy"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="toolkit-cat-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-cobalt"
                    />
                  )}
                  <span className="relative z-10">{cat.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* LEFT: Orbital Constellation + Connection Lines + Hover Description Inspector */}
          <div className="space-y-5 lg:sticky lg:top-28 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-[2.2rem] border border-white/12 bg-deep-surface p-6 text-[#FAF5EE] sm:h-[380px]"
            >
              {/* Subtle SVG Network Connection Web */}
              <svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                aria-hidden="true"
              >
                <line x1="180" y1="44" x2="180" y2="316" stroke="#CBE3D7" strokeDasharray="3 5" />
                <line x1="44" y1="180" x2="316" y2="180" stroke="#0E7C66" strokeDasharray="3 5" />
                <line x1="80" y1="80" x2="280" y2="280" stroke="#EDB847" strokeOpacity="0.45" />
                <line x1="280" y1="80" x2="80" y2="280" stroke="#C44B28" strokeOpacity="0.45" />
              </svg>

              {/* Outer Orbit: AI & ML (top), Software (bottom-left), Frontend (bottom-right) */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="absolute h-[268px] w-[268px] rounded-full border border-dashed border-white/25 sm:h-[296px] sm:w-[296px]"
              >
                <button
                  type="button"
                  onClick={() => setActiveCluster("ai-ml")}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cobalt px-3 py-1 font-display text-[10px] font-semibold text-[#FAF5EE] shadow-lg transition-transform hover:scale-110"
                >
                  AI &amp; ML
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCluster("software-dev")}
                  className="absolute bottom-4 left-2 rounded-full bg-lime px-3 py-1 font-display text-[10px] font-semibold text-[#142220] shadow-lg transition-transform hover:scale-110"
                >
                  Software
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCluster("frontend-dev")}
                  className="absolute bottom-4 right-2 rounded-full bg-[#FAF5EE] px-2.5 py-1 font-display text-[10px] font-semibold text-[#142220] shadow-lg transition-transform hover:scale-110"
                >
                  Frontend
                </button>
              </motion.div>

              {/* Inner Counter-Orbit: Analytics (top-left) & Tools (top-right) */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
                className="absolute h-40 w-40 rounded-full border border-lavender/35"
              >
                <button
                  type="button"
                  onClick={() => setActiveCluster("data-analytics")}
                  className="absolute top-1/2 -left-8 -translate-y-1/2 rounded-full bg-coral px-2.5 py-1 font-display text-[10px] font-semibold text-[#FAF5EE] shadow-lg transition-transform hover:scale-110"
                >
                  Analytics
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCluster("tools-tech")}
                  className="absolute top-1/2 -right-6 -translate-y-1/2 rounded-full bg-lavender px-2.5 py-1 font-display text-[10px] font-semibold text-[#142220] shadow-lg transition-transform hover:scale-110"
                >
                  Tools
                </button>
              </motion.div>

              {/* Center Core */}
              <button
                type="button"
                onClick={() => setActiveCluster("all")}
                className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-white/25 bg-white/10 text-center backdrop-blur-md transition-transform hover:scale-105"
              >
                <span className="font-display text-lg font-bold text-lime">
                  VK
                </span>
                <span className="font-display text-[9px] uppercase tracking-wider text-[#FAF5EE]/80">
                  All Skills
                </span>
              </button>
            </motion.div>

            {/* Hover-Triggered Skill Description Inspector */}
            <div className="rounded-[1.8rem] border border-navy/12 bg-ivory-soft/90 p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-wider text-cobalt">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Skill Inspector</span>
                </span>
                <span className="rounded-full bg-card-surface px-2.5 py-0.5 font-display text-[10px] font-medium text-navy-muted">
                  {hoveredSkill.category}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredSkill.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3"
                >
                  <h3 className="font-display text-xl font-bold text-navy">
                    {hoveredSkill.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy-muted sm:text-sm">
                    {hoveredSkill.note}
                  </p>
                  {hoveredSkill.relatedTo.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 font-display text-[10px] font-semibold text-navy/60">
                        <Layers className="h-3 w-3" />
                        Connected:
                      </span>
                      {hoveredSkill.relatedTo.map((rel) => (
                        <span
                          key={rel}
                          className="rounded-full border border-cobalt/25 bg-cobalt/10 px-2.5 py-0.5 font-display text-[10px] font-medium text-cobalt"
                        >
                          {rel}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: 5 Interactive Skill Clusters */}
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((category, cIdx) => {
                const isSingle = visibleCategories.length === 1;
                return (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: cIdx * 0.05 }}
                    className={`rounded-[1.8rem] border border-navy/12 bg-ivory-soft/85 p-6 shadow-sm transition-shadow hover:border-cobalt/35 hover:shadow-md ${
                      isSingle || cIdx === 4 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-xl ${colorDotMap[category.color]}`}
                        >
                          {categoryIconMap[category.id]}
                        </span>
                        <h3 className="font-display text-base font-bold text-navy sm:text-lg">
                          {category.label}
                        </h3>
                      </div>
                      <span className="font-display text-[11px] text-navy-muted">
                        {category.items.length} skills
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((tech) => {
                        const isSelected = hoveredSkill.name === tech.name;
                        const isRelated = hoveredSkill.relatedTo.includes(
                          tech.name
                        );

                        return (
                          <motion.button
                            key={`${category.id}-${tech.name}`}
                            type="button"
                            onMouseEnter={() =>
                              setHoveredSkill({
                                name: tech.name,
                                note: tech.note,
                                category: category.label,
                                relatedTo: tech.relatedTo ?? [],
                              })
                            }
                            onClick={() =>
                              setHoveredSkill({
                                name: tech.name,
                                note: tech.note,
                                category: category.label,
                                relatedTo: tech.relatedTo ?? [],
                              })
                            }
                            whileHover={
                              shouldReduceMotion
                                ? undefined
                                : { y: -3, scale: 1.04 }
                            }
                            transition={{ duration: 0.18 }}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                              isSelected
                                ? tagActiveMap[category.color]
                                : isRelated
                                  ? "border-cobalt bg-cobalt/15 text-navy ring-1 ring-cobalt/35"
                                  : "border-navy/12 bg-card-surface text-navy hover:border-cobalt/40"
                            }`}
                          >
                            {tech.name}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
