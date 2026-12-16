"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

const navItems = [
  { id: "home", num: "01", label: "Home", href: "/#home" },
  { id: "about", num: "02", label: "About", href: "/#about" },
  { id: "expertise", num: "03", label: "Expertise", href: "/#expertise" },
  { id: "projects", num: "04", label: "Projects", href: "/#projects" },
  { id: "experience", num: "05", label: "Experience", href: "/#experience" },
  {
    id: "certifications",
    num: "06",
    label: "Credentials",
    href: "/#certifications",
  },
  { id: "contact", num: "07", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [brandHovered, setBrandHovered] = useState(false);

  const currentSection =
    !isHomePage && pathname.startsWith("/projects")
      ? "projects"
      : activeSection;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!isHomePage) return;

    const sectionIds = navItems.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHomePage, pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMobileOpen(false);
    if (!isHomePage) return;

    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-3.5 sm:px-6 lg:px-8">
        <motion.nav
          initial={shouldReduceMotion ? false : { y: -22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-7xl items-center justify-between gap-3 transition-all duration-300 ${
            scrolled ? "py-1" : "py-1.5"
          }`}
        >
          {/* LEFT ISLAND: Bespoke Architectural Nameplate */}
          <Link
            href="/#home"
            onClick={(e) => handleNavClick(e, "home")}
            onMouseEnter={() => setBrandHovered(true)}
            onMouseLeave={() => setBrandHovered(false)}
            data-cursor="Home"
            className={`group relative flex items-center gap-3.5 rounded-2xl border px-3.5 py-2 transition-all duration-300 focus:outline-none sm:px-4 ${
              scrolled
                ? "border-navy/14 bg-card-surface/92 shadow-[0_14px_34px_-16px_rgba(20,34,32,0.24)] backdrop-blur-xl"
                : "border-navy/12 bg-card-surface/80 shadow-[0_10px_28px_-18px_rgba(20,34,32,0.18)] backdrop-blur-md"
            }`}
          >
            {/* Sculptural Chamfered Architectural Seal */}
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-navy/15 bg-deep-surface text-[#FAF5EE] shadow-inner transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
              {/* Subtle Animated Corner Accent */}
              <span
                aria-hidden="true"
                className="absolute -top-3 -right-3 h-6 w-6 rounded-full bg-cobalt/70 blur-[4px] transition-transform duration-500 group-hover:scale-150"
              />
              <svg
                viewBox="0 0 36 36"
                className="relative h-5 w-5"
                fill="none"
                aria-hidden="true"
              >
                {/* Orbital frame arc */}
                <path
                  d="M6 12C6 8.686 8.686 6 12 6H24C27.314 6 30 8.686 30 12"
                  stroke="#EDB847"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {/* Crisp geometric VK ligature */}
                <path
                  d="M8.5 11.5L14 25L19 13"
                  stroke="#FAF5EE"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 11.5V25M21 18.2L27.5 11.5M23.6 15.8L28 25"
                  stroke="#EDB847"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Unique Mixed-Typography Nameplate Lockup */}
            <div className="relative flex flex-col">
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="font-clash text-[15px] font-semibold tracking-[-0.02em] text-navy sm:text-[17px]">
                  VIBHAS
                </span>
                <span className="font-serif text-[20px] font-normal italic leading-none tracking-[-0.01em] text-cobalt-ink sm:text-[22px]">
                  Kadam
                </span>
                <span className="font-display text-[9px] font-bold text-coral">
                  ®26
                </span>
              </div>

              {/* Dynamic Sub-line + Signature Flourish Underline */}
              <div className="relative mt-1 flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-coral transition-transform duration-300 group-hover:scale-125" />
                <span className="font-intro-space text-[9.5px] font-medium uppercase tracking-[0.14em] text-navy-muted transition-colors group-hover:text-navy sm:text-[10px]">
                  Creative Technologist
                </span>
              </div>

              {/* Animated Signature Calligraphic Curve Underline on Hover */}
              <svg
                viewBox="0 0 140 8"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none mt-0.5 h-1.5 w-full overflow-visible"
              >
                <motion.path
                  d="M 2 5 Q 48 1, 96 4.5 T 138 3"
                  fill="none"
                  stroke="#0E7C66"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.28, opacity: 0.4 }}
                  animate={
                    brandHovered
                      ? { pathLength: 1, opacity: 0.95 }
                      : { pathLength: 0.28, opacity: 0.4 }
                  }
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </div>
          </Link>

          {/* CENTER ISLAND: Precision Indexed Section Switcher */}
          <ul
            className={`hidden items-center gap-0.5 rounded-2xl border p-1.5 transition-all duration-300 lg:flex ${
              scrolled
                ? "border-navy/14 bg-card-surface/92 shadow-[0_14px_34px_-16px_rgba(20,34,32,0.24)] backdrop-blur-xl"
                : "border-navy/12 bg-card-surface/78 shadow-[0_10px_28px_-18px_rgba(20,34,32,0.16)] backdrop-blur-md"
            }`}
          >
            {navItems.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className="group relative flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors duration-200"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-xl bg-deep-surface shadow-sm"
                      />
                    )}
                    <span
                      className={`relative z-10 font-intro-space text-[9px] font-semibold transition-colors ${
                        isActive
                          ? "text-lime"
                          : "text-navy/40 group-hover:text-cobalt-ink"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`relative z-10 transition-colors ${
                        isActive
                          ? "text-[#FAF5EE]"
                          : "text-navy/80 group-hover:text-navy"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* RIGHT ISLAND: Telemetry Status Beacon & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              data-cursor="Let's Talk"
              className={`group hidden items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold transition-all duration-300 sm:inline-flex ${
                scrolled
                  ? "border-navy/14 bg-card-surface/92 text-navy shadow-[0_14px_34px_-16px_rgba(20,34,32,0.24)] backdrop-blur-xl hover:border-cobalt hover:bg-cobalt hover:text-[#FAF5EE]"
                  : "border-navy/12 bg-card-surface/80 text-navy shadow-[0_10px_28px_-18px_rgba(20,34,32,0.16)] backdrop-blur-md hover:border-cobalt hover:bg-cobalt hover:text-[#FAF5EE]"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-75 group-hover:bg-lime" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt group-hover:bg-lime" />
              </span>
              <span className="whitespace-nowrap">{siteConfig.availability}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-cobalt-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-navy/15 bg-card-surface/90 text-navy shadow-sm backdrop-blur-md transition-colors hover:bg-deep-surface hover:text-[#FAF5EE] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-30 bg-navy/25 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-x-3 top-22 z-40 rounded-3xl border border-navy/14 bg-card-surface/96 p-6 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="mb-4 flex items-center justify-between border-b border-navy/10 pb-3.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-clash text-sm font-semibold text-navy">
                    VIBHAS
                  </span>
                  <span className="font-serif text-lg italic text-cobalt-ink">
                    Kadam
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 text-[11px] font-semibold text-[#142220]">
                  <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                  {siteConfig.availability}
                </span>
              </div>
              <ul className="flex flex-col gap-1.5">
                {navItems.map((item, idx) => {
                  const isActive = currentSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <Link
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.id)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 font-display text-base font-medium transition-colors ${
                          isActive
                            ? "bg-deep-surface text-[#FAF5EE]"
                            : "text-navy hover:bg-ivory-soft"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`font-intro-space text-xs ${
                            isActive ? "text-lime" : "opacity-50"
                          }`}
                        >
                          {item.num}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
