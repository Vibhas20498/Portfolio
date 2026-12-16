"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Link from "next/link";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  target?: string;
  rel?: string;
  download?: boolean | string;
  cursorLabel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

const magneticSparks = [
  { cx: 92, cy: 20, r: 1.8, delay: 0 },
  { cx: 122, cy: 36, r: 1.4, delay: 0.12 },
  { cx: 138, cy: 64, r: 2, delay: 0.24 },
  { cx: 124, cy: 96, r: 1.5, delay: 0.16 },
  { cx: 94, cy: 112, r: 1.7, delay: 0.08 },
  { cx: 36, cy: 30, r: 1.3, delay: 0.2 },
  { cx: 24, cy: 68, r: 1.6, delay: 0.1 },
  { cx: 44, cy: 104, r: 1.4, delay: 0.28 },
];

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  strength = 0.28,
  target,
  rel,
  download,
  cursorLabel,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glowPctX = useMotionValue(50);
  const glowPctY = useMotionValue(30);
  const fieldOffsetX = useMotionValue(28);
  const fieldOffsetY = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });
  const fieldSpringX = useSpring(fieldOffsetX, {
    stiffness: 200,
    damping: 24,
    mass: 0.5,
  });
  const fieldSpringY = useSpring(fieldOffsetY, {
    stiffness: 200,
    damping: 24,
    mass: 0.5,
  });

  const specularSheen = useMotionTemplate`radial-gradient(110px circle at ${glowPctX}% ${glowPctY}%, rgba(255, 255, 255, 0.34), transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const offsetX = relX - rect.width / 2;
    const offsetY = relY - rect.height / 2;

    x.set(offsetX * strength);
    y.set(offsetY * strength);

    glowPctX.set(Math.max(0, Math.min(100, (relX / rect.width) * 100)));
    glowPctY.set(Math.max(0, Math.min(100, (relY / rect.height) * 100)));

    fieldOffsetX.set(offsetX * 0.72);
    fieldOffsetY.set(offsetY * 0.65);
  };

  const handleMouseEnter = () => {
    if (!disabled) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
    glowPctX.set(50);
    glowPctY.set(30);
    fieldOffsetX.set(28);
    fieldOffsetY.set(0);
  };

  const pillowStyle: React.CSSProperties = {
    boxShadow:
      isHovered && !shouldReduceMotion
        ? "inset 0 2px 4px rgba(255, 255, 255, 0.48), inset 0 -5px 10px rgba(0, 0, 0, 0.32), 0 18px 34px -8px rgba(14, 124, 102, 0.42), 0 0 22px rgba(237, 184, 71, 0.28)"
        : "inset 0 2px 3px rgba(255, 255, 255, 0.36), inset 0 -4px 9px rgba(0, 0, 0, 0.24), 0 10px 22px -10px rgba(20, 34, 32, 0.28)",
  };

  const cushionHighlight = (
    <>
      {/* 3D Inflated Upper Rim Crescent Glint */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2.5 top-0.5 z-0 h-[44%] rounded-full bg-gradient-to-b from-white/28 to-transparent"
      />
      {/* Pointer-Tracking Radial Specular Glint */}
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden="true"
          style={{ background: specularSheen }}
          animate={{ opacity: isHovered ? 1 : 0.25 }}
          transition={{ duration: 0.22 }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}
    </>
  );

  const combinedClassName = `relative overflow-hidden ring-1 ring-white/25 ${className}`;

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={shouldReduceMotion || disabled ? undefined : { scale: 0.96 }}
      className="relative inline-block overflow-visible"
      data-cursor={cursorLabel}
    >
      {/* Radiating Magnetic Dipole Field Rings + Sparkles Following Pointer */}
      <AnimatePresence>
        {isHovered && !shouldReduceMotion && !disabled && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.84 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            style={{ x: fieldSpringX, y: fieldSpringY }}
            className="pointer-events-none absolute top-1/2 left-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
          >
            <svg
              viewBox="0 0 160 130"
              className="h-32 w-40 overflow-visible"
              fill="none"
            >
              {/* Symmetric Concentric Magnetic Field Lobes */}
              {[18, 28, 39, 51].map((rx, idx) => (
                <g key={rx}>
                  <motion.ellipse
                    cx={80 - rx * 0.45}
                    cy={65}
                    rx={rx}
                    ry={rx * 0.72}
                    stroke="#0E7C66"
                    strokeOpacity={0.34 - idx * 0.06}
                    strokeWidth="1.15"
                    animate={{ scale: [0.98, 1.04, 0.98] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      delay: idx * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.ellipse
                    cx={80 + rx * 0.45}
                    cy={65}
                    rx={rx}
                    ry={rx * 0.72}
                    stroke="#EDB847"
                    strokeOpacity={0.44 - idx * 0.07}
                    strokeWidth="1.15"
                    animate={{ scale: [0.98, 1.04, 0.98] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      delay: idx * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                </g>
              ))}

              {/* Magnetic Field Sparkles */}
              {magneticSparks.map((spark, i) => (
                <motion.circle
                  key={i}
                  cx={spark.cx}
                  cy={spark.cy}
                  r={spark.r}
                  fill={i % 2 === 0 ? "#EDB847" : "#0E7C66"}
                  animate={{
                    opacity: [0.25, 0.95, 0.25],
                    scale: [0.85, 1.35, 0.85],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: spark.delay,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pill Content Interactive Wrapper */}
      <div className="relative z-10 inline-block">
        {href ? (
          download ||
          target === "_blank" ||
          href.startsWith("mailto:") ||
          href.startsWith("#") ? (
            <a
              href={href}
              target={target}
              rel={rel}
              download={download}
              aria-label={ariaLabel}
              style={pillowStyle}
              className={combinedClassName}
            >
              {cushionHighlight}
              <span className="relative z-10 inline-flex items-center gap-2.5">
                {children}
              </span>
            </a>
          ) : (
            <Link
              href={href}
              aria-label={ariaLabel}
              style={pillowStyle}
              className={combinedClassName}
            >
              {cushionHighlight}
              <span className="relative z-10 inline-flex items-center gap-2.5">
                {children}
              </span>
            </Link>
          )
        ) : (
          <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            aria-label={ariaLabel}
            style={pillowStyle}
            className={combinedClassName}
          >
            {cushionHighlight}
            <span className="relative z-10 inline-flex items-center gap-2.5">
              {children}
            </span>
          </button>
        )}
      </div>
    </motion.div>
  );
}
