"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SECTION_X, SECTION_Y } from "@/app/(landing)/_lib/section";
import Reveal from "./Reveal";

const QUESTIONS = [
  {
    question: "How does DaemonDoc keep my README up to date?",
    answer:
      "Connect a repository once, then keep working as usual. DaemonDoc listens for GitHub pushes, reviews the changed code, and updates the relevant README sections when your documentation needs to change.",
  },
  {
    question: "Will it rewrite my whole README every time?",
    answer:
      "No. DaemonDoc is designed to update the sections affected by your changes, so the rest of your README stays intact instead of being replaced by a fresh generic document.",
  },
  {
    question: "Does DaemonDoc support monorepos?",
    answer:
      "Yes. You can connect monorepos and let DaemonDoc work with the documentation structure already used by your projects.",
  },
  {
    question: "What access does DaemonDoc need?",
    answer:
      "DaemonDoc uses scoped GitHub OAuth access to connect the repositories you choose. Access tokens are encrypted, and the service is built to keep secrets and internal configuration out of generated documentation.",
  },
  {
    question: "Can I review documentation changes before publishing?",
    answer:
      "Yes. Documentation updates are made as GitHub changes, giving your existing repository workflow a clear place to review what changed.",
  },
  {
    question: "How much does DaemonDoc cost?",
    answer:
      "DaemonDoc is currently available to get started with at no cost. Connect a repository and see how continuous documentation fits into your workflow.",
  },
];

const EASE = [0.32, 0.72, 0, 1] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const panelId = useId();
  const reduceMotion = useReducedMotion();
  const instant = { duration: 0 };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`relative isolate overflow-hidden border-t border-white/[0.08] bg-[#08090a] ${SECTION_Y}`}
    >
      {/* A faint logo-blue glow behind the open question's column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 -z-10 h-[32rem] w-[48rem] rounded-full bg-[radial-gradient(closest-side,rgba(66,142,242,0.10),transparent)] blur-2xl"
      />

      <div
        className={`grid items-start gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16 ${SECTION_X}`}
      >
        <Reveal className="lg:sticky lg:top-32 lg:col-span-5">
          <p className="flex items-center gap-2 font-mono text-[12px] tracking-wide text-[#5BAFFB]">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#5BAFFB] opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[#5BAFFB]" />
            </span>
            Questions, answered
          </p>
          <h2
            id="faq-heading"
            className="font-display mt-5 max-w-md text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-balance text-[#f7f8f8] sm:text-5xl"
          >
            Everything you need to know before you connect.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-[#8a8f98]">
            A quick look at how DaemonDoc fits into your GitHub workflow.
          </p>

          {/* Which question is open, as a running count */}
          <div
            aria-hidden="true"
            className="mt-10 hidden items-center gap-3 font-mono text-xs text-[#62666d] lg:flex"
          >
            <span className="relative h-5 w-6 overflow-hidden text-[#f7f8f8]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={openIndex ?? "none"}
                  className="absolute inset-0"
                  initial={reduceMotion ? false : { y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduceMotion ? undefined : { y: -14, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  {openIndex === null
                    ? "--"
                    : String(openIndex + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="h-px w-16 bg-white/10">
              <motion.span
                className="block h-full origin-left bg-[#5BAFFB]"
                animate={{
                  scaleX:
                    openIndex === null ? 0 : (openIndex + 1) / QUESTIONS.length,
                }}
                transition={
                  reduceMotion ? instant : { duration: 0.5, ease: EASE }
                }
              />
            </span>
            <span>{String(QUESTIONS.length).padStart(2, "0")}</span>
          </div>
        </Reveal>

        <ul className="border-t border-white/[0.08] lg:col-span-7">
          {QUESTIONS.map((item, index) => {
            const isOpen = openIndex === index;
            const contentId = `${panelId}-${index}`;

            return (
              <Reveal
                as="li"
                key={item.question}
                delay={index * 0.06}
                y={16}
                blur={4}
                className="relative border-b border-white/[0.08]"
              >
                {/* One highlight that glides to whichever row is open */}
                {isOpen && (
                  <motion.div
                    layoutId={`${panelId}-active`}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-xl border border-white/[0.07] bg-[linear-gradient(120deg,rgba(66,142,242,0.10),rgba(255,255,255,0.02)_45%,transparent)]"
                    transition={
                      reduceMotion ? instant : { duration: 0.5, ease: EASE }
                    }
                  />
                )}
                {isOpen && (
                  <motion.span
                    layoutId={`${panelId}-bar`}
                    aria-hidden="true"
                    className="absolute top-5 bottom-5 left-0 w-px bg-gradient-to-b from-[#5BAFFB] to-transparent"
                    transition={
                      reduceMotion ? instant : { duration: 0.5, ease: EASE }
                    }
                  />
                )}

                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onClick={() =>
                      setOpenIndex((current) =>
                        current === index ? null : index,
                      )
                    }
                    className="group flex w-full cursor-pointer items-center gap-4 rounded-xl px-4 py-6 text-left sm:gap-6 sm:px-6"
                  >
                    <span
                      className={`font-mono text-xs transition-colors duration-300 ${isOpen ? "text-[#5BAFFB]" : "text-[#4f535a] group-hover:text-[#8a8f98]"}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 text-[15px] leading-snug transition-colors duration-300 sm:text-base ${isOpen ? "text-[#f7f8f8]" : "text-[#b4b8bf] group-hover:text-[#f7f8f8]"}`}
                    >
                      {item.question}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 135 : 0 }}
                      transition={
                        reduceMotion
                          ? instant
                          : { type: "spring", stiffness: 260, damping: 18 }
                      }
                      className={`relative grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${isOpen ? "border-[#5BAFFB]/40 bg-[#5BAFFB]/10 text-[#a9ccff]" : "border-white/10 text-[#8a8f98] group-hover:border-white/25 group-hover:text-[#f7f8f8]"}`}
                    >
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className="absolute h-3.5 w-px bg-current" />
                    </motion.span>
                  </button>
                </h3>

                <motion.div
                  id={contentId}
                  role="region"
                  aria-hidden={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0 }}
                  transition={
                    reduceMotion
                      ? instant
                      : { duration: isOpen ? 0.45 : 0.3, ease: EASE }
                  }
                  className="overflow-hidden"
                >
                  <motion.p
                    initial={false}
                    animate={
                      isOpen
                        ? { opacity: 1, y: 0, filter: "blur(0px)" }
                        : { opacity: 0, y: -6, filter: "blur(4px)" }
                    }
                    transition={
                      reduceMotion
                        ? instant
                        : {
                            duration: 0.35,
                            delay: isOpen ? 0.1 : 0,
                            ease: EASE,
                          }
                    }
                    className="max-w-xl pr-6 pb-6 pl-12 text-[15px] leading-relaxed text-[#8a8f98] sm:pr-16 sm:pl-[4.25rem]"
                  >
                    {item.answer}
                  </motion.p>
                </motion.div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
