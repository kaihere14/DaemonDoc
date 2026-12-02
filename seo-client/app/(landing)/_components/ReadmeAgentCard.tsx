"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ChevronRight,
  FileText,
  GitCommitHorizontal,
  Maximize2,
  Minus,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** The run, in order. `ms` is how long each step stays before the next one. */
const STEPS = [
  { name: "idle", ms: 500 },
  { name: "asked", ms: 700 },
  { name: "thinking", ms: 1800 },
  { name: "generating", ms: 2600 },
  { name: "done", ms: 5200 },
  { name: "leaving", ms: 450 },
] as const;

const ASKED = 1;
const THINKING = 2;
const GENERATING = 3;
const DONE = 4;
const LEAVING = 5;

/** Each new line settles in from just below, out of a slight blur. */
function Enter({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A small agent chat that plays one README run on a loop: the request, a
 * thinking state, the README being generated, then the finished change. An
 * illustration only, so it is hidden from screen readers.
 */
export default function ReadmeAgentCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  // Runs only while on screen. Reduced motion jumps to the result and stays.
  useEffect(() => {
    if (!inView || (reduceMotion && step === DONE)) return;
    const timer = setTimeout(
      () => setStep(reduceMotion ? DONE : (step + 1) % STEPS.length),
      reduceMotion ? 0 : STEPS[step].ms,
    );
    return () => clearTimeout(timer);
  }, [inView, reduceMotion, step]);

  const done = step >= DONE;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0f10] bg-[radial-gradient(90%_60%_at_100%_0%,rgba(255,255,255,0.04),transparent_70%)] shadow-[0_24px_80px_-32px_rgba(0,0,0,0.9)]"
    >
      {/* Window header */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        <Image
          src="/mascot-bust.png"
          alt=""
          width={72}
          height={86}
          className="h-4 w-auto"
        />
        <span className="text-[13px] font-semibold text-[#f7f8f8]">
          DaemonDoc
        </span>
        <span className="rounded border border-white/[0.08] px-1.5 text-[11px] leading-[18px] text-[#8a8f98]">
          Direct
        </span>
        <span className="ml-auto flex items-center gap-2.5 text-[#6b6f76]">
          <Minus size={13} />
          <Maximize2 size={11} />
          <X size={13} />
        </span>
      </div>

      {/* The thread is positioned, so a growing run never changes the card's
          height: that stays level with the composer beside it. */}
      <div className="relative min-h-0 flex-1">
        <motion.div
          className="absolute inset-0 px-3 pt-1 text-xs"
          animate={{ opacity: step === LEAVING ? 0 : 1 }}
          transition={{ duration: 0.35 }}
        >
          {step >= ASKED && (
            <Enter>
              <p className="ml-8 rounded-lg bg-white/[0.06] px-3 py-2 text-[#e7e8ea]">
                Update the README for my push
              </p>
              <p className="mt-1.5 flex items-center justify-end gap-1.5 text-[11px] text-[#6b6f76]">
                <GitCommitHorizontal size={13} />
                <span className="text-[#8a8f98]">a1b2c3d</span>
                added to context
              </p>
            </Enter>
          )}

          {step >= THINKING && (
            <Enter className="mt-2">
              <p className="flex items-center gap-1 text-[#6b6f76]">
                <span
                  className={step === THINKING ? "animate-text-shimmer" : ""}
                >
                  {step === THINKING
                    ? "Thinking..."
                    : done
                      ? "Worked for a few seconds"
                      : "Thought it through"}
                </span>
                {step > THINKING && <ChevronRight size={12} />}
              </p>
            </Enter>
          )}

          {step === GENERATING && (
            <Enter key="generating" className="mt-2">
              <div className="flex items-center gap-2.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-3">
                <span className="grid grid-cols-3 gap-[2px]">
                  {Array.from({ length: 9 }, (_, i) => (
                    <span
                      key={i}
                      className="h-[3px] w-[3px] animate-pulse rounded-full bg-[#5BAFFB]"
                      // Offset along the diagonal, so the pulse sweeps across.
                      style={{
                        animationDelay: `${((i % 3) + Math.floor(i / 3)) * 0.18}s`,
                        animationDuration: "1.1s",
                      }}
                    />
                  ))}
                </span>
                <span className="animate-text-shimmer">
                  Generating README.md...
                </span>
              </div>
            </Enter>
          )}

          {done && (
            <Enter key="done">
              <p className="mt-1 text-[#c9ccd1]">README done. Here it is.</p>
              <div className="mt-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2">
                <p className="flex items-center gap-1.5 text-[#f7f8f8]">
                  <FileText size={12} className="text-[#8a8f98]" />
                  <span className="font-semibold">README.md</span>
                  <span className="ml-auto text-[#4cb782]">+24</span>
                  <span className="text-[#d9736c]">−6</span>
                </p>
                <p className="mt-1 truncate text-[11px] text-[#6b6f76]">
                  main ← docs: sync with latest push
                </p>
              </div>
            </Enter>
          )}
        </motion.div>
      </div>
    </div>
  );
}
