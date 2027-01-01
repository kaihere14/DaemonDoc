"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeSwitch from "./ThemeSwitch";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.daemondoc.online";

// Root-relative so the links also work from the inner pages. Listed in the
// order the sections appear on the home page.
const NAV_LINKS = [
  { name: "How it works", link: "/#how-it-works" },
  { name: "Testimonials", link: "/#testimonials" },
  { name: "Features", link: "/#features" },
];

// `width` is layout-driven, so a short tween reads snappier than a spring and
// keeps the relayout to a handful of frames.
const RESIZE_TRANSITION = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1],
} as const;

function Logo() {
  return (
    <Link
      href="/"
      aria-label="DaemonDoc home"
      className="relative z-20 flex shrink-0 items-center gap-2 rounded-lg"
    >
      <Image
        src="/mascot-bust.png"
        alt=""
        width={216}
        height={256}
        priority
        className="h-8 w-auto"
      />
      <span className="font-display text-lg font-semibold tracking-tight text-[#f7f8f8] md:text-xl">
        DaemonDoc
      </span>
    </Link>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Sections" className="flex items-center">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.name}
          href={link.link}
          onClick={onNavigate}
          className="flex h-8 items-center rounded-full px-3 text-[13px] font-medium text-[#8a8f98] transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
}

function AuthActions({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex items-center">
      <span aria-hidden className="mx-2 h-4 w-px bg-white/15" />
      <a
        href={`${APP_URL}/login`}
        onClick={onNavigate}
        className="flex h-8 items-center rounded-full px-3 text-[13px] font-medium text-[#8a8f98] transition-colors hover:text-white"
      >
        Log in
      </a>
      <a
        href={`${APP_URL}/login`}
        onClick={onNavigate}
        className="ml-1 inline-flex h-8 items-center rounded-full bg-[#e5e5e6] px-3 text-[13px] font-medium text-[#08090a] transition-colors hover:bg-white"
      >
        Get Started
      </a>
    </div>
  );
}

export default function LandingNavigation() {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Past the hero edge the bar shrinks into a detached, rounded pill.
  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 80;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  // An open sheet owns the viewport, and Escape should dismiss it.
  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobile();
    };
    window.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen, closeMobile]);

  const transition = reduceMotion ? { duration: 0 } : RESIZE_TRANSITION;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* Desktop */}
      <motion.div
        animate={{ width: scrolled ? "60%" : "100%", y: scrolled ? 16 : 0 }}
        transition={transition}
        style={{ minWidth: 760, contain: "layout" }}
        className={`pointer-events-auto mx-auto hidden items-center justify-between px-6 transition-[background-color,border-color,border-radius,box-shadow] duration-300 lg:flex lg:px-10 ${
          scrolled
            ? "h-16 rounded-full border border-white/10 bg-[#08090a]/80 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "h-[72px] rounded-none border border-transparent bg-[#08090a]/55 backdrop-blur-xl"
        }`}
      >
        <Logo />
        <div className="flex items-center">
          <NavLinks />
          <ThemeSwitch className="ml-3" />
          <AuthActions />
        </div>
      </motion.div>

      {/* Mobile */}
      <motion.div
        animate={{ width: scrolled ? "92%" : "100%", y: scrolled ? 12 : 0 }}
        transition={transition}
        className={`pointer-events-auto relative mx-auto flex w-full flex-col px-4 transition-[background-color,border-color,border-radius,box-shadow] duration-300 lg:hidden ${
          scrolled
            ? "rounded-2xl border border-white/10 bg-[#08090a]/85 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "rounded-none border border-transparent bg-[#08090a]/60 backdrop-blur-xl"
        }`}
      >
        <div className="flex h-16 items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 top-[calc(100%+8px)] z-50 flex flex-col gap-1 rounded-2xl border border-white/10 bg-[#08090a]/95 p-3 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.link}
                  onClick={closeMobile}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-[#b4b8bf] transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-[#b4b8bf]">
                Light mode
                <ThemeSwitch />
              </div>
              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
                <a
                  href={`${APP_URL}/login`}
                  onClick={closeMobile}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-[#b4b8bf] transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  Log in
                </a>
                <a
                  href={`${APP_URL}/login`}
                  onClick={closeMobile}
                  className="inline-flex h-10 items-center justify-center rounded-full bg-[#e5e5e6] px-4 text-sm font-medium text-[#08090a] transition-colors hover:bg-white"
                >
                  Get Started
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
