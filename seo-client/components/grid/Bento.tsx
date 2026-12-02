import {
  ArrowRight,
  BrainIcon,
  GitBranch,
  SquareMousePointer,
} from "lucide-react";
import Link from "next/link";
import FeatureStage from "./FeatureStage";
import Reveal from "@/app/(landing)/_components/Reveal";
import {
  SECTION_HEAD_GAP,
  SECTION_X,
  SECTION_Y,
} from "@/app/(landing)/_lib/section";

const FEATURES = [
  {
    Icon: BrainIcon,
    title: "Provider Priority & Fallback",
    desc: "Gemini runs first with automatic key rotation across multiple API keys. If it's rate-limited or down, Sarvam AI steps in so your README run never stalls.",
  },
  {
    Icon: SquareMousePointer,
    title: "Watch Every Push, Live",
    desc: "Every push streams live job status straight to your dashboard over Convex no polling, no refreshing, just the run as it happens.",
  },
  {
    Icon: GitBranch,
    title: "One Webhook, Smart Generation",
    desc: "A push webhook decides the mode full rewrite, targeted section patch, or a background cleanup pass all run through the same BullMQ pipeline.",
  },
];

const Grid = () => {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className={`border-t border-white/[0.08] bg-[#08090a] ${SECTION_Y}`}
    >
      <div className={SECTION_X}>
        {/* Heading on the left, the supporting line and link on the right. */}
        <Reveal
          className={`grid items-start gap-8 lg:grid-cols-2 lg:gap-16 ${SECTION_HEAD_GAP}`}
        >
          <h2
            id="features-heading"
            className="font-display text-4xl font-medium text-[#f7f8f8] md:text-5xl lg:text-[3.5rem]"
          >
            One webhook. <br className="hidden sm:inline" />
            Docs that write themselves.
          </h2>
          <div className="lg:pt-1">
            <p className="max-w-lg text-xl leading-snug text-[#d0d6e0] lg:text-2xl">
              Every feature below runs off the same GitHub push webhook provider
              fallback, smart generation modes, and live job logs all stay in
              sync automatically.
            </p>
            <Link
              href="/solutions"
              className="group mt-8 inline-flex items-center gap-2 text-[15px] text-[#8a8f98] transition-colors hover:text-[#f7f8f8] lg:mt-12"
            >
              Learn more
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal blur={6} y={40}>
          <FeatureStage />
        </Reveal>

        <ul className="mt-16 grid divide-y divide-white/[0.08] border-t border-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0 lg:mt-24">
          {FEATURES.map(({ Icon, title, desc }, index) => (
            <li
              key={title}
              className="py-8 md:px-6 md:first:pl-0 md:last:pr-0 lg:px-8"
            >
              <Reveal delay={index * 0.08}>
                <h3 className="flex items-center gap-2.5 text-[15px] font-semibold text-[#e2e4e9]">
                  <Icon size={16} className="shrink-0 text-[#8a8f98]" />
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#8a8f98]">
                  {desc}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Grid;
