"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Briefcase, Sparkles } from "lucide-react";
import { experienceEntries, type ExperienceEntry } from "@/data/portfolio";
import { SplitWords } from "./motion/SplitText";

const accentDotMap: Record<ExperienceEntry["accent"], string> = {
  lime: "bg-lime border-[#142220] text-[#142220]",
  coral: "bg-coral border-[#142220] text-[#FAF5EE]",
  cobalt: "bg-cobalt border-[#142220] text-[#FAF5EE]",
  lavender: "bg-lavender border-[#142220] text-[#142220]",
};

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative border-t border-navy/10 bg-ivory-soft/45 py-24 backdrop-blur-[1px] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
                04 // Experience &amp; Learning Journey
              </span>
              <span className="h-px w-12 bg-navy/20" />
            </motion.div>

            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-navy sm:text-5xl">
              <SplitWords text="Milestones across" />{" "}
              <span className="font-serif font-normal italic text-cobalt-ink">
                research, data &amp; AI.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-navy-muted sm:text-base">
            Internships and specialized technical programs shaping my foundation
            in applied machine learning, analytics, and Generative AI.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div ref={containerRef} className="relative mx-auto max-w-4xl pl-9 sm:pl-12">
          {/* Background Static Rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-0.5 bg-navy/12 sm:left-4"
          />

          {/* Scroll-Animated Progress Rail */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: shouldReduceMotion ? 1 : lineScaleY,
              transformOrigin: "top",
            }}
            className="absolute top-2 bottom-2 left-3 w-0.5 bg-gradient-to-b from-cobalt via-coral to-lime sm:left-4"
          />

          <div className="space-y-8">
            {experienceEntries.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Node Marker aligned to rail center */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 shadow-sm sm:-left-[43px] sm:h-6 sm:w-6 ${
                    accentDotMap[entry.accent]
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                </span>

                <div className="group rounded-[2rem] border border-navy/12 bg-card-surface p-6 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-cobalt/40 hover:shadow-[0_22px_50px_-24px_rgba(0,0,0,0.45)] sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-navy/12 bg-ivory-soft px-3 py-1 font-display text-[11px] font-medium text-navy">
                      {entry.type === "Internship" ? (
                        <Briefcase className="h-3 w-3 text-cobalt-ink" />
                      ) : (
                        <Sparkles className="h-3 w-3 text-coral" />
                      )}
                      <span>{entry.type}</span>
                    </div>

                    <span className="rounded-full border border-navy/12 bg-ivory-soft/75 px-3 py-1 font-display text-[11px] text-navy-muted">
                      {entry.period}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <h3 className="font-display text-xl font-bold tracking-tight text-navy sm:text-2xl">
                      {entry.organization}
                    </h3>
                    <span className="font-display text-xs font-medium text-cobalt-ink">
                      {entry.focusArea}
                    </span>
                  </div>

                  <p className="mt-1 font-display text-base font-medium text-navy/85">
                    {entry.role}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-navy-muted sm:text-base">
                    {entry.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-navy/10 pt-4">
                    {entry.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-navy/12 bg-ivory-soft/80 px-3 py-1 font-display text-[11px] text-navy"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
