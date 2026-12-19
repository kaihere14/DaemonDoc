"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  answerConsent,
  openCookieSettings,
  useConsentStatus,
  useCookieSettingsOpen,
} from "@/lib/consent";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const ACTION =
  "inline-flex h-10 flex-1 cursor-pointer items-center justify-center rounded-full border text-sm font-medium transition-[background-color,scale] duration-150 ease-out motion-safe:active:scale-[0.96]";

export default function CookieConsent() {
  const status = useConsentStatus();
  const settingsOpen = useCookieSettingsOpen();
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  // Opened on request from the footer, so take keyboard users to it. The
  // first-visit banner leaves focus where it is.
  useEffect(() => {
    if (settingsOpen) cardRef.current?.focus({ preventScroll: true });
  }, [settingsOpen]);

  // The first visit waits for the hero to settle; a reopen answers at once.
  const delay = settingsOpen ? 0 : 0.9;

  return (
    <AnimatePresence>
      {(status === "pending" || settingsOpen) && (
        <motion.section
          ref={cardRef}
          tabIndex={-1}
          aria-labelledby="cookie-consent-title"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, delay, ease: EASE_OUT },
          }}
          exit={{
            opacity: 0,
            y: reduceMotion ? 0 : 12,
            transition: { duration: 0.15, ease: "easeOut" },
          }}
          className="fixed inset-x-4 bottom-4 z-40 rounded-2xl border border-white/10 bg-[#121314] p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] outline-none sm:right-6 sm:bottom-6 sm:left-auto sm:w-[22rem]"
        >
          {/* The mascot peeks over the card; this box clips it at the edge. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-full h-10 overflow-hidden"
          >
            <motion.div
              initial={reduceMotion ? false : { y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: delay + 0.3, ease: EASE_OUT }}
            >
              <Image
                src="/mascot-bust.png"
                alt=""
                width={216}
                height={256}
                className="h-14 w-auto"
              />
            </motion.div>
          </div>

          <h2
            id="cookie-consent-title"
            className="font-display text-base font-medium text-[#f7f8f8]"
          >
            Can we use analytics cookies?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-pretty text-[#8a8f98]">
            They show us how people use DaemonDoc, so we know what to improve.{" "}
            {status === "pending"
              ? "We only set them if you accept."
              : `You ${status === "granted" ? "accepted" : "declined"} them earlier.`}{" "}
            <Link
              href="/privacy#cookies"
              className="rounded text-[#d0d6e0] underline underline-offset-2 transition-colors hover:text-[#f7f8f8]"
            >
              Privacy policy
            </Link>
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => answerConsent(false)}
              className={`${ACTION} border-white/10 bg-white/[0.04] text-[#d0d6e0] hover:bg-white/[0.08]`}
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => answerConsent(true)}
              className={`${ACTION} border-transparent bg-[#e5e5e6] text-[#08090a] hover:bg-white`}
            >
              Accept
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

/** Lets visitors change their answer later. Styled by the caller. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
