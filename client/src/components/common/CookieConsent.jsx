import { useEffect, useRef } from "react";
import { usePostHog } from "@posthog/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useAuth } from "@/context/auth-context";
import {
  answerConsent,
  useConsentStatus,
  useCookieSettingsOpen,
} from "@/lib/consent";
import { EASE_OUT, EXIT, PRESS } from "@/lib/motion";
import { MARKETING_URL } from "@/lib/urls";

const ACTION = `rounded-action inline-flex h-10 flex-1 cursor-pointer items-center justify-center border text-sm font-medium ${PRESS}`;

/**
 * Sits bottom left, since the onboarding checklist and toasts own the bottom
 * right here.
 */
const CookieConsent = () => {
  const { user } = useAuth();
  const posthog = usePostHog();
  const status = useConsentStatus();
  const settingsOpen = useCookieSettingsOpen();
  const reduceMotion = useReducedMotion();
  const cardRef = useRef(null);

  // Login identifies people too, but someone can accept while already signed
  // in, or on the landing page.
  useEffect(() => {
    if (status !== "granted" || !user?.githubUsername) return;
    posthog?.identify(user.githubUsername, {
      email: user.email,
      name: user.name,
    });
  }, [status, user, posthog]);

  // Opened on request from the account menu, so take keyboard users to it. The
  // first-visit banner leaves focus where it is.
  useEffect(() => {
    if (settingsOpen) cardRef.current?.focus({ preventScroll: true });
  }, [settingsOpen]);

  // The first visit waits for the page to settle; a reopen answers at once.
  const delay = settingsOpen ? 0 : 0.6;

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
            transition: { duration: 0.35, delay, ease: EASE_OUT },
          }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : 8, transition: EXIT }}
          className="rounded-panel-lg shadow-overlay border-border bg-card fixed inset-x-4 bottom-4 z-40 border p-5 outline-none sm:right-auto sm:bottom-6 sm:left-6 sm:w-[22rem]"
        >
          {/* The mascot peeks over the card; this box clips it at the edge. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-full h-10 overflow-hidden"
          >
            <motion.img
              src="/mascot-bust.png"
              alt=""
              width={216}
              height={256}
              className="h-14 w-auto"
              initial={reduceMotion ? false : { y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, delay: delay + 0.2, ease: EASE_OUT }}
            />
          </div>

          <h2
            id="cookie-consent-title"
            className="text-foreground text-base font-semibold tracking-tight"
          >
            Can we use analytics cookies?
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed text-pretty">
            They show us how people use DaemonDoc, so we know what to improve.{" "}
            {status === "pending"
              ? "We only set them if you accept."
              : `You ${status === "granted" ? "accepted" : "declined"} them earlier.`}{" "}
            <a
              href={`${MARKETING_URL}/privacy#cookies`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground rounded underline underline-offset-2"
            >
              Privacy policy
            </a>
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => answerConsent(false)}
              className={`${ACTION} border-border text-foreground hover:bg-muted`}
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => answerConsent(true)}
              className={`${ACTION} bg-primary text-primary-foreground hover:bg-primary/90 border-transparent`}
            >
              Accept
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
