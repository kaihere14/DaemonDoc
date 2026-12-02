import React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import RepoCard from "./RepoCard";
import { useDialog } from "../../hooks/useDialog";

const PREVIEW_REPO = {
  id: "cleanup-intro-preview",
  name: "your-repo",
  full_name: "you/your-repo",
  owner: "you",
  default_branch: "main",
  private: false,
  activated: true,
  canActivate: true,
};

const CleanupButtonCallout = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeInOut" },
    }}
    whileInView={{
      y: [0, 3, 0],
      transition: {
        duration: 1,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop",
      },
    }}
    viewport={{ once: true }}
    /* Width matches the cleanup button (34px) and shares its right offset, so
       the arrow stays centred on the button at both breakpoints instead of
       being nudged with hand-tuned pixel values. */
    className="pointer-events-none absolute right-4 bottom-[3.25rem] z-10 flex w-[34px] flex-col items-center sm:right-6 sm:bottom-[3.75rem]"
    aria-hidden
  >
    <p className="mb-1 text-[10px] font-bold whitespace-nowrap text-blue-700 dark:text-blue-300">
      Cleanup
    </p>
    <div className="h-0 w-0 border-x-10 border-t-12 border-x-transparent border-t-[#1d4ed8]" />
  </motion.div>
);

const CleanupFeatureSpotlight = ({ open, onDismiss }) => {
  useDialog(open, onDismiss);

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="cleanup-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onDismiss}
            className="fixed inset-0 z-60 bg-slate-900/50 backdrop-blur-sm"
            aria-hidden
          />

          <motion.div
            key="cleanup-card"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-[63] flex items-center justify-center p-4"
            onClick={onDismiss}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cleanup-spotlight-title"
              className="rounded-panel-lg shadow-overlay border-border bg-card relative w-full max-w-xl overflow-hidden border p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={onDismiss}
                className="rounded-control text-muted-foreground hover:bg-muted hover:text-muted-foreground absolute top-4 right-4 cursor-pointer p-1.5 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <span className="mb-3 inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-1 font-mono text-[10px] font-black tracking-[0.2em] text-blue-700 uppercase dark:border-blue-950 dark:bg-blue-950 dark:text-blue-300">
                New
              </span>

              <h2
                id="cleanup-spotlight-title"
                className="text-foreground mb-2 pr-8 text-xl font-black tracking-tight uppercase sm:text-2xl"
              >
                Clean up bloated READMEs
              </h2>

              <p className="text-muted-foreground mb-5 text-sm leading-relaxed">
                Tap the brush icon on any repo card. DaemonDoc uses AI to
                restructure cluttered READMEs — merge duplicate sections, trim
                noise, and keep what matters — then commits to your default
                branch with{" "}
                <span className="text-muted-foreground font-mono text-xs">
                  [skip ci]
                </span>
                .
              </p>

              <p className="text-muted-foreground mb-3 font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                Preview
              </p>

              <div className="relative">
                <CleanupButtonCallout />
                <RepoCard
                  repo={PREVIEW_REPO}
                  showToggle
                  isPreview
                  highlightCleanupButton
                />
              </div>

              <p className="text-muted-foreground mt-4 text-center text-xs font-semibold">
                Find this button on every repo card on your dashboard
              </p>

              <motion.div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onDismiss}
                  className="rounded-action bg-primary inline-flex flex-1 cursor-pointer items-center justify-center px-5 py-3 text-sm font-bold tracking-[0.12em] text-white uppercase shadow-lg shadow-blue-500/20 transition-colors hover:bg-blue-800 active:scale-[0.98]"
                >
                  Got it
                </button>
                <button
                  type="button"
                  onClick={onDismiss}
                  className="rounded-action border-border bg-muted text-muted-foreground hover:bg-muted flex-1 cursor-pointer border px-5 py-3 text-sm font-bold transition-colors active:scale-[0.98]"
                >
                  Maybe later
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default CleanupFeatureSpotlight;
