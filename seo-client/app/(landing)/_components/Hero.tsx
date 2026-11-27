"use client";

import { useRef, useState } from "react";
import {
  Play,
  ArrowRight,
  Lock,
  Sparkles,
  ChevronRight,
  ChevronDown,
  FileText,
  GitPullRequest,
  MessageSquare,
  MoreHorizontal,
  Send,
} from "lucide-react";
import Image from "next/image";
import { SECTION_X } from "@/app/(landing)/_lib/section";
import Reveal from "./Reveal";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.daemondoc.online";

/** Languages the analyzer reads — shown as a static strip under the prompt card. */
const TECH_LOGOS = [
  {
    id: "java",
    label: "Java",
    bg: "#ffffff",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    id: "cpp",
    label: "C++",
    bg: "#00599c",
    logo: "https://cdn.simpleicons.org/cplusplus/ffffff",
  },
  {
    id: "go",
    label: "Go",
    bg: "#00acd7",
    logo: "https://cdn.simpleicons.org/go/ffffff",
  },
  {
    id: "js",
    label: "JavaScript",
    bg: "#ffffff",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    id: "ts",
    label: "TypeScript",
    bg: "#3178c6",
    logo: "https://cdn.simpleicons.org/typescript/ffffff",
  },
  {
    id: "react",
    label: "React",
    bg: "#20232a",
    logo: "https://cdn.simpleicons.org/react/61dafb",
  },
];

/** The two things DaemonDoc does with a repo, shown as labels on the mock. */
const MODES = [
  { id: "direct", label: "Direct", Icon: FileText },
  { id: "pr", label: "Pull Request", Icon: GitPullRequest },
] as const;

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleClick = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <main id="hero">
      {/* ── Flat black hero panel (matches the dark theme) ──────────────────── */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#08090a] pt-40 pb-40 lg:pt-48 lg:pb-52">

        <div className="relative w-full px-6 sm:px-10 lg:px-28">
          {/* Eyebrow, headline and prompt card come in one after another,
              ~0.12s apart, so the eye lands on each in reading order. */}
          <Reveal delay={0.1} y={28} blur={10} duration={1.2}>
            {/* Eyebrow pill */}
            <a
              href="#engine"
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/15 py-2 pr-2.5 pl-3 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25 sm:gap-3 sm:pr-3 sm:pl-4 sm:text-sm"
            >
              <Sparkles size={15} className="shrink-0 text-sky-200" />
              <span className="h-4 w-px shrink-0 bg-white/30" />
              <span className="truncate">
                Synced on every push
                <span className="hidden sm:inline"> — no manual edits</span>
              </span>
              <ChevronRight size={15} className="shrink-0 opacity-70" />
            </a>
          </Reveal>

          {/* Headline. Reference proportions: ~64px desktop, regular weight —
              the display face carries the line, no bold and no ornament. */}
          <Reveal delay={0.25} y={48} blur={12} duration={1.4}>
            <h1 className="font-display mt-8 max-w-4xl text-left text-[1.6rem] leading-[1.1] font-normal tracking-[-0.022em] text-[#f7f8f8] sm:mt-10 sm:text-[2.75rem] lg:text-[3.5rem]">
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
              </span>
              <br className="hidden md:inline" />
              to current docs in seconds.
            </h1>
          </Reveal>

          {/* Connect composer. Mirrors a Linear-style thread + composer: a
              message that explains the flow, then an input for the repo URL and
              a send control. The mock is inert; the only live control is the
              link into the app. */}
          <Reveal delay={0.36}>
            <div className="relative mt-14 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0f10] shadow-[0_24px_80px_-32px_rgba(0,0,0,0.9)]">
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
                <MessageSquare size={15} className="shrink-0 text-[#8a8f98]" />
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
        </div>
      </section>

      {/* ── Demo, in its own band below the photo ─────────────────────────── */}
      <section className={`relative pt-24 lg:pt-36 ${SECTION_X}`}>
        {/* A big surface: less blur than text, and a longer rise to match its
            size. */}
        <Reveal blur={6} y={40} className="relative mx-auto max-w-5xl">
          <div className="animate-pulse-slow absolute -inset-1 top-0 right-0 left-0 rounded-2xl bg-linear-to-r from-[#209BFF] to-[#54A1FD] opacity-20 blur" />

          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
            {/* Browser chrome */}
            <div className="flex items-center gap-4 border-b border-slate-200 bg-slate-100 px-4 py-3">
              <div className="flex shrink-0 gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-amber-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="flex flex-1 items-center justify-center gap-1 rounded-md bg-white py-1 pr-20 font-mono text-xs text-slate-400">
                <Lock size={10} className="shrink-0" />
                daemondoc.online
              </div>
            </div>

            {/* Video content */}
            {/* Reachable by keyboard: this is the only control for the demo
                video, so it needs a role, a tab stop and Enter/Space. */}
            <div
              role="button"
              tabIndex={0}
              aria-label={isPlaying ? "Pause demo video" : "Play demo video"}
              aria-pressed={isPlaying}
              className="relative aspect-video w-full cursor-pointer overflow-hidden bg-slate-900"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={handleClick}
              onKeyDown={handleKeyDown}
            >
              <video
                ref={videoRef}
                src="https://pub-e788e87cb08043ab80dcbe889ea20c84.r2.dev/uploads/6938711c1aafcfa552a1d8ef/0e27fe3948b7dddab65cd51143e7212f40ba6efaad7c1282d1527cbe3fde92fb%2B27"
                loop
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
              <Image
                src="/landing.png"
                alt="Demo thumbnail"
                fill
                className={`absolute inset-0 z-10 object-cover transition-opacity duration-300 ${isPlaying ? "opacity-0" : "opacity-100"}`}
              />
              <div
                className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/10 transition-opacity duration-300 ${isPlaying ? "opacity-0" : "opacity-100"}`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/20 shadow-lg backdrop-blur-md">
                  <Play
                    size={28}
                    className="ml-1 text-white"
                    fill="currentColor"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <p className="mx-auto mt-16 max-w-2xl text-center text-lg leading-relaxed font-light tracking-[-0.012em] text-slate-600 lg:mt-20">
            DaemonDoc reads your repository, writes the README, and patches only
            the sections your code actually changed.
          </p>
        </Reveal>

        {/* Language strip */}
        <Reveal
          delay={0.08}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="text-sm font-medium text-slate-500">
            Reads the whole repo:
          </span>
          {TECH_LOGOS.map((tech) => (
            <div
              key={tech.id}
              title={tech.label}
              className="flex h-9 w-9 items-center justify-center rounded-lg shadow-[var(--shadow-card)]"
              style={{ background: tech.bg }}
            >
              {/* Decorative: the copy already names the capability. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tech.logo}
                alt=""
                aria-hidden="true"
                width={20}
                height={20}
                className="h-5 w-5"
              />
            </div>
          ))}
        </Reveal>

        <Reveal
          delay={0.16}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#features"
            className="hover:text-primary flex items-center justify-center gap-1 rounded-xl px-6 py-3 font-medium text-slate-600 transition-colors"
          >
            View capabilities
            <ArrowRight size={16} />
          </a>
        </Reveal>
      </section>
    </main>
  );
}
