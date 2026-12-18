"use client";

import {
  ArrowRight,
  ChevronDown,
  FileText,
  GitPullRequest,
  MessageSquare,
  MoreHorizontal,
  Send,
} from "lucide-react";
import Image from "next/image";
import { SECTION_X } from "@/app/(landing)/_lib/section";
import ReadmeAgentCard from "./ReadmeAgentCard";
import Reveal from "./Reveal";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.daemondoc.online";

/** Languages the analyzer reads — shown as a static strip under the prompt card. */
const TECH_LOGOS = [
  {
    id: "java",
    label: "Java",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    id: "cpp",
    label: "C++",
    logo: "https://cdn.simpleicons.org/cplusplus/ffffff",
  },
  {
    id: "go",
    label: "Go",
    logo: "https://cdn.simpleicons.org/go/ffffff",
  },
  {
    id: "js",
    label: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    id: "ts",
    label: "TypeScript",
    logo: "https://cdn.simpleicons.org/typescript/ffffff",
  },
  {
    id: "react",
    label: "React",
    logo: "https://cdn.simpleicons.org/react/61dafb",
  },
];

/** The two things DaemonDoc does with a repo, shown as labels on the mock. */
const MODES = [
  { id: "direct", label: "Direct", Icon: FileText },
  { id: "pr", label: "Pull Request", Icon: GitPullRequest },
] as const;

/**
 * The studio backdrop behind the shot. It spans from the shot's top edge to the
 * end of the hero, so 73% is always the shot's bottom edge: the floor line.
 * Layers: a soft spotlight pooled on the floor, darker side edges, and the
 * vertical fade from near-black to grey.
 */
const FLOOR_BACKGROUND = [
  "radial-gradient(ellipse calc(var(--shot-w) * 0.74) calc(var(--shot-w) * 0.3) at 50% 73%, rgb(138,142,148) 0%, rgba(138,142,148,0.8) 27%, rgba(138,142,148,0.5) 52%, rgba(138,142,148,0.24) 72%, rgba(138,142,148,0.08) 87%, rgba(138,142,148,0) 100%)",
  "linear-gradient(to right, rgba(8,9,10,0.2), rgba(8,9,10,0) 16%, rgba(8,9,10,0) 84%, rgba(8,9,10,0.2))",
  "linear-gradient(to bottom, #08090a 0%, #0a0b0c 7%, #151617 20%, #242527 33.5%, #313336 47%, #404245 58%, #47494d 73%, #4d5054 86%)",
].join(", ");

/**
 * Cast shadow at a bottom corner of the shot: a soft triangle, widest where it
 * meets the side edge and tapering outward along the floor, as thrown by an
 * object lit from the front. The blur sits on the parent because a filter on
 * the clipped element itself would be clipped back to a hard edge.
 */
