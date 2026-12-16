"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>("");
  const [cursorMode, setCursorMode] = useState<"default" | "link" | "image">(
    "default"
  );

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  const trailX = useSpring(mouseX, { stiffness: 150, damping: 24, mass: 0.8 });
  const trailY = useSpring(mouseY, { stiffness: 150, damping: 24, mass: 0.8 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest("[data-cursor]") as HTMLElement | null;
      const imageEl = target.closest("img");
      const interactiveEl = target.closest(
        "a, button, input, textarea, [role='button']"
      );

      setCursorLabel(labelEl?.dataset.cursor ?? "");
      if (imageEl) {
        setCursorMode("image");
      } else if (interactiveEl || labelEl) {
        setCursorMode("link");
      } else {
        setCursorMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, shouldReduceMotion]);

  if (shouldReduceMotion || !visible) return null;

  const hasLabel = cursorLabel.length > 0;
  const isExpanded = cursorMode !== "default";

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Subtle Secondary Trailing Ring */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        animate={{
          opacity: hasLabel ? 0 : 0.3,
          scale: isExpanded ? 1.35 : 0.9,
        }}
        transition={{ duration: 0.2 }}
        className="fixed -top-2.5 -left-2.5 h-5 w-5 rounded-full border border-lavender"
      />

      {/* Crisp Center Dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: hasLabel ? 0 : isExpanded ? 0.6 : 1,
          opacity: hasLabel ? 0 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed -top-1 -left-1 h-2 w-2 rounded-full bg-cobalt"
      />

      {/* Outer Spring Follower / Contextual Label Pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hasLabel ? "auto" : isExpanded ? 48 : 30,
          height: hasLabel ? 32 : isExpanded ? 48 : 30,
          x: hasLabel ? 14 : isExpanded ? -24 : -15,
          y: hasLabel ? 14 : isExpanded ? -24 : -15,
          backgroundColor: hasLabel
            ? "#142220"
            : cursorMode === "image"
              ? "rgba(237, 184, 71, 0.22)"
              : cursorMode === "link"
                ? "rgba(14, 124, 102, 0.14)"
                : "transparent",
          borderColor: hasLabel
            ? "#142220"
            : cursorMode === "image"
              ? "#142220"
              : cursorMode === "link"
                ? "#0E7C66"
                : "rgba(20, 34, 32, 0.35)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border px-3 text-[10px] font-display font-semibold uppercase tracking-wider text-ivory shadow-sm"
      >
        {hasLabel && <span className="whitespace-nowrap">{cursorLabel}</span>}
      </motion.div>
    </div>
  );
}
