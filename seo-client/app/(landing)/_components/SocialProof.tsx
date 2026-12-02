import { Code2, Cloud, Zap, Boxes, Hexagon } from "lucide-react";

const COMPANIES = [
  { icon: Code2, name: "ACME Corp" },
  { icon: Cloud, name: "Nebula" },
  { icon: Zap, name: "FlashDev" },
  { icon: Boxes, name: "Stacker" },
  { icon: Hexagon, name: "Polymer" },
];

export default function SocialProof() {
  return (
    <div aria-label="Teams using DaemonDoc" role="group">
      <div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 lg:justify-between">
          {COMPANIES.map((c) => (
            <div
              key={c.name}
              className="font-display flex cursor-default items-center gap-1.5 text-lg font-bold text-[#62666d] transition-colors duration-300 hover:text-[#f7f8f8]"
            >
              <c.icon size={18} />
              {c.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
