"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";

const scallopDots = [
  // Vertical stem of R
  { cx: 14, cy: 14, r: 9 },
  { cx: 14, cy: 30, r: 9 },
  { cx: 14, cy: 46, r: 9 },
  { cx: 14, cy: 62, r: 9 },
  { cx: 14, cy: 78, r: 9 },
  { cx: 14, cy: 90, r: 8.5 },
  // Top loop of R
  { cx: 30, cy: 13, r: 8.5 },
  { cx: 45, cy: 14, r: 8.5 },
  { cx: 58, cy: 21, r: 9 },
  { cx: 61, cy: 34, r: 9 },
  { cx: 53, cy: 46, r: 8.5 },
  { cx: 38, cy: 49, r: 8.5 },
  { cx: 26, cy: 49, r: 8 },
  // Diagonal leg of R
  { cx: 36, cy: 59, r: 8.5 },
  { cx: 46, cy: 71, r: 9 },
  { cx: 55, cy: 82, r: 9 },
  { cx: 62, cy: 91, r: 8.5 },
];

export function MakerManifestoBand() {
  const bandRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hoveredGlyph, setHoveredGlyph] = useState<string | null>(null);

  const pillX = useMotionValue(0);
  const pillY = useMotionValue(0);
  const springPillX = useSpring(pillX, { stiffness: 180, damping: 20 });
  const springPillY = useSpring(pillY, { stiffness: 180, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !bandRef.current) return;
    const rect = bandRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pillX.set(nx * 36);
    pillY.set(ny * 22);
  };

  const handleMouseLeave = () => {
    pillX.set(0);
    pillY.set(0);
  };

  return (
    <section
      ref={bandRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Maker Manifesto"
      className="relative overflow-hidden border-t border-navy/15 bg-lime py-16 text-[#142220] sm:py-24"
    >
      {/* Subtle Topographic Edge Hairline Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(20, 34, 32, 0.25) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-10">
        {/* TOP LINE: I D E A */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex select-none items-center justify-center gap-1 sm:gap-2"
        >
          <span className="font-display text-[clamp(3.6rem,11vw,8.5rem)] font-bold leading-[0.86] tracking-[-0.04em]">
            I
          </span>

          {/* Custom Sculpted Organic 'D' with Eye-Loop */}
          <motion.svg
            viewBox="0 0 88 100"
            onMouseEnter={() => setHoveredGlyph("D")}
            onMouseLeave={() => setHoveredGlyph(null)}
            animate={
              shouldReduceMotion
                ? undefined
                : hoveredGlyph === "D"
                  ? { rotate: -6, scale: 1.07 }
                  : { rotate: [0, 1.5, 0] }
            }
            transition={{ duration: hoveredGlyph === "D" ? 0.25 : 4, repeat: hoveredGlyph === "D" ? 0 : Infinity }}
            className="h-[0.84em] w-[0.76em] cursor-pointer text-[#142220] text-[clamp(3.6rem,11vw,8.5rem)]"
            aria-label="D"
          >
            <path
              d="M12 8 C12 4, 24 4, 34 6 C68 10, 82 30, 80 54 C78 79, 58 94, 28 94 C16 94, 12 91, 12 84 Z"
              fill="currentColor"
            />
            <ellipse cx="45" cy="34" rx="18" ry="10" fill="#EDB847" />
            <circle cx="48" cy="34" r="5.5" fill="#142220" />
          </motion.svg>

          <span className="font-display text-[clamp(3.6rem,11vw,8.5rem)] font-bold leading-[0.86] tracking-[-0.04em]">
            E
          </span>

          {/* Custom Continuous Fluid Ribbon 'A' */}
          <motion.svg
            viewBox="0 0 92 102"
            onMouseEnter={() => setHoveredGlyph("A")}
            onMouseLeave={() => setHoveredGlyph(null)}
            whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.06 }}
            className="h-[0.9em] w-[0.84em] cursor-pointer text-[#142220] text-[clamp(3.6rem,11vw,8.5rem)]"
            aria-label="A"
          >
            <path
              d="M16 94 C14 70, 26 30, 42 12 C50 3, 62 12, 68 38 C74 62, 84 82, 76 92 C68 100, 52 88, 48 70 C46 60, 46 50, 46 42 M46 54 L32 68 M46 54 L60 66"
              fill="none"
              stroke="currentColor"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* Floating Cursor-Responsive Sticker Pill */}
          <motion.a
            href="#projects"
            style={{
              x: shouldReduceMotion ? 0 : springPillX,
              y: shouldReduceMotion ? 0 : springPillY,
            }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
            data-cursor="Explore"
            className="ml-2 hidden items-center gap-1.5 rounded-full border border-[#142220] bg-[#FAF5EE] px-4 py-1.5 font-intro-space text-[10px] font-semibold uppercase tracking-[0.14em] text-[#142220] shadow-[0_10px_22px_rgba(20,34,32,0.14)] transition-colors hover:bg-[#142220] hover:text-[#FAF5EE] sm:inline-flex"
          >
            <span>Our Latest Builds</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </motion.a>
        </motion.div>

        {/* BOTTOM LINE: M A K E R */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-1 flex select-none items-center justify-center gap-1 sm:gap-2"
        >
          <span className="font-display text-[clamp(3.6rem,11vw,8.5rem)] font-bold leading-[0.86] tracking-[-0.04em]">
            M
          </span>

          {/* Custom Organic Contour Loop 'A' #2 */}
          <motion.svg
            viewBox="0 0 88 100"
            onMouseEnter={() => setHoveredGlyph("A2")}
            onMouseLeave={() => setHoveredGlyph(null)}
            whileHover={shouldReduceMotion ? undefined : { rotate: 5, scale: 1.06 }}
            className="h-[0.88em] w-[0.78em] cursor-pointer text-[#142220] text-[clamp(3.6rem,11vw,8.5rem)]"
            aria-label="A"
          >
            <path
              d="M14 92 C14 58, 30 12, 46 10 C60 8, 72 44, 74 78 C75 94, 58 96, 48 82 C42 74, 44 58, 44 48 M33 65 C40 58, 48 58, 55 65"
              fill="none"
              stroke="currentColor"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
          </motion.svg>

          <span className="font-display text-[clamp(3.6rem,11vw,8.5rem)] font-bold leading-[0.86] tracking-[-0.04em]">
            KE
          </span>

          {/* Custom Scalloped Bead Cluster 'R' */}
          <motion.svg
            viewBox="0 0 76 102"
            onMouseEnter={() => setHoveredGlyph("R")}
            onMouseLeave={() => setHoveredGlyph(null)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.07, rotate: -4 }}
            className="h-[0.86em] w-[0.68em] cursor-pointer text-[#142220] text-[clamp(3.6rem,11vw,8.5rem)]"
            aria-label="R"
          >
            {scallopDots.map((dot, i) => (
              <circle
                key={i}
                cx={dot.cx}
                cy={dot.cy}
                r={dot.r}
                fill="currentColor"
              />
            ))}
          </motion.svg>
        </motion.div>

        {/* Mobile Sticker CTA */}
        <a
          href="#projects"
          className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#142220] bg-[#FAF5EE] px-4 py-1.5 font-intro-space text-[10px] font-semibold uppercase tracking-[0.14em] text-[#142220] shadow-sm sm:hidden"
        >
          <span>Our Latest Builds</span>
          <ArrowDownRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
