import { ArrowRight } from "lucide-react";
import Link from "next/link";
import SocialProof from "./SocialProof";
import TestimonialsGrid from "./TestimonialsGrid";
import {
  SECTION_HEAD_GAP,
  SECTION_X,
  SECTION_Y,
} from "@/app/(landing)/_lib/section";
import Reveal from "./Reveal";

const TESTIMONIALS = [
  {
    quote:
      "The level of technical understanding this engine displays for our complex backend architecture is unmatched. It generates documentation that perfectly captures our internal logic and API structures.",
    name: "Khushi",
    designation: "AI/ML Engineer",
    src: "/khushi.webp",
  },
  {
    quote:
      "DaemonDoc has completely transformed our development workflow. Keeping our documentation in sync with our code was always a nightmare until we integrated this engine. It's truly 'push once, sync forever'.",
    name: "Yash Bavadiya",
    designation: "Full Stack Developer",
    src: "/yash.webp",
  },
  {
    quote:
      "Finally, a documentation tool that respects enterprise security. Getting high-quality READMEs automatically while keeping our code protected is exactly what we needed for our internal developer portal.",
    name: "Gurudas Bhardwaj",
    designation: "Backend Developer",
    src: "/gurudwas.webp",
  },
  {
    quote:
      "As someone who juggles both frontend and backend, writing documentation always fell through the cracks. This tool handles it automatically and the output actually reflects how our APIs and components work together.",
    name: "Aakarsh",
    designation: "Full Stack Developer",
    src: "/aakarsh.webp",
  },
  {
    quote:
      "DaemonDoc is genuinely impressive. The UI is clean, the experience is smooth, and everything just works the way you'd expect it to. Would recommend it to any developer without hesitation.",
    name: "Shaswat Sharma",
    designation: "Software Developer",
    src: "/shaswat.webp",
  },
  {
    quote:
      "Tried DaemonDoc and it's honestly amazing. The UI is super clean, and the login page feels unreal and majestic. Everything is well-designed and smooth. Loved it so much that I'm considering using it for all my projects.",
    name: "Raghuraj Singh Rathore",
    designation: "Front End Developer",
    src: "/raghuraj.webp",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className={`border-t border-white/[0.08] bg-[#08090a] ${SECTION_Y}`}
    >
      <div className={SECTION_X}>
        {/* Heading on the left, the supporting line and link on the right. */}
        <Reveal
          className={`grid items-start gap-8 lg:grid-cols-2 lg:gap-16 ${SECTION_HEAD_GAP}`}
        >
          <h2
            id="testimonials-heading"
            className="font-display text-4xl font-medium text-[#f7f8f8] md:text-5xl lg:text-[3.5rem]"
          >
            Trusted by Developers <br className="hidden sm:inline" />
            Who Ship
          </h2>
          <div className="lg:pt-1">
            <p className="max-w-lg text-xl leading-snug text-[#d0d6e0] lg:text-2xl">
              See what engineers and developers are saying about DaemonDoc.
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

        <Reveal delay={0.1}>
          <SocialProof />
        </Reveal>

        <TestimonialsGrid testimonials={TESTIMONIALS} />
      </div>
    </section>
  );
}
