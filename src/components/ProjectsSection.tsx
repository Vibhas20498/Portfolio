"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  ArrowUpRight,
  Columns2,
  ExternalLink,
  Layers,
  LayoutGrid,
} from "lucide-react";
import {
  projectsData,
  projectFilterCategories,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/data/projects";
import { ensureGsapRegistered } from "@/lib/motion";
import { ProjectVisualPreview } from "./ProjectVisualPreview";
import { SplitWords } from "./motion/SplitText";

const badgeStyleMap: Record<ProjectItem["accentTheme"], string> = {
  cobalt: "bg-cobalt text-[#FAF5EE]",
  lavender: "bg-lavender text-[#142220]",
  coral: "bg-coral text-[#FAF5EE]",
  lime: "bg-lime text-[#142220]",
  navy: "bg-navy text-ivory",
};

const cardSurfaceMap: Record<ProjectItem["slug"], string> = {
  knowlith:
    "bg-deep-surface text-[#FAF5EE] border-white/12 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.45)]",
  placifyai: "surface-placify-deck text-navy border-lavender/55",
  "food-delivery-time-prediction":
    "surface-domain-coral text-navy border-coral/25",
  "carbon-credit-monitoring":
    "bg-deep-surface text-[#FAF5EE] border-white/12 shadow-[0_28px_65px_-24px_rgba(0,0,0,0.4)]",
  rakshak: "bg-ivory-soft/90 text-navy border-navy/12",
};

function ProjectCardContent({
  project,
  isDarkSurface,
  isFullSplit = false,
  isReverseSplit = false,
  isRakshakBand = false,
}: {
  project: ProjectItem;
  isDarkSurface: boolean;
  isFullSplit?: boolean;
  isReverseSplit?: boolean;
  isRakshakBand?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-6 top-4 font-display text-7xl font-bold leading-none tracking-tighter select-none sm:text-8xl ${
          isDarkSurface ? "text-white/[0.04]" : "text-navy/[0.05]"
        }`}
      >
        {project.index}
      </span>

      <motion.div
        initial={
          shouldReduceMotion
            ? undefined
            : { clipPath: "inset(6% 0% 6% 0% round 1rem)" }
        }
        whileInView={
          shouldReduceMotion
            ? undefined
            : { clipPath: "inset(0% 0% 0% 0% round 1rem)" }
        }
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`overflow-hidden rounded-2xl transition-transform duration-500 group-hover:scale-[1.015] ${
          isFullSplit
            ? `h-[260px] sm:h-[320px] lg:col-span-7 lg:h-[360px] ${
                isReverseSplit ? "lg:order-2" : ""
              }`
            : isRakshakBand
              ? "h-[200px] lg:col-span-5"
              : "h-[240px] sm:h-[260px]"
        }`}
      >
        <Link
          href={`/projects/${project.slug}`}
          data-cursor="VIEW PROJECT"
          className="block h-full w-full"
        >
          <ProjectVisualPreview project={project} compact={!isFullSplit} />
        </Link>
      </motion.div>

      <div
        className={`relative flex flex-col justify-between ${
          isFullSplit
            ? `mt-6 lg:col-span-5 lg:mt-0 ${
                isReverseSplit ? "lg:order-1" : ""
              }`
            : isRakshakBand
              ? "mt-6 lg:col-span-7 lg:mt-0"
              : "mt-6 flex-1"
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-display text-[11px] font-semibold ${
                badgeStyleMap[project.accentTheme]
              }`}
            >
              <span>{project.index}</span>
              <span>·</span>
              <span>{project.categoryLabel}</span>
            </span>

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LIVE SITE"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-display text-[11px] font-semibold transition-colors ${
                  isDarkSurface
                    ? "border-lime/40 bg-lime/15 text-lime hover:bg-lime hover:text-[#142220]"
                    : "border-cobalt/30 bg-cobalt/10 text-cobalt-ink hover:bg-cobalt hover:text-[#FAF5EE]"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                <span>Live</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              project.status !== "Completed" && (
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-display text-[10px] uppercase tracking-wider ${
                    isDarkSurface
                      ? "border-white/20 bg-white/10 text-lime"
                      : "border-navy/15 bg-card-surface text-navy-muted"
                  }`}
                >
                  {project.status}
                </span>
              )
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            data-cursor="VIEW PROJECT"
            className="block focus:outline-none"
          >
            <h3
              className={`mt-5 font-display text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                isDarkSurface
                  ? "text-[#FAF5EE] group-hover:text-lime"
                  : "text-navy group-hover:text-cobalt-ink"
              }`}
            >
              {project.title}
            </h3>
          </Link>

          <p
            className={`mt-3 text-sm leading-relaxed sm:text-base ${
              isDarkSurface ? "text-[#FAF5EE]/75" : "text-navy-muted"
            }`}
          >
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-7">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className={`rounded-full border px-3 py-1 font-display text-[11px] transition-transform duration-200 hover:-translate-y-0.5 ${
                  isDarkSurface
                    ? "border-white/15 bg-white/8 text-[#FAF5EE]/85"
                    : "border-navy/12 bg-card-surface text-navy/85"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div
            className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
              isDarkSurface ? "border-white/12" : "border-navy/10"
            }`}
          >
            <Link
              href={`/projects/${project.slug}`}
              data-cursor="VIEW PROJECT"
              className={`inline-flex items-center gap-2 font-display text-xs font-medium uppercase tracking-wider ${
                isDarkSurface
                  ? "text-[#FAF5EE] hover:text-lime"
                  : "text-navy hover:text-cobalt-ink"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Explore Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="LIVE SITE"
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-xs font-semibold transition-colors ${
                  isDarkSurface
                    ? "bg-lime text-[#142220] hover:bg-[#FAF5EE]"
                    : "bg-cobalt text-[#FAF5EE] hover:bg-navy hover:text-ivory"
                }`}
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`View ${project.title} case study`}
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:rotate-12 ${
                  isDarkSurface
                    ? "border-white/20 bg-white/10 text-[#FAF5EE] group-hover:border-lime group-hover:bg-lime group-hover:text-[#142220]"
                    : "border-navy/15 bg-card-surface text-navy group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-[#FAF5EE]"
                }`}
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const emptySubscribe = () => () => {};

export function ProjectsSection() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("All Projects");
  const [viewMode, setViewMode] = useState<"grid" | "gallery">("gallery");
  const [galleryProgress, setGalleryProgress] = useState(0);

  const pinSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const showHorizontalGallery =
    viewMode === "gallery" &&
    activeFilter === "All Projects" &&
    !(mounted && shouldReduceMotion);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReduced ||
      viewMode !== "gallery" ||
      activeFilter !== "All Projects" ||
      !pinSectionRef.current ||
      !trackRef.current
    ) {
      return;
    }

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const container = pinSectionRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const getDistance = () =>
        Math.max(0, track.scrollWidth - container.clientWidth + 40);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top 110px",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            setGalleryProgress(Math.round(self.progress * 100));
          },
        },
      });
    });

    const timeoutId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(timeoutId);
      mm.revert();
    };
  }, [viewMode, activeFilter]);

  const filteredProjects =
    activeFilter === "All Projects"
      ? projectsData
      : projectsData.filter((project) =>
          project.filterCategories.includes(activeFilter)
        );

  return (
    <section
      id="projects"
      className="relative border-t border-navy/10 bg-ivory/45 py-24 backdrop-blur-[1px] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
                03 // Featured Projects
              </span>
              <span className="h-px w-12 bg-navy/20" />
            </motion.div>

            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-navy sm:text-5xl">
              <SplitWords text="Selected works" />{" "}
              <span className="font-serif font-normal italic text-cobalt-ink">
                &amp; intelligent systems.
              </span>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="max-w-md text-sm leading-relaxed text-navy-muted sm:text-base"
          >
            Art-directed case studies bridging machine learning, data
            storytelling, and product craft. Scroll through the pinned gallery
            or switch to filterable grid view.
          </motion.p>
        </div>

        {/* Category Filters + Gallery/Grid Mode Switcher */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2 rounded-3xl border border-navy/12 bg-ivory-soft/80 p-2 sm:inline-flex"
          >
            {projectFilterCategories.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                    active ? "text-ivory" : "text-navy/75 hover:text-navy"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-navy"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Desktop View Mode Toggle */}
          <div className="hidden items-center gap-1.5 rounded-full border border-navy/12 bg-ivory-soft/80 p-1.5 lg:inline-flex">
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All Projects");
                setViewMode("gallery");
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-xs font-medium transition-colors ${
                showHorizontalGallery
                  ? "bg-navy text-ivory"
                  : "text-navy-muted hover:text-navy"
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span>Pinned Gallery</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-xs font-medium transition-colors ${
                !showHorizontalGallery
                  ? "bg-navy text-ivory"
                  : "text-navy-muted hover:text-navy"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Editorial Grid</span>
            </button>
          </div>
        </div>

        {/* Desktop GSAP Pinned Horizontal Showcase (isolated wrapper so React never fights GSAP pin-spacer) */}
        <div
          className={
            showHorizontalGallery ? "mt-12 hidden lg:block" : "hidden"
          }
        >
          <div ref={pinSectionRef} className="overflow-hidden">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-xs font-semibold uppercase tracking-wider text-cobalt">
                Scroll to glide through projects
              </span>
              <div className="flex items-center gap-3">
                <div className="h-1.5 w-32 overflow-hidden rounded-full bg-navy/10">
                  <div
                    className="h-full rounded-full bg-cobalt transition-all duration-150"
                    style={{ width: `${Math.max(8, galleryProgress)}%` }}
                  />
                </div>
                <span className="font-display text-xs font-semibold text-navy-muted">
                  {galleryProgress}%
                </span>
              </div>
            </div>

            <div
              ref={trackRef}
              className="flex w-max items-stretch gap-7 pr-12"
            >
              {projectsData.map((project) => {
                const isDarkSurface =
                  project.slug === "knowlith" ||
                  project.slug === "carbon-credit-monitoring";
                const surfaceClass =
                  cardSurfaceMap[project.slug] ??
                  "bg-ivory-soft/70 text-navy border-navy/12";

                return (
                  <article
                    key={project.slug}
                    className="w-[540px] shrink-0 xl:w-[600px]"
                  >
                    <div
                      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[2.2rem] border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_32px_70px_-24px_rgba(0,0,0,0.35)] ${surfaceClass}`}
                    >
                      <ProjectCardContent
                        project={project}
                        isDarkSurface={isDarkSurface}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Responsive Editorial Grid (Always shown on Mobile/Tablet, or on Desktop when Grid mode / Category Filter active) */}
        <motion.div
          layout
          className={`mt-12 grid gap-8 md:grid-cols-12 ${
            showHorizontalGallery ? "lg:hidden" : ""
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isDarkSurface =
                project.slug === "knowlith" ||
                project.slug === "carbon-credit-monitoring";

              const isFullSplit =
                idx === 0 || project.slug === "carbon-credit-monitoring";
              const isReverseSplit = project.slug === "carbon-credit-monitoring";
              const isRakshakBand = project.slug === "rakshak";

              const colSpanClass =
                isFullSplit || isRakshakBand
                  ? "md:col-span-12"
                  : idx % 2 === 1
                    ? "md:col-span-7"
                    : "md:col-span-5";

              const surfaceClass =
                cardSurfaceMap[project.slug] ??
                "bg-ivory-soft/70 text-navy border-navy/12";

              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={colSpanClass}
                >
                  <div
                    className={`group relative flex h-full flex-col overflow-hidden rounded-[2.2rem] border p-5 transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_32px_70px_-24px_rgba(0,0,0,0.42)] sm:p-8 ${surfaceClass} ${
                      isFullSplit
                        ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10"
                        : isRakshakBand
                          ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
                          : "justify-between"
                    }`}
                  >
                    <ProjectCardContent
                      project={project}
                      isDarkSurface={isDarkSurface}
                      isFullSplit={isFullSplit}
                      isReverseSplit={isReverseSplit}
                      isRakshakBand={isRakshakBand}
                    />
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