function CornerShadow({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 h-[calc(var(--shot-w)*0.026)] w-[calc(var(--shot-w)*0.085)] blur-[calc(var(--shot-w)*0.0028)] ${
        side === "left"
          ? "right-[calc(100%-4px)]"
          : "left-[calc(100%-4px)] -scale-x-100"
      }`}
    >
      <div className="h-full w-full bg-linear-to-l from-black/45 via-black/22 to-transparent [clip-path:polygon(100%_0,100%_100%,0_72%)]" />
    </div>
  );
}

export default function Hero() {
  return (
    <main id="hero">
      {/* ── Dark hero: headline, composer and product shot on one backdrop ── */}
      {/* --shot-w is the shot's rendered width; the floor, its shadows and the
          first-screen height all scale from it. */}
      <section className="relative isolate overflow-hidden bg-[#08090a] pb-[calc(var(--shot-w)*0.2)] [--shot-w:calc(100vw-2rem)] sm:[--shot-w:calc(100vw-3rem)] lg:[--shot-w:calc(min(100vw,var(--container-7xl))-4rem)]">
        {/* 0.7333 is the shot's height (1280 / 2400) plus the floor below it. */}
        <div
          aria-hidden="true"
          className="hero-floor absolute inset-x-0 bottom-0 -z-10 h-[calc(var(--shot-w)*0.7333)]"
          style={{ backgroundImage: FLOOR_BACKGROUND }}
        />
        {/* The floor fades into the section below instead of ending on a line.
            The stops follow an ease-in curve so the fade has no visible start. */}
        <div
          aria-hidden="true"
          className="hero-fade pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[calc(var(--shot-w)*0.24)]"
        />

        <div className={`relative ${SECTION_X}`}>
          {/* Up to lg this fills the first screen except for the top 10% of the
              shot (0.0533 is that 10%, per unit of the shot's width). From lg it
              is only as tall as its content, so the shot fills the rest of the
              screen instead of leaving it black. */}
          <div className="flex min-h-[calc(100svh-var(--shot-w)*0.0533)] flex-col justify-center pt-24 pb-8 lg:min-h-0 lg:pt-32 lg:pb-12">
            {/* Headline and prompt card come in one after another, ~0.12s apart,
                so the eye lands on each in reading order. */}
            <Reveal delay={0.1} y={48} blur={12} duration={1.4}>
              {/* From lg the headline is one line, sized off the shot so it spans
                  the same width as everything under it. */}
              <h1 className="font-display max-w-4xl text-left text-[1.6rem] leading-[1.1] font-normal tracking-[-0.022em] text-[#f7f8f8] sm:text-[2.75rem] lg:max-w-none lg:text-[calc(var(--shot-w)*0.0495)] lg:whitespace-nowrap">
                From git push{" "}
                {/* Sized in em so the mascot tracks the headline at every breakpoint.
                  The wrapper clips its bottom and right edges — the mascot slides
                  in from that corner, and its overshoot can still clear the top
                  and left. */}
                <span
                  aria-hidden="true"
                  className="inline-block -translate-y-[0.06em] align-middle [clip-path:inset(-50%_0_0_-50%)]"
                >
                  <Image
                    src="/mascot-bust.png"
                    alt=""
                    width={216}
                    height={256}
                    priority
                    className="animate-mascot-peek block h-[1em] w-auto drop-shadow-[0_3px_10px_rgba(3,17,48,0.5)]"
                  />
                </span>{" "}
                <br className="hidden md:inline lg:hidden" />
                to current docs in seconds.
              </h1>
            </Reveal>

            {/* Connect composer. Mirrors a Linear-style thread + composer: a
                message that explains the flow, then an input for the repo URL and
                a send control. The mock is inert; the only live control is the
                link into the app. */}
            <div className="mt-8 flex items-stretch gap-6 lg:mt-10">
              <Reveal
                delay={0.36}
                className="w-full max-w-2xl min-w-0 lg:max-w-none lg:flex-1"
              >
                <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0f10] shadow-[0_24px_80px_-32px_rgba(0,0,0,0.9)]">
                  {/* Logo-blue wash, masked so it fades out before the composer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_90%_at_0%_0%,rgba(66,142,242,0.24)_0%,rgba(91,175,251,0.10)_38%,transparent_70%)] [mask-image:linear-gradient(to_bottom,black_0%,transparent_85%)]"
                  />
                  {/* Faint second wash rising from the composer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(80%_120%_at_50%_100%,rgba(66,142,242,0.16)_0%,transparent_70%)] [mask-image:linear-gradient(to_top,black_0%,transparent_85%)]"
                  />

                  {/* Thread header */}
                  <div className="relative flex items-center gap-2.5 border-b border-white/[0.06] px-4 py-3">
                    <MessageSquare
                      size={15}
                      className="shrink-0 text-[#8a8f98]"
                    />
                    <span className="text-sm font-semibold text-[#f7f8f8]">
                      Connect
                    </span>
                    <span className="text-sm text-[#8a8f98]">#readme</span>
                    <MoreHorizontal
                      size={16}
                      className="ml-auto shrink-0 text-[#8a8f98]"
                    />
                  </div>

                  {/* Thread message */}
                  <div className="relative px-4 py-4">
                    <div className="flex gap-3">
                      <Image
                        src="/mascot-bust.png"
                        alt=""
                        width={72}
                        height={86}
                        className="h-9 w-9 shrink-0 rounded-md bg-white/5 object-contain"
                      />
                      <div className="min-w-0">
                        <p className="text-sm">
                          <span className="font-semibold text-[#f7f8f8]">
                            DaemonDoc
                          </span>{" "}
                          <span className="text-[#6b6f76]">just now</span>
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#c9ccd1]">
                          Paste a repository URL and I&apos;ll write its README,
                          then keep it in sync on every push.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Composer */}
                  <div className="relative m-3 mt-0 rounded-xl border border-[#428EF2]/20 bg-[#161718] p-3 shadow-[0_0_0_1px_rgba(66,142,242,0.08),0_18px_50px_-24px_rgba(66,142,242,0.45)]">
                    <div className="flex items-center gap-1.5 overflow-hidden text-sm">
                      <span className="shrink-0 rounded bg-[#428EF2]/20 px-1.5 py-0.5 text-[13px] font-medium text-[#a9ccff]">
                        @DaemonDoc
                      </span>
                      <span className="truncate text-[#e7e8ea]">
                        github.com/your-org/your-repo
                      </span>
                      <span className="inline-block h-[1.1em] w-px shrink-0 animate-pulse bg-white/60" />
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-0.5 rounded-lg bg-white/[0.04] p-0.5"
                      >
                        {MODES.map(({ id, label, Icon }, i) => (
                          <span
                            key={id}
                            className={`flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-medium whitespace-nowrap ${
                              i === 0
                                ? "bg-white/10 text-[#f7f8f8]"
                                : "text-[#8a8f98]"
                            }`}
                          >
                            <Icon size={14} className="shrink-0" />
                            {label}
                          </span>
                        ))}
                      </div>

                      <a
                        href={`${APP_URL}/login`}
                        aria-label="Connect repository"
                        className="inline-flex h-8 shrink-0 items-center overflow-hidden rounded-lg bg-gradient-to-b from-[#5BAFFB] to-[#3D8FEC] text-white shadow-[0_6px_18px_-6px_rgba(66,142,242,0.8)] transition-[filter] hover:brightness-110"
                      >
                        <span className="flex h-full items-center px-2.5">
                          <Send size={14} />
                        </span>
                        <span className="h-4 w-px bg-white/25" />
                        <span className="flex h-full items-center px-1.5">
                          <ChevronDown size={14} />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.48} className="hidden w-80 shrink-0 lg:block">
                <ReadmeAgentCard />
              </Reveal>
            </div>
          </div>

          {/* Product shot. Its top is already on screen at first load, so it
              animates on mount: waiting for a scroll would leave a hole. */}
          <Reveal immediate delay={0.5} blur={6} y={40} className="relative">
            <CornerShadow side="left" />
            <CornerShadow side="right" />
            {/* Only a hairline contact shadow: the floor under the shot stays
                lit, and the depth comes from the corner shadows. */}
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#141516] shadow-[0_1px_2px_rgba(0,0,0,0.45)] sm:rounded-xl">
              {/* Served as is: lossy re-encoding bands the close charcoal
                  shades. */}
              <Image
                src="/repositories-preview.png"
                alt="DaemonDoc repositories dashboard with AI-powered README updates"
                width={2400}
                height={1280}
                priority
                unoptimized
                className="shot-dark block h-auto w-full"
              />
              {/* Same shot rendered in the light palette; CSS shows one. */}
              <Image
                src="/repositories-preview-light.png"
                alt="DaemonDoc repositories dashboard with AI-powered README updates"
                width={2400}
                height={1280}
                unoptimized
                className="shot-light h-auto w-full"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0b0c0d] py-12 sm:py-16">
        <div className={SECTION_X}>
          <Reveal delay={0.08}>
            <ul
              aria-label="Supported technologies"
              className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6"
            >
              {TECH_LOGOS.map((tech) => (
                <li
                  key={tech.id}
                  className="flex items-center gap-2.5 font-medium text-[#f7f8f8]"
                >
                  {/* Decorative: the copy already names the capability. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tech.logo}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                  {tech.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.16}
            className="mt-9 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/10 pt-5"
          >
            <p className="max-w-xl text-sm leading-relaxed text-slate-300">
              DaemonDoc reads your repository, writes the README, and patches
              only the sections your code actually changed.
            </p>
            <a
              href="#features"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-200 transition-colors hover:text-white hover:underline"
            >
              View capabilities
              <ArrowRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
