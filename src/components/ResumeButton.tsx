"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

interface ResumeButtonProps {
  variant?: "dark" | "light" | "outline";
  className?: string;
}

export function ResumeButton({
  variant = "dark",
  className = "",
}: ResumeButtonProps) {
  const [showNotice, setShowNotice] = useState(false);

  const baseStyles =
    variant === "dark"
      ? "bg-navy text-ivory hover:bg-cobalt hover:text-[#FAF5EE]"
      : variant === "light"
        ? "bg-[#FAF5EE] text-[#142220] hover:bg-lime"
        : "border border-navy/20 bg-ivory-soft/80 text-navy hover:border-cobalt hover:text-cobalt-ink";

  if (siteConfig.resumeUrl) {
    return (
      <MagneticButton
        href={siteConfig.resumeUrl}
        download="Vibhas_Kadam_Resume.pdf"
        cursorLabel="Resume"
        className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-300 ${baseStyles} ${className}`}
      >
        <Download className="h-4 w-4" />
        <span>Download Resume</span>
      </MagneticButton>
    );
  }

  return (
    <>
      <MagneticButton
        onClick={() => setShowNotice(true)}
        cursorLabel="Resume"
        className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-300 ${baseStyles} ${className}`}
      >
        <Download className="h-4 w-4" />
        <span>Download Resume</span>
      </MagneticButton>

      <AnimatePresence>
        {showNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/55 p-4 backdrop-blur-sm"
            onClick={() => setShowNotice(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-navy/15 bg-ivory p-7 text-navy shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-modal-title"
            >
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                aria-label="Close resume dialog"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-navy/10 text-navy/70 transition-colors hover:bg-navy hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cobalt/10 text-cobalt">
                <FileText className="h-5 w-5" />
              </div>

              <h3
                id="resume-modal-title"
                className="font-display text-2xl font-semibold tracking-tight"
              >
                Resume PDF Ready to Link
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-muted">
                No fabricated resume is attached. To enable one-click downloads,
                place your PDF in{" "}
                <code className="rounded bg-navy/8 px-1.5 py-0.5 font-display text-xs text-navy">
                  public/Vibhas_Kadam_Resume.pdf
                </code>{" "}
                and set{" "}
                <code className="rounded bg-navy/8 px-1.5 py-0.5 font-display text-xs text-navy">
                  resumeUrl
                </code>{" "}
                in{" "}
                <code className="rounded bg-navy/8 px-1.5 py-0.5 font-display text-xs text-navy">
                  src/data/portfolio.ts
                </code>
                .
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${siteConfig.email}?subject=Resume%20Request%20%E2%80%94%20Vibhas%20Kadam`}
                  className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-medium text-[#FAF5EE] transition-colors hover:bg-navy hover:text-ivory"
                >
                  <span>Request via Email</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowNotice(false)}
                  className="rounded-full border border-navy/15 px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-navy/5"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
