"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  ArrowRight,
  Copy,
  Check,
  Globe,
  Eye,
} from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { ResumeButton } from "./ResumeButton";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

type TicketConfig = {
  id: string;
  positionClass: string;
  rotate: number;
  variant: "arrow" | "codes";
  topCode?: string;
  bottomCode?: string;
  hideOnMobile?: boolean;
};

const ticketStamps: TicketConfig[] = [
  {
    id: "t-left-top",
    positionClass: "top-[16%] -left-2 sm:left-[3%]",
    rotate: 6,
    variant: "arrow",
    hideOnMobile: true,
  },
  {
    id: "t-left-bot",
    positionClass: "bottom-[18%] left-[1%] sm:left-[4%]",
    rotate: -9,
    variant: "arrow",
    hideOnMobile: true,
  },
  {
    id: "t-over-g",
    positionClass: "top-[36%] left-[14%] sm:left-[18%]",
    rotate: -14,
    variant: "codes",
    topCode: "V K",
    bottomCode: "2 6",
  },
  {
    id: "t-over-m",
    positionClass: "top-[28%] left-[42%] sm:left-[45%]",
    rotate: -4,
    variant: "arrow",
  },
  {
    id: "t-over-w",
    positionClass: "top-[49%] left-[52%] sm:left-[51%]",
    rotate: -12,
    variant: "codes",
    topCode: "A I",
    bottomCode: "U X",
  },
  {
    id: "t-bottom-center",
    positionClass: "-bottom-3 left-[32%] sm:left-[35%]",
    rotate: -11,
    variant: "codes",
    topCode: "M L",
    bottomCode: "D A",
  },
  {
    id: "t-right-top",
    positionClass: "top-[16%] right-[2%] sm:right-[7%]",
    rotate: 7,
    variant: "codes",
    topCode: "V K",
    bottomCode: "A I",
    hideOnMobile: true,
  },
];

