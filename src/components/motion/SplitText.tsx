"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE_EDITORIAL } from "@/lib/motion";

export function SplitChars({
  text,
  className = "",
  delay = 0,
  stagger = 0.024,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {text.split("").map((char, idx) => (
        <span key={idx} className="inline-block overflow-hidden">
          <motion.span
            initial={shouldReduceMotion ? false : { y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: delay + idx * stagger,
              ease: EASE_EDITORIAL,
            }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function SplitWords({
  text,
  className = "",
  delay = 0,
  stagger = 0.055,
  inView = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  const isVisible = useInView(containerRef, { once: true, amount: "some" });
  const words = text.split(" ");
  const shouldShow = shouldReduceMotion || !inView || isVisible;

  return (
    <span
      ref={containerRef}
      className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => (
        <span key={idx} className="inline-block overflow-hidden py-0.5">
          <motion.span
            initial={shouldReduceMotion ? false : { y: "105%", opacity: 0 }}
            animate={
              shouldShow ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }
            }
            transition={{
              duration: 0.62,
              delay: delay + idx * stagger,
              ease: EASE_EDITORIAL,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
