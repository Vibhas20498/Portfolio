"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectItem } from "@/data/projects";

const emptySubscribe = () => () => {};

export function ProjectVisualPreview({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useReducedMotion();

  if (project.screenshotUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-navy/12 bg-ivory-soft shadow-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.screenshotUrl}
          alt={`${project.title} live interface preview`}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-navy/25 to-transparent"
        />
      </div>
    );
  }

  const labelText = project.isPlaceholder
    ? "Visual Placeholder — Supply Screenshots"
    : "Interactive Concept Preview";

  if (project.previewVariant === "knowlith") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#0D1A18] p-5 text-[#FAF5EE]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-cobalt/35 blur-3xl transition-transform duration-500 group-hover:scale-125"
        />

        <div className="relative flex items-center justify-between gap-2">
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-lavender">
            KNOWLITH // RAG WORKSPACE
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-display text-[10px] text-lime">
            {labelText}
          </span>
        </div>

        <div className="relative my-4 grid flex-1 gap-3 sm:grid-cols-5">
          <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-white/5 p-3 transition-transform duration-500 group-hover:-translate-y-0.5 sm:col-span-2">
            <div>
              <div className="font-display text-[10px] font-medium text-[#FAF5EE]/60">
                SOURCE DOCUMENTS
              </div>
              <div className="mt-2.5 space-y-2">
                <div className="rounded-lg border border-cobalt/60 bg-cobalt/25 px-2.5 py-1.5 text-[11px] font-medium">
                  research_paper.pdf
                </div>
                <div className="rounded-lg bg-white/5 px-2.5 py-1.5 text-[11px] text-[#FAF5EE]/70">
                  architecture_notes.md
                </div>
                {!compact && (
                  <div className="rounded-lg bg-white/5 px-2.5 py-1.5 text-[11px] text-[#FAF5EE]/70">
                    literature_review.txt
                  </div>
                )}
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5 font-display text-[10px] text-lime">
              <motion.span
                animate={shouldReduceMotion ? undefined : { opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-lime"
              />
              Chunks Indexed
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-gradient-to-br from-cobalt/30 to-lavender/15 p-3.5 transition-transform duration-500 group-hover:translate-y-0.5 sm:col-span-3">
            <div className="rounded-lg border border-white/15 bg-[#07110F]/80 px-3 py-2 font-display text-[11px] text-[#FAF5EE]/95">
              &gt; Query: Summarize core methodology &amp; citations
            </div>
            <div className="my-3 space-y-2">
              <motion.div
                animate={shouldReduceMotion ? undefined : { opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="h-2.5 w-full rounded-full bg-white/30"
              />
              <div className="h-2.5 w-5/6 rounded-full bg-white/20" />
              <div className="h-2.5 w-4/6 rounded-full bg-lavender/55" />
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-2 font-display text-[10px] text-lavender">
              <span>Semantic Retrieval</span>
              <span className="text-lime">Grounded Context</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "placify") {
    return (
      <div className="surface-placify-deck relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy/12 p-5 text-navy">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
            PLACIFYAI // READINESS STUDIO
          </span>
          <span className="rounded-full bg-navy/8 px-2.5 py-0.5 font-display text-[10px] text-navy-muted">
            {labelText}
          </span>
        </div>

        <div className="my-4 grid flex-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-navy/12 bg-card-surface p-3.5 shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
            <div>
              <span className="font-display text-[10px] font-medium text-navy-muted">
                PROFILE DIAGNOSTICS
              </span>
              <p className="mt-1 font-display text-base font-bold text-navy">
                Skill Gap Overview
              </p>
            </div>
            <div className="mt-3 space-y-2.5">
              {[
                { label: "Core CS & Coding", pct: "80%", color: "bg-cobalt" },
                { label: "Data & ML Tools", pct: "72%", color: "bg-lavender" },
                { label: "System Design", pct: "58%", color: "bg-coral" },
              ].map((bar, i) => (
                <div key={bar.label}>
                  <div className="mb-1 flex justify-between text-[10px] font-medium text-navy-muted">
                    <span>{bar.label}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-navy/10">
                    <motion.div
                      initial={{ width: "20%" }}
                      whileInView={{ width: bar.pct }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.85,
                        delay: i * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`h-2 rounded-full ${bar.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/12 bg-deep-surface p-3.5 text-[#FAF5EE] shadow-sm transition-transform duration-500 group-hover:translate-y-1">
            <span className="font-display text-[10px] font-semibold text-lime">
              RECOMMENDED FOCUS
            </span>
            <div className="my-2 space-y-2">
              <div className="rounded-lg border border-white/15 bg-white/8 px-2.5 py-2 text-[11px]">
                ML Model Readiness Analysis
              </div>
              <div className="rounded-lg border border-white/15 bg-white/8 px-2.5 py-2 text-[11px]">
                Targeted Upskilling Path
              </div>
            </div>
            <span className="font-display text-[10px] text-lavender">
              Full-Stack ML Pipeline
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "delivery") {
    return (
      <div className="surface-domain-coral relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-coral/25 p-5 text-navy">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-coral">
            ETA PREDICTION // REGRESSION
          </span>
          <span className="rounded-full bg-coral/15 px-2.5 py-0.5 font-display text-[10px] text-navy">
            {labelText}
          </span>
        </div>

        <div className="my-4 grid flex-1 items-center gap-3 sm:grid-cols-2">
          <div className="flex h-full flex-col justify-between rounded-xl border border-navy/12 bg-card-surface p-3.5">
            <span className="font-display text-[10px] font-medium text-navy-muted">
              FEATURE CORRELATION
            </span>
            <svg viewBox="0 0 180 80" className="my-2 w-full" aria-hidden="true">
              <motion.path
                d="M10,68 Q55,58 88,42 T170,14"
                fill="none"
                stroke="#C44B28"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: "easeOut" }}
              />
              {[
                { cx: 30, cy: 60, c: "#6FA899" },
                { cx: 62, cy: 54, c: "#0E7C66" },
                { cx: 96, cy: 39, c: "#CBE3D7" },
                { cx: 132, cy: 28, c: "#0E7C66" },
                { cx: 158, cy: 18, c: "#C44B28" },
              ].map((pt, i) => (
                <circle key={i} cx={pt.cx} cy={pt.cy} r="3.5" fill={pt.c} />
              ))}
            </svg>
            <span className="font-display text-[10px] text-navy-muted">
              Distance × Traffic × Prep
            </span>
          </div>

          <div className="flex h-full flex-col justify-between rounded-xl border border-white/12 bg-deep-surface p-3.5 text-[#FAF5EE]">
            <span className="font-display text-[10px] font-semibold text-coral">
              ROUTE ESTIMATOR
            </span>
            <svg viewBox="0 0 150 64" className="my-2 w-full" aria-hidden="true">
              <motion.path
                d="M16,48 C48,12 102,52 134,16"
                fill="none"
                stroke="#EDB847"
                strokeWidth="2"
                strokeDasharray="4 4"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { strokeDashoffset: [0, -16] }
                }
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              />
              <circle cx="16" cy="48" r="5" fill="#C44B28" />
              <circle cx="134" cy="16" r="5" fill="#EDB847" />
            </svg>
            <span className="font-display text-[10px] text-[#FAF5EE]/75">
              EDA + Preprocessing + ML
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewVariant === "carbon") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#0D1A18] p-5 text-[#FAF5EE]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-lime">
            GEOSPATIAL // CARBON MONITORING
          </span>
          <span className="rounded-full bg-lime/15 px-2.5 py-0.5 font-display text-[10px] text-lime">
            {labelText}
          </span>
        </div>

        <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#112420] p-4">
          {mounted && !shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-120%", "220%"] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-lime/15 to-transparent"
            />
          )}

          <svg viewBox="0 0 260 120" className="relative h-full w-full" aria-hidden="true">
            <path
              d="M10,25 Q70,8 130,25 T250,25 M10,60 Q70,43 130,60 T250,60 M10,95 Q70,78 130,95 T250,95"
              fill="none"
              stroke="#EDB847"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <path
              d="M20,90 C60,40 110,95 155,48 C190,14 225,52 248,30"
              fill="none"
              stroke="#EDB847"
              strokeWidth="1.8"
            />
            <path
              d="M15,105 C75,65 120,108 175,68 C210,45 235,72 252,58"
              fill="none"
              stroke="#0E7C66"
              strokeWidth="1.6"
              strokeOpacity="0.95"
            />
            <rect
              x="92"
              y="32"
              width="76"
              height="52"
              rx="4"
              fill="#EDB847"
              fillOpacity="0.12"
              stroke="#EDB847"
              strokeDasharray="3 3"
            />
          </svg>
          <span className="absolute bottom-2.5 left-3 font-display text-[10px] text-[#FAF5EE]/75">
            SATELLITE LAND OBSERVATION · ONGOING RESEARCH
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-navy/30 bg-card-surface bg-atelier-topography p-6 text-center text-navy">
      <span className="rounded-full border border-navy/15 bg-ivory-soft px-3 py-1 font-display text-[10px] uppercase tracking-wider text-navy-muted">
        Project Placeholder // 05
      </span>
      <p className="mt-4 font-display text-xl font-bold text-navy">
        Rakshak — Visuals &amp; Narrative Pending
      </p>
      <p className="mt-2 max-w-xs text-xs leading-relaxed text-navy-muted">
        Reserved case-study container. Update{" "}
        <code className="rounded bg-navy/8 px-1 py-0.5 font-display text-[10px]">
          src/data/projects.ts
        </code>{" "}
        with verified details and screenshots when available.
      </p>
    </div>
  );
}
