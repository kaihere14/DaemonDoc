import React from "react";
import { Send, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const AdminBroadcastSection = ({ onOpenComposer, sectionNumber = "02" }) => {
  return (
    <section>
      <div className="mb-4">
        <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.28em] uppercase">
          Section {sectionNumber}
        </p>
        <h2 className="text-foreground mt-2 text-2xl font-black tracking-tight uppercase sm:text-3xl">
          Broadcast
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-panel-lg shadow-raised border-border bg-card/90 overflow-hidden border p-6 sm:p-8"
      >
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 sm:h-16 sm:w-16 dark:border-blue-950 dark:bg-blue-950 dark:text-blue-300">
              <Send size={32} strokeWidth={1.5} />
            </div>
            <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.28em] uppercase">
              Broadcast Flow
            </p>
            <h3 className="text-foreground mt-3 text-2xl font-black tracking-tight uppercase sm:text-3xl">
              Send Product Updates
            </h3>
            <p className="text-muted-foreground mt-3 max-w-2xl text-sm leading-relaxed sm:text-base">
              Launch a polished feature announcement from a dedicated composer
              with audience selection, structured change blocks, and a final
              review pass before dispatch.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              "Select the exact audience before sending.",
              "Structure the update with intro, detail, and change blocks.",
              "Review delivery details before the queue is triggered.",
            ].map((line) => (
              <div
                key={line}
                className="rounded-tile border-border bg-muted/70 text-foreground border px-4 py-4 text-sm font-semibold"
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        <div className="border-border mt-8 flex flex-col gap-3 border-t border-dashed pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-sm font-medium">
            Open the composer when you’re ready to prepare the next
            announcement.
          </p>
          <button
            onClick={onOpenComposer}
            className="rounded-action bg-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold tracking-[0.16em] text-white uppercase shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-800"
          >
            Open Composer
            <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default AdminBroadcastSection;