function PerforatedTicket({
  ticket,
  onClick,
  dragConstraintsRef,
  reducedMotion,
}: {
  ticket: TicketConfig;
  onClick: () => void;
  dragConstraintsRef: React.RefObject<HTMLDivElement | null>;
  reducedMotion: boolean | null;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      drag={!reducedMotion}
      dragConstraints={dragConstraintsRef}
      dragElastic={0.35}
      dragSnapToOrigin
      initial={
        reducedMotion
          ? false
          : { opacity: 0, scale: 0.7, rotate: ticket.rotate - 8 }
      }
      whileInView={{ opacity: 1, scale: 1, rotate: ticket.rotate }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={
        reducedMotion
          ? undefined
          : { scale: 1.12, rotate: ticket.rotate + 4, zIndex: 35 }
      }
      whileDrag={{ scale: 1.16, zIndex: 40 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      data-cursor="Connect"
      aria-label="Jump to contact conversation form"
      className={`absolute z-20 cursor-grab select-none focus:outline-none active:cursor-grabbing ${
        ticket.positionClass
      } ${ticket.hideOnMobile ? "hidden md:block" : ""}`}
    >
      <div className="relative flex h-11 w-[74px] items-center justify-center overflow-hidden rounded-[4px] bg-lime text-[#142220] shadow-[0_12px_26px_rgba(0,0,0,0.45)] sm:h-12 sm:w-[84px]">
        {/* Circular Side Ticket Punches */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-[#0B1614]"
        />
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-[#0B1614]"
        />

        {/* Delicate Inner Arc Stroke */}
        <svg
          viewBox="0 0 84 48"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        >
          <path
            d="M 10 8 Q 48 6 72 42"
            fill="none"
            stroke="#142220"
            strokeWidth="1"
          />
        </svg>

        {ticket.variant === "arrow" ? (
          <ArrowRight className="relative h-5 w-5 stroke-[2.2]" />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between px-2.5 py-1.5 font-intro-space text-[9px] font-bold tracking-[0.16em]">
            <span className="self-start">{ticket.topCode}</span>
            <div className="flex items-end justify-between">
              <Globe className="h-3 w-3 opacity-65" />
              <span>{ticket.bottomCode}</span>
            </div>
          </div>
        )}
      </div>
    </motion.button>
  );
}

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [mailtoFallback, setMailtoFallback] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const sessionKey = "vk_portfolio_counted";
    const alreadyCounted =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(sessionKey) === "1";

    fetch("/api/visitors", {
      method: alreadyCounted ? "GET" : "POST",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number } | null) => {
        if (!cancelled && data && typeof data.count === "number") {
          setVisitorCount(data.count);
          if (!alreadyCounted && typeof window !== "undefined") {
            window.sessionStorage.setItem(sessionKey, "1");
          }
        }
      })
      .catch(() => {
        // Ignore network errors cleanly
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const focusForm = () => {
    const el = document.getElementById("conversation-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.setTimeout(() => nameInputRef.current?.focus(), 420);
  };

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    setMailtoFallback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as {
        message?: string;
        provider?: string;
        mailtoFallback?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.message ||
            `Unable to send message right now. Please email ${siteConfig.email}.`
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || `Your message was sent to ${siteConfig.email}.`
      );
      if (data.mailtoFallback) {
        setMailtoFallback(data.mailtoFallback);
      }

      if (data.provider !== "fallback") {
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatus("error");
      setFeedback(
        `Network issue occurred. Please email ${siteConfig.email} directly.`
      );
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#0B1614] bg-atelier-constellation-dark pt-24 pb-12 text-[#FAF5EE] sm:pt-32"
    >
      {/* Subtle Ambient Corner Glows */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.08, 1], rotate: [0, 8, 0] }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full bg-cobalt/25 blur-[135px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.1, 1], rotate: [0, -8, 0] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-[35%] -right-24 h-[380px] w-[380px] rounded-full bg-lime/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* TOP POSTER STAGE: Inspired by CSSWinner Editorial Ticket Composition */}
        <div
          ref={stageRef}
          className="relative flex flex-col items-center pb-20 text-center sm:pb-24"
        >
          {/* Top Orbital Crest Emblem + Label */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="mb-8 flex flex-col items-center gap-3"
          >
            <svg
              viewBox="0 0 96 42"
              aria-hidden="true"
              className="h-9 w-20 text-lime/70"
            >
              <ellipse
                cx="48"
                cy="21"
                rx="40"
                ry="13"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1"
                transform="rotate(-14 48 21)"
              />
              <path
                d="M48 11V31M39 21H57M42 15L54 27M54 15L42 27"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display text-xs italic tracking-[0.06em] text-[#FAF5EE]/80">
              08 // Get In Touch
            </span>
          </motion.div>

          {/* Giant 3-Line Italic Display Headline + Overlapping Perforated Tickets */}
          <div className="relative mx-auto w-full max-w-5xl py-4">
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 select-none font-display text-[clamp(3.15rem,9.2vw,7.4rem)] font-bold italic leading-[0.94] tracking-[-0.04em] text-[#FAF5EE]"
            >
              <span className="block">Let&apos;s make</span>
              <span className="block">great work</span>
              <span className="block">together</span>
            </motion.h2>

            {/* Scattered Tactile Perforated Ticket Stamps */}
            {ticketStamps.map((ticket) => (
              <PerforatedTicket
                key={ticket.id}
                ticket={ticket}
                onClick={focusForm}
                dragConstraintsRef={stageRef}
                reducedMotion={shouldReduceMotion}
              />
            ))}

            {/* Right Outlined Directional Trigger Arrow */}
            <motion.button
              type="button"
              onClick={focusForm}
              whileHover={shouldReduceMotion ? undefined : { x: 8 }}
              aria-label="Scroll to conversation form"
              data-cursor="Write"
              className="absolute right-0 top-1/2 hidden -translate-y-1/2 cursor-pointer text-[#FAF5EE]/35 transition-colors hover:text-lime lg:block"
            >
              <svg
                viewBox="0 0 64 42"
                className="h-11 w-16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 21H58M42 6L58 21L42 36"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </div>

          {/* Sub-Quote Row */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-8 flex max-w-xl flex-col items-center gap-2 sm:flex-row sm:items-start sm:gap-5 sm:text-left"
          >
            <span className="shrink-0 pt-1 font-display text-[11px] font-semibold italic text-lime">
              Hold on —
            </span>
            <p className="font-serif text-xl leading-snug italic text-[#FAF5EE]/85 sm:text-2xl">
              {siteConfig.tagline} Let&apos;s dive into AI, data &amp; digital craft!
            </p>
          </motion.div>

          {/* Outlined Pill Links Bar (Inspired by Reference Bottom Pills) */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-lime/45 bg-transparent px-4 py-1.5 font-display text-xs font-medium text-lime transition-colors hover:bg-lime hover:text-[#142220]"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-lime/45 bg-transparent px-4 py-1.5 font-display text-xs font-medium text-lime transition-colors hover:bg-lime hover:text-[#142220]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-full border border-lime/45 bg-transparent px-4 py-1.5 font-display text-xs font-medium text-lime transition-colors hover:bg-lime hover:text-[#142220]"
            >
              Email Me
            </a>
            <button
              type="button"
              onClick={focusForm}
              className="inline-flex items-center gap-1.5 rounded-full bg-lime px-4 py-1.5 font-display text-xs font-semibold text-[#142220] transition-transform hover:scale-105"
            >
              <span>Start Conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* LOWER WORKSPACE: Direct Contact Details + Working Conversation Form */}
        <div
          id="conversation-form"
          className="grid gap-10 border-t border-white/12 pt-16 lg:grid-cols-12 lg:gap-12"
        >
          {/* LEFT: Direct Email, Phone, Socials & Resume */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-intro-space text-[11px] font-semibold uppercase tracking-[0.14em] text-lime">
                Direct Channels
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#FAF5EE] sm:text-3xl">
                Reach out directly or drop a brief.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF5EE]/68">
                Available for internships, research collaborations, full-stack
                AI projects, and product design roles.
              </p>

              {/* Email & Phone Cards */}
              <div className="mt-7 grid gap-3">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 transition-colors hover:border-lime/35">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex min-w-0 items-center gap-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cobalt text-[#FAF5EE]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[10px] font-semibold uppercase tracking-wider text-[#FAF5EE]/55">
                        Email
                      </p>
                      <p className="break-all text-xs font-semibold text-[#FAF5EE] group-hover:text-lime sm:text-sm">
                        {siteConfig.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(siteConfig.email, "email")}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 text-[#FAF5EE]/70 transition-colors hover:border-lime hover:text-lime"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3.5 w-3.5 text-lime" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3.5 transition-colors hover:border-lime/35">
                  <a
                    href={siteConfig.phoneHref}
                    className="group flex min-w-0 items-center gap-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coral text-[#FAF5EE]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[10px] font-semibold uppercase tracking-wider text-[#FAF5EE]/55">
                        Phone
                      </p>
                      <p className="text-xs font-semibold text-[#FAF5EE] group-hover:text-lime sm:text-sm">
                        {siteConfig.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(siteConfig.phone, "phone")}
                    aria-label="Copy phone number"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 text-[#FAF5EE]/70 transition-colors hover:border-lime hover:text-lime"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-3.5 w-3.5 text-lime" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ResumeButton variant="light" />

                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-4 py-3 text-sm font-medium text-[#FAF5EE] transition-colors hover:border-lime hover:text-lime"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-4 py-3 text-sm font-medium text-[#FAF5EE] transition-colors hover:border-lime hover:text-lime"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="mt-10 hidden items-center gap-3.5 lg:flex">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lime" />
              </span>
              <span className="font-display text-xs text-[#FAF5EE]/70">
                {siteConfig.availability} · {siteConfig.location}
              </span>
            </div>
          </div>

          {/* RIGHT: Working Conversation Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-[2.2rem] border border-white/14 bg-[#11201E]/90 p-7 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-9"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#FAF5EE]">
                    Start a Conversation
                  </h3>
                  <p className="mt-0.5 text-xs text-[#FAF5EE]/65">
                    Messages are delivered directly to {siteConfig.email}
                  </p>
                </div>
                <span className="rounded-full bg-lime px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-[#142220]">
                  Direct Inbox
                </span>
              </div>

              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-display text-xs uppercase tracking-wider text-[#FAF5EE]/65"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-2xl border border-white/14 bg-[#0B1614]/80 px-4 py-3 text-sm text-[#FAF5EE] placeholder:text-[#FAF5EE]/35 focus:border-lime focus:bg-[#0B1614] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-display text-xs uppercase tracking-wider text-[#FAF5EE]/65"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-2xl border border-white/14 bg-[#0B1614]/80 px-4 py-3 text-sm text-[#FAF5EE] placeholder:text-[#FAF5EE]/35 focus:border-lime focus:bg-[#0B1614] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-display text-xs uppercase tracking-wider text-[#FAF5EE]/65"
                  >
                    Subject (Optional)
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship / Collaboration / Project Inquiry"
                    className="w-full rounded-2xl border border-white/14 bg-[#0B1614]/80 px-4 py-3 text-sm text-[#FAF5EE] placeholder:text-[#FAF5EE]/35 focus:border-lime focus:bg-[#0B1614] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-display text-xs uppercase tracking-wider text-[#FAF5EE]/65"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about what you're building or exploring..."
                    className="w-full resize-none rounded-2xl border border-white/14 bg-[#0B1614]/80 px-4 py-3 text-sm text-[#FAF5EE] placeholder:text-[#FAF5EE]/35 focus:border-lime focus:bg-[#0B1614] focus:outline-none"
                  />
                </div>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-4 space-y-2.5 rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                    status === "success"
                      ? "border-cobalt/50 bg-cobalt/20 text-[#FAF5EE]"
                      : "border-coral/50 bg-coral/20 text-[#FAF5EE]"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                    )}
                    <span>{feedback}</span>
                  </div>

                  {mailtoFallback && (
                    <a
                      href={mailtoFallback}
                      className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 font-display text-[11px] font-semibold text-[#142220] transition-colors hover:bg-[#FAF5EE]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Mail App</span>
                    </a>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  disabled={status === "submitting"}
                  cursorLabel="Send"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#F4CA69] via-[#EDB847] to-[#D49B28] px-7 py-3.5 text-sm font-semibold text-[#142220] transition-all hover:brightness-105 disabled:opacity-60"
                >
                  <span>
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                  <Send className="h-4 w-4" />
                </MagneticButton>

                <span className="font-display text-[11px] text-[#FAF5EE]/55">
                  Direct to {siteConfig.email}
                </span>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer Bottom Bar */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-8 text-center sm:flex-row sm:text-left"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt font-display text-xs font-bold text-lime">
              {siteConfig.monogram}
            </span>
            <span className="font-display text-sm font-semibold text-[#FAF5EE]">
              {siteConfig.name}
            </span>
            <span className="hidden text-xs text-[#FAF5EE]/60 sm:inline">
              — {siteConfig.phone} · {siteConfig.email}
            </span>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-intro-space text-xs text-[#FAF5EE]/85 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            <Eye className="h-3.5 w-3.5 text-lime" />
            <span className="text-[#FAF5EE]/65">Visitors</span>
            <span className="font-semibold tabular-nums text-[#FAF5EE]">
              {visitorCount !== null ? visitorCount.toLocaleString() : "—"}
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
