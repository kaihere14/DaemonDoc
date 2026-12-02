import { SECTION_X, SECTION_Y } from "@/app/(landing)/_lib/section";
import Reveal from "./Reveal";
import { PushBlocks, ReadmePages, RepoStack } from "./StepFigures";

const STEPS = [
  {
    Figure: RepoStack,
    title: "Connect Repo",
    desc: "Link your GitHub repository once. DaemonDoc takes it from there.",
  },
  {
    Figure: PushBlocks,
    title: "Push Code",
    desc: "Keep coding and committing as usual. Every push is picked up.",
  },
  {
    Figure: ReadmePages,
    title: "README Updates",
    desc: "DaemonDoc updates only the sections your code actually changed.",
  },
];

export default function Steps() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="hero-steps"
      className={`bg-[#08090a] ${SECTION_Y}`}
    >
      <div className={SECTION_X}>
        <h2 id="hero-steps" className="sr-only">
          How DaemonDoc works
        </h2>
        <ol className="grid divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STEPS.map(({ Figure, title, desc }, index) => (
            <li
              key={title}
              className="py-10 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0 lg:px-8"
            >
              <Reveal delay={index * 0.08} className="flex h-full flex-col">
                <p
                  aria-hidden="true"
                  className="font-mono text-[11px] text-[#4f535a]"
                >
                  FIG 0.{index + 1}
                </p>
                <div className="grid flex-1 place-items-center py-6 lg:py-10">
                  <Figure />
                </div>
                <h3 className="text-[15px] font-semibold text-[#e2e4e9]">
                  {title}
                </h3>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-[#8a8f98]">
                  {desc}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
