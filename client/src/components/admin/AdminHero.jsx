import React from "react";
import { motion } from "framer-motion";

const AdminHero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-10"
    >
      <div className="rounded-panel-lg shadow-raised sm:rounded-panel-lg border-border bg-card/85 overflow-hidden border p-6 backdrop-blur-sm sm:p-8">
        <div className="flex flex-col gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="h-1 w-8 rounded-full bg-blue-600" />
              <span className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.3em] uppercase">
                Admin System
              </span>
            </div>
            <h1 className="text-foreground mb-3 text-[clamp(1.5rem,8vw,1.875rem)] leading-none font-black tracking-tighter whitespace-nowrap uppercase sm:text-5xl">
              Control Center
            </h1>
            <p className="text-muted-foreground max-w-2xl text-sm font-medium tracking-tight sm:text-base">
              Review platform health first, then launch audience updates from a
              dedicated broadcast workspace.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminHero;
