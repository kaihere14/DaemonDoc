import {
  BarChart3,
  CheckCircle2,
  Circle,
  MoreHorizontal,
  Plus,
  RefreshCw,
  SkipForward,
} from "lucide-react";
import PushThread from "./PushThread";

const PROVIDERS = {
  Gemini: "#5b8def",
  Sarvam: "#c9a54a",
  Groq: "#e07a5f",
};

/** The job board behind the thread: one column per run status. */
const COLUMNS: {
  title: string;
  icon: React.ReactNode;
  cards: {
    repo: string;
    title: string;
    provider: keyof typeof PROVIDERS;
    time: string;
  }[];
}[] = [
  {
    title: "Queued",
    icon: <Circle size={15} className="text-[#8a8f98]" />,
    cards: [
      {
        repo: "daemondoc/docs",
        title: "Targeted Section Patch",
        provider: "Gemini",
        time: "now",
      },
      {
        repo: "daemondoc/server",
        title: "README Cleanup",
        provider: "Groq",
        time: "now",
      },
      {
        repo: "daemondoc/client",
        title: "Full README Rewrite",
        provider: "Gemini",
        time: "1m ago",
      },
      {
        repo: "daemondoc/seo-client",
        title: "README Cleanup",
        provider: "Sarvam",
        time: "1m ago",
      },
    ],
  },
  {
    title: "In Progress",
    icon: <RefreshCw size={15} className="animate-spin text-[#c9a54a]" />,
    cards: [
      {
        repo: "daemondoc/client",
        title: "README Cleanup",
        provider: "Sarvam",
        time: "28m ago",
      },
      {
        repo: "daemondoc/server",
        title: "Targeted Section Patch",
        provider: "Gemini",
        time: "30m ago",
      },
      {
        repo: "daemondoc/docs",
        title: "Full README Rewrite",
        provider: "Gemini",
        time: "34m ago",
      },
    ],
  },
  {
    title: "Success",
    icon: <CheckCircle2 size={15} className="text-[#5b8def]" />,
    cards: [
      {
        repo: "daemondoc/server",
        title: "Full README Rewrite",
        provider: "Gemini",
        time: "2m ago",
      },
      {
        repo: "daemondoc/seo-client",
        title: "Targeted Section Patch",
        provider: "Sarvam",
        time: "12m ago",
      },
      {
        repo: "daemondoc/client",
        title: "Targeted Section Patch",
        provider: "Gemini",
        time: "1h ago",
      },
    ],
  },
  {
    title: "Skipped",
    icon: <SkipForward size={15} className="text-[#c9814a]" />,
    cards: [
      {
        repo: "daemondoc/convex-server",
        title: "Full README Rewrite",
        provider: "Gemini",
        time: "1h ago",
      },
      {
        repo: "daemondoc/docs",
        title: "README Cleanup",
        provider: "Groq",
        time: "2h ago",
      },
    ],
  },
];

/**
 * A working push thread floating over the live job board. The board is only an
 * illustration, so it is hidden from screen readers.
 */
export default function FeatureStage() {
  return (
    <div className="relative md:h-[34rem]">
      {/* The board, fading out to the right and along the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 left-72 hidden overflow-hidden [mask-image:linear-gradient(to_right,black_55%,transparent_100%)] pt-10 md:block"
      >
        <div className="flex h-full border-t border-white/[0.06] [mask-image:linear-gradient(to_bottom,black_50%,transparent_98%)]">
          {COLUMNS.map((column) => (
            <div key={column.title} className="w-64 shrink-0 px-1.5">
              <div className="flex h-16 items-center gap-2.5 px-3 text-[13px]">
                {column.icon}
                <span className="font-semibold text-[#d0d6e0]">
                  {column.title}
                </span>
                <span className="text-[#62666d]">{column.cards.length}</span>
                <Plus size={14} className="ml-auto text-[#62666d]" />
                <MoreHorizontal size={14} className="text-[#62666d]" />
              </div>
              <div className="space-y-2.5">
                {column.cards.map((card) => (
                  <div
                    key={`${card.repo}-${card.title}`}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#62666d]">
                      <span className="truncate">{card.repo}</span>
                      <span className="shrink-0">{card.time}</span>
                    </div>
                    <p className="mt-2 truncate text-[13px] font-semibold text-[#a9afb9]">
                      {card.title}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5">
                      <span className="grid h-6 w-6 place-items-center rounded-full border border-white/[0.08] text-[#62666d]">
                        <BarChart3 size={11} />
                      </span>
                      <span className="flex h-6 items-center gap-1.5 rounded-full border border-white/[0.08] px-2.5 text-[11px] text-[#8a8f98]">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: PROVIDERS[card.provider] }}
                        />
                        {card.provider}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <PushThread />
    </div>
  );
}
