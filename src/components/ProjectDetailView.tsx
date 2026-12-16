"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Lightbulb,
  Target,
  Wrench,
} from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import type { ProjectItem } from "@/data/projects";
import { siteConfig } from "@/data/portfolio";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { MagneticButton } from "./MagneticButton";

export function ProjectDetailView({
  project,
  nextProject,
}: {
  project: ProjectItem;
  nextProject: ProjectItem;
}) {
  return (
    <main className="min-h-screen bg-transparent bg-atelier-topography pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Back Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 rounded-full border border-navy/15 bg-ivory/85 px-4 py-2 text-xs font-medium text-navy transition-colors hover:border-cobalt hover:text-cobalt"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-cobalt px-3 py-1 font-display text-xs font-semibold text-[#FAF5EE]">
              Project {project.index}
            </span>
            <span className="rounded-full border border-navy/15 bg-card-surface px-3 py-1 font-display text-xs text-navy-muted">
              {project.status}
            </span>
          </div>
        </motion.div>

        {/* Title & Summary */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
            {project.categoryLabel}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-navy sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-navy-muted sm:text-xl">
            {project.shortDescription}
          </p>

          {/* Configurable GitHub & Live Demo Links */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={project.githubUrl || siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="GitHub"
              className="inline-flex items-center gap-2.5 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-cobalt"
            >
              <GithubIcon className="h-4 w-4" />
              <span>
                {project.githubUrl ? "View on GitHub" : "GitHub Profile"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            {project.liveDemoUrl && (
              <MagneticButton
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                cursorLabel="Demo"
                className="inline-flex items-center gap-2.5 rounded-full bg-cobalt px-6 py-3.5 text-sm font-semibold text-[#FAF5EE] transition-colors hover:bg-navy hover:text-ivory"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            )}
          </div>
        </motion.div>

        {/* Hero Visual Preview */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="mt-12 h-[300px] overflow-hidden rounded-[2.2rem] border border-navy/12 bg-ivory-soft p-3 shadow-[0_24px_60px_-24px_rgba(20,34,32,0.28)] sm:h-[420px] sm:p-4"
        >
          <ProjectVisualPreview project={project} />
        </motion.div>

        {/* Case Study Sections */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Main Narrative */}
          <div className="space-y-8 lg:col-span-8">
            <section className="rounded-[2rem] border border-navy/12 bg-ivory p-7 sm:p-9">
              <div className="mb-3 inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-cobalt">
                <Lightbulb className="h-4 w-4" />
                <span>Overview</span>
              </div>
              <p className="text-base leading-relaxed text-navy sm:text-lg">
                {project.overview}
              </p>
            </section>

            <section className="rounded-[2rem] border border-navy/12 bg-ivory p-7 sm:p-9">
              <div className="mb-3 inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-coral">
                <Target className="h-4 w-4" />
                <span>Problem Statement</span>
              </div>
              <p className="text-base leading-relaxed text-navy-muted sm:text-lg">
                {project.problemStatement}
              </p>
            </section>

            <section className="rounded-[2rem] border border-navy/12 bg-ivory p-7 sm:p-9">
              <div className="mb-4 inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-cobalt">
                <Wrench className="h-4 w-4" />
                <span>Approach</span>
              </div>
              <ul className="space-y-3.5">
                {project.approach.map((step, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lavender/60 font-display text-[11px] font-bold text-navy">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-navy sm:text-base">
                      {step}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[2rem] border border-navy/12 bg-ivory p-7 sm:p-9">
              <div className="mb-4 inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-cobalt">
                <Code2 className="h-4 w-4" />
                <span>Implementation</span>
              </div>
              <ul className="space-y-3">
                {project.implementation.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed text-navy-muted sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sticky Sidebar: Stack & Actual Outcomes */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[2rem] border border-white/12 bg-deep-surface p-7 text-[#FAF5EE]">
              <h2 className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-lime">
                Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 font-display text-xs text-[#FAF5EE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-navy/12 bg-ivory-soft p-7">
              <h2 className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
                <CheckCircle2 className="h-4 w-4" />
                <span>Actual Outcomes</span>
              </h2>
              <ul className="mt-4 space-y-3">
                {project.outcomes.map((outcome, i) => (
                  <li
                    key={i}
                    className="text-sm leading-relaxed text-navy-muted"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Next Project Card */}
        <div className="mt-16 border-t border-navy/12 pt-10">
          <Link
            href={`/projects/${nextProject.slug}`}
            data-cursor="Next"
            className="group flex flex-col justify-between gap-4 rounded-[2rem] border border-navy/12 bg-ivory-soft/80 p-7 transition-all duration-300 hover:border-cobalt/40 hover:bg-card-surface sm:flex-row sm:items-center sm:p-9"
          >
            <div>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
                Next Project →
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-navy transition-colors group-hover:text-cobalt-ink sm:text-3xl">
                {nextProject.title}
              </h3>
              <p className="mt-1 text-sm text-navy-muted">
                {nextProject.categoryLabel}
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-ivory transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-cobalt group-hover:text-[#FAF5EE]">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
