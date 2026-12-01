import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "./(landing)/_components/Footer";
import LandingNavigation from "./(landing)/_components/LandingNavigation";
import MissingPath from "./(landing)/_components/MissingPath";
import Reveal from "./(landing)/_components/Reveal";

export const metadata: Metadata = {
  title: "Page not found - DaemonDoc",
};

const DIGIT =
  "font-display text-[7rem] leading-none font-medium tracking-[-0.06em] text-[#f7f8f8] sm:text-[11rem]";

export default function NotFound() {
  return (
    <>
      <LandingNavigation />
      <main className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#08090a] px-6 pt-28 pb-20 text-center">
        {/* A soft logo-blue pool behind the mascot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] left-1/2 -z-10 h-[26rem] w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(66,142,242,0.16),transparent)] blur-2xl"
        />

        {/* 404, with the mascot standing in for the zero */}
        <Reveal immediate y={32} blur={10} duration={1.1}>
          <div
            role="img"
            aria-label="Error 404"
            className="flex items-center justify-center gap-2 sm:gap-5"
          >
            <span aria-hidden="true" className={DIGIT}>
              4
            </span>
            <Image
              src="/mascot-full.png"
              alt=""
              width={364}
              height={480}
              priority
              className="animate-float-slow h-28 w-auto sm:h-44"
            />
            <span aria-hidden="true" className={DIGIT}>
              4
            </span>
          </div>
        </Reveal>

        <Reveal
          immediate
          delay={0.12}
          className="mt-8 flex w-full flex-col items-center"
        >
          <h1 className="font-display text-3xl font-medium text-[#f7f8f8] sm:text-4xl">
            This page doesn&apos;t exist
          </h1>
          <p className="mt-4 mb-7 max-w-md text-[15px] leading-relaxed text-[#8a8f98]">
            The link may be old, or the address may have a typo.
          </p>
          <MissingPath />
        </Reveal>

        <Reveal
          immediate
          delay={0.24}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-full bg-[#e5e5e6] px-5 text-sm font-medium text-[#08090a] transition-colors hover:bg-white"
          >
            Back to home
          </Link>
          <Link
            href="/solutions"
            className="group inline-flex h-10 items-center gap-2 rounded-full border border-white/10 px-5 text-sm font-medium text-[#d0d6e0] transition-colors hover:bg-white/[0.06]"
          >
            See solutions
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
