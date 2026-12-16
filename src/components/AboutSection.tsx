"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { GraduationCap, Compass, User, Sparkles, Rotate3d } from "lucide-react";
import { aboutContent, siteConfig } from "@/data/portfolio";
import { ensureGsapRegistered } from "@/lib/motion";
import { ResumeButton } from "./ResumeButton";
import { SplitWords } from "./motion/SplitText";

const emptySubscribe = () => () => {};

export function AboutSection() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [spinCount, setSpinCount] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current || !watermarkRef.current) {
      return;
    }
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        watermarkRef.current,
        { xPercent: -12 },
        {
          xPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxVisual = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [28, -28]
  );
  const parallaxBadge = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-18, 22]
  );

  // Interactive 3D Tilt & Specular Glare Motion Values
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);

  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 18 });

  // Strong, unmistakable 3D tilt angles
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);

  const glareGradient = useMotionTemplate`radial-gradient(320px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.42), rgba(237, 184, 71, 0.22) 38%, transparent 70%)`;

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normX);
    pointerY.set(normY);
    glareX.set(((e.clientX - rect.left) / rect.width) * 100);
    glareY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handlePortraitLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
    glareX.set(50);
    glareY.set(30);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-navy/10 bg-ivory/45 py-24 backdrop-blur-[1px] sm:py-32"
    >
      {/* GSAP Scroll-Scrubbed Kinetic Typography Watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-0 whitespace-nowrap font-display text-[7.5rem] font-extrabold leading-none tracking-tighter text-navy/[0.03] select-none sm:text-[11rem]"
      >
        CREATIVE TECHNOLOGIST
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex items-center justify-between gap-4"
        >
          <div className="inline-flex items-center gap-3">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
              01 // About Me
            </span>
            <span className="h-px w-12 bg-navy/20" />
          </div>
          <span className="hidden font-display text-xs text-navy-muted sm:inline">
            {siteConfig.role}
          </span>
        </motion.div>

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: True Multi-Layer 3D Portrait Stage */}
          <div className="relative lg:col-span-5">
            <motion.div
              style={{ y: parallaxVisual, perspective: 1100 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-md"
            >
              {/* Animated Ambient Glow Halo */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: [1, 1.09, 1],
                        opacity: [0.55, 0.9, 0.55],
                        rotate: [0, 8, 0],
                      }
                }
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -inset-7 -z-10 rounded-[3rem] bg-gradient-to-tr from-cobalt/45 via-lavender/40 to-coral/40 blur-2xl"
              />

              {/* Continuous gentle 3D idle sway wrapper + click 360 spin */}
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : isHovered
                      ? { rotateY: spinCount * 360, rotateX: 0, y: -4 }
                      : {
                          rotateY: [
                            spinCount * 360 - 7,
                            spinCount * 360 + 7,
                            spinCount * 360 - 7,
                          ],
                          rotateX: [4, -4, 4],
                          y: [-6, 6, -6],
                        }
                }
                transition={
                  isHovered
                    ? { type: "spring", stiffness: 120, damping: 16 }
                    : { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
                }
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Pointer-Reactive 3D Stage (NO overflow-hidden here so translateZ pops out!) */}
                <motion.div
                  ref={portraitRef}
                  onMouseMove={handlePortraitMove}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={handlePortraitLeave}
                  onClick={() => setSpinCount((c) => c + 1)}
                  style={{
                    rotateX: shouldReduceMotion ? 0 : rotateX,
                    rotateY: shouldReduceMotion ? 0 : rotateY,
                    transformStyle: "preserve-3d",
                  }}
                  data-cursor="3D Spin"
                  className="group relative cursor-pointer select-none rounded-[2.2rem] border border-white/20 bg-deep-surface p-5 text-[#FAF5EE] shadow-[0_36px_90px_-18px_rgba(0,0,0,0.65)] sm:p-6"
                >
                  {/* Deep Backplane Layer (-35px Z) */}
                  <div
                    aria-hidden="true"
                    style={{ transform: "translateZ(-36px)" }}
                    className="pointer-events-none absolute -top-4 -left-4 h-full w-full rounded-[2.2rem] border border-lavender/40 bg-gradient-to-br from-lavender/40 to-cobalt/35 shadow-xl"
                  />

                  {/* Deep Backplane Coral Accent (-22px Z) */}
                  <div
                    aria-hidden="true"
                    style={{ transform: "translateZ(-22px)" }}
                    className="pointer-events-none absolute -right-4 -bottom-4 h-32 w-32 rounded-3xl bg-gradient-to-br from-coral to-lavender shadow-xl"
                  />

                  {/* Animated Holographic Conic Rim Glow */}
                  {mounted && !shouldReduceMotion && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="pointer-events-none absolute -inset-[1px] -z-10 rounded-[2.2rem] bg-[conic-gradient(from_0deg,#0E7C66,#CBE3D7,#C44B28,#EDB847,#0E7C66)] opacity-55 blur-[2px]"
                    />
                  )}

                  {/* Rotating Editorial Circular Seal floating forward (+68px Z) */}
                  <motion.svg
                    viewBox="0 0 100 100"
                    animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="pointer-events-none absolute -top-7 -right-7 z-30 h-24 w-24 text-lime drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)]"
                    aria-hidden="true"
                    style={{ transform: "translateZ(68px)" }}
                  >
                    <defs>
                      <path
                        id="about-seal-path"
                        d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text className="fill-current font-display text-[8.5px] font-semibold uppercase tracking-[0.06em]">
                      <textPath href="#about-seal-path">
                        CREATIVE TECHNOLOGIST ✦ 2026 ✦
                      </textPath>
                    </text>
                  </motion.svg>

                  {/* Frame Top Bar (+18px Z) */}
                  <div
                    style={{ transform: "translateZ(18px)" }}
                    className="relative z-10 flex items-center justify-between border-b border-white/15 pb-3.5"
                  >
                    <span className="font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-lavender">
                      {siteConfig.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-0.5 font-display text-[10px] font-bold text-[#142220]">
                      <Rotate3d className="h-3 w-3" />
                      3D
                    </span>
                  </div>

                  {/* Elevated 3D Photo Layer (+42px Z!) */}
                  {aboutContent.portrait.src ? (
                    <div
                      style={{ transform: "translateZ(42px)" }}
                      className="relative mt-4 aspect-[4/5] overflow-hidden rounded-2xl border border-white/25 bg-[#0D1917] shadow-[0_28px_55px_-12px_rgba(0,0,0,0.75)]"
                    >
                      {/* Animated Photo Layer */}
                      <motion.img
                        src={aboutContent.portrait.src}
                        alt={siteConfig.name}
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : isHovered
                              ? { scale: 1.09 }
                              : { scale: [1.02, 1.06, 1.02] }
                        }
                        transition={
                          isHovered
                            ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                            : {
                                duration: 5.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }
                        }
                        className="h-full w-full object-cover object-[50%_20%]"
                      />

                      {/* Atmospheric Color-Grade Vignette */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08110F]/85 via-transparent to-cobalt/15"
                      />

                      {/* Sweeping Animated Light Beam */}
                      {mounted && !shouldReduceMotion && (
                        <motion.div
                          aria-hidden="true"
                          animate={{ x: ["-130%", "230%"] }}
                          transition={{
                            duration: 3.8,
                            repeat: Infinity,
                            repeatDelay: 2.2,
                            ease: "easeInOut",
                          }}
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/22 to-transparent"
                        />
                      )}

                      {/* Pointer-Following Specular Glare */}
                      {mounted && !shouldReduceMotion && (
                        <motion.div
                          aria-hidden="true"
                          style={{ background: glareGradient }}
                          animate={{ opacity: isHovered ? 1 : 0.4 }}
                          transition={{ duration: 0.25 }}
                          className="pointer-events-none absolute inset-0 mix-blend-screen"
                        />
                      )}
                    </div>
                  ) : (
                    <div className="relative mt-4 flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/25 bg-gradient-to-br from-cobalt/25 via-[#0D1917] to-lavender/20 p-6 text-center">
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm">
                        <User className="h-9 w-9 text-lime" />
                      </div>
                      <p className="relative mt-5 font-display text-lg font-medium text-[#FAF5EE]">
                        {siteConfig.name}
                      </p>
                    </div>
                  )}

                  {/* Foreground Levitating Caption Pill (+75px Z!) */}
                  <div
                    style={{ transform: "translateZ(75px)" }}
                    className="pointer-events-none relative z-20 -mt-7 mx-3 flex items-center justify-between rounded-2xl border border-white/25 bg-[#091311]/90 px-4 py-3 shadow-[0_18px_36px_rgba(0,0,0,0.65)] backdrop-blur-md"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-lime" />
                      <span className="font-display text-xs font-semibold text-[#FAF5EE]">
                        Creative Technologist
                      </span>
                    </div>
                    <span className="rounded-full bg-cobalt/35 px-2.5 py-0.5 font-display text-[10px] font-medium text-lavender">
                      Click to Spin
                    </span>
                  </div>

                  {/* Frame Footer (+20px Z) */}
                  <div
                    style={{ transform: "translateZ(20px)" }}
                    className="relative z-10 mt-4 flex items-center justify-between font-display text-[11px] text-[#FAF5EE]/75"
                  >
                    <span>{siteConfig.location}</span>
                    <span>AI · DATA · CODE · DESIGN</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Overlapping Floating Editorial Card */}
              <motion.div
                style={{ y: parallaxBadge }}
                className="relative z-30 -mt-5 ml-auto mr-3 max-w-[260px] rounded-2xl border border-navy/15 bg-card-surface/95 p-4 shadow-2xl backdrop-blur-md sm:-right-8 sm:mr-0"
              >
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-cobalt-ink">
                  Approach
                </p>
                <p className="mt-1 font-display text-sm font-semibold leading-snug text-navy">
                  Analytical depth paired with human-centered visual craft.
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT: Editorial Narrative, Education & Interests */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl">
              <SplitWords text="A little about the" />{" "}
              <span className="font-serif font-normal italic text-cobalt-ink">
                mind behind the pixels.
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 text-base leading-relaxed text-navy sm:text-lg"
            >
              {aboutContent.description}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="mt-4 text-base leading-relaxed text-navy-muted"
            >
              {aboutContent.extendedIntro}
            </motion.p>

            {/* Education + Current Learning Grid */}
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="rounded-3xl border border-navy/12 bg-ivory-soft/80 p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cobalt text-[#FAF5EE]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-lime px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-[#142220]">
                    Academic
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-navy">
                  Education
                </h3>
                <div className="mt-3 space-y-3.5">
                  {aboutContent.educationHistory.map((edu, index) => (
                    <div
                      key={edu.degree}
                      className={
                        index !== 0 ? "border-t border-navy/10 pt-3" : ""
                      }
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-navy">
                          {edu.degree}
                        </p>
                        <span className="shrink-0 font-display text-[10px] font-medium text-cobalt-ink">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-navy-muted">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 font-display text-[11px] font-medium text-navy/85">
                        {edu.score}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="rounded-3xl border border-navy/12 bg-ivory-soft/80 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-coral text-[#FAF5EE]">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-navy">
                  Current Learning Interests
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {aboutContent.learningInterests.map((interest) => (
                    <li
                      key={interest}
                      className="flex items-start gap-2 text-xs leading-relaxed text-navy-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt-ink" />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <ResumeButton variant="dark" />
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-ivory-soft/70 px-5 py-3.5 text-sm font-medium text-navy transition-colors hover:border-cobalt hover:text-cobalt-ink"
              >
                See Selected Projects
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
