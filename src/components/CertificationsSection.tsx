"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Calendar,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  certificationsList,
  type CertificationEntry,
} from "@/data/portfolio";

const accentStyles: Record<
  CertificationEntry["accent"],
  { badge: string; borderHover: string; tint: string }
> = {
  lavender: {
    badge: "bg-lavender text-navy",
    borderHover: "hover:border-cobalt/40",
    tint: "from-lavender/35 via-ivory to-ivory-soft",
  },
  cobalt: {
    badge: "bg-cobalt text-ivory",
    borderHover: "hover:border-cobalt/50",
    tint: "from-[#E2F2EE] via-ivory to-ivory-soft",
  },
  lime: {
    badge: "bg-lime text-navy",
    borderHover: "hover:border-navy/35",
    tint: "from-[#FBF1D8] via-ivory to-ivory-soft",
  },
  coral: {
    badge: "bg-coral text-ivory",
    borderHover: "hover:border-coral/50",
    tint: "from-[#FCEDEA] via-ivory to-ivory-soft",
  },
};

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="certifications"
      className="relative border-t border-navy/10 bg-ivory/45 py-24 backdrop-blur-[1px] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="mb-4 inline-flex items-center gap-3"
            >
              <span className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-cobalt">
                05 // Certifications
              </span>
              <span className="h-px w-12 bg-navy/20" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="font-display text-3xl font-bold tracking-[-0.03em] text-navy sm:text-5xl"
            >
              Verified credentials{" "}
              <span className="font-serif font-normal italic text-cobalt">
                &amp; technical training.
              </span>
            </motion.h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-navy-muted sm:text-base">
            Industry-recognized certifications across UX design, machine
            learning, Python data analysis, and spreadsheet analytics. Click any
            certificate to inspect or verify online.
          </p>
        </div>

        {/* Asymmetrical Editorial Certifications Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {certificationsList.map((cert, idx) => {
            const style = accentStyles[cert.accent];
            // First 2 cards span 6 cols each on desktop; remaining 3 span 4 cols each
            const colSpan = idx < 2 ? "lg:col-span-6" : "lg:col-span-4";
            const isBadgeImage = cert.id === "google-ux-design";

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-navy/12 bg-gradient-to-br p-5 shadow-[0_16px_40px_-24px_rgba(20,34,32,0.24)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-22px_rgba(20,34,32,0.34)] sm:p-6 ${style.tint} ${style.borderHover} ${colSpan}`}
              >
                {/* Foil Shimmer Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                />
                <div>
                  {/* Top Issuer & Date Row */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-[11px] font-semibold ${style.badge}`}
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>{cert.issuer}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-navy/12 bg-card-surface px-3 py-1 font-display text-[11px] text-navy-muted">
                      <Calendar className="h-3 w-3 text-cobalt" />
                      <span>{cert.issuedDate}</span>
                    </span>
                  </div>

                  {/* Clickable Certificate Thumbnail */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    data-cursor="Inspect"
                    aria-label={`Inspect ${cert.title} certificate`}
                    className="relative block h-48 w-full overflow-hidden rounded-2xl border border-navy/12 bg-card-surface p-2 text-left transition-colors hover:border-cobalt/40 sm:h-52"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} certificate`}
                      className={`h-full w-full rounded-xl transition-transform duration-500 group-hover:scale-[1.03] ${
                        isBadgeImage ? "object-contain p-2" : "object-cover object-top"
                      }`}
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1 font-display text-[10px] font-medium text-ivory opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3 text-lime" />
                      <span>Preview</span>
                    </span>
                  </button>

                  {/* Title & Description */}
                  <div className="mt-5">
                    <p className="font-display text-[11px] font-medium text-cobalt">
                      {cert.platformOrLocation}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug tracking-tight text-navy sm:text-xl">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-navy-muted sm:text-sm">
                      {cert.details}
                    </p>
                  </div>
                </div>

                {/* Verification Footer */}
                <div className="mt-5 border-t border-navy/10 pt-4">
                  {cert.credentialId && (
                    <p className="mb-2.5 truncate font-display text-[11px] text-navy-muted">
                      <span className="font-semibold text-navy">ID:</span>{" "}
                      {cert.credentialId}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="Verify"
                        className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 font-display text-xs font-semibold text-ivory transition-colors hover:bg-cobalt"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-lime" />
                        <span>Verify Credential</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-card-surface px-3 py-1.5 font-display text-[11px] font-medium text-navy">
                        <ShieldCheck className="h-3.5 w-3.5 text-cobalt" />
                        <span>{cert.verificationNote}</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="font-display text-xs font-semibold text-cobalt hover:underline"
                    >
                      View Full →
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full-Resolution Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-navy/15 bg-ivory p-5 text-navy shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-navy/10 pb-4">
                <div>
                  <span className="font-display text-xs font-semibold text-cobalt">
                    {selectedCert.issuer} · {selectedCert.platformOrLocation}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="mt-1 font-display text-xl font-bold tracking-tight sm:text-2xl"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-ivory-soft text-navy transition-colors hover:bg-navy hover:text-ivory"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="my-5 overflow-hidden rounded-2xl border border-navy/12 bg-card-surface p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="max-h-[58vh] w-full rounded-xl object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 text-xs text-navy-muted">
                  <p>
                    <span className="font-semibold text-navy">Issued:</span>{" "}
                    {selectedCert.issuedDate}
                  </p>
                  {selectedCert.credentialId && (
                    <p>
                      <span className="font-semibold text-navy">
                        Credential / Certificate ID:
                      </span>{" "}
                      {selectedCert.credentialId}
                    </p>
                  )}
                  <p>{selectedCert.verificationNote}</p>
                </div>

                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 font-display text-xs font-semibold text-ivory transition-colors hover:bg-navy"
                  >
                    <ShieldCheck className="h-4 w-4 text-lime" />
                    <span>Open Verification Link</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
