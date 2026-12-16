"use client";

import { useSyncExternalStore } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

const emptySubscribe = () => () => {};

export function ScrollProgressBar() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent ${
        mounted && shouldReduceMotion ? "hidden" : ""
      }`}
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0%" }}
        className="h-full w-full bg-gradient-to-r from-cobalt via-lavender via-coral to-lime"
      />
    </div>
  );
}
