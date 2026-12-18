import React from "react";
import {
  BarChart3,
  AlertCircle,
  RefreshCw,
  Activity,
  CheckCircle2,
  XCircle,
  SkipForward,
} from "lucide-react";
import { motion } from "framer-motion";
import CountUpNumber from "./CountUpNumber";
import { fadeUpVariant, formatAnalyticsTimestamp } from "./adminUtils";
import { ThinkingOrb } from "@/components/ui/thinking-orb";

const STATUS_CONFIG = {
  success: {
    label: "Success",
    color: "text-blue-700 dark:text-blue-300",
    bg: "bg-blue-50 dark:bg-blue-950",
    border: "border-blue-100 dark:border-blue-950",
    glow: "shadow-[0_0_12px_-2px_rgba(29,78,216,0.16)]",
    icon: <CheckCircle2 size={14} />,
  },
  failed: {
    label: "Failed",
    color: "text-rose-600 dark:text-rose-300",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    glow: "shadow-[0_0_12px_-2px_rgba(244,63,94,0.3)]",
    icon: <XCircle size={14} />,
  },
  ongoing: {
    label: "In progress",
    color: "text-sky-700 dark:text-sky-300",
    bg: "bg-sky-50 dark:bg-sky-950",
    border: "border-sky-100 dark:border-sky-950",
    glow: "shadow-[0_0_12px_-2px_rgba(14,165,233,0.2)]",
    icon: (
      <ThinkingOrb
        preset="working"
        showLabel={false}
        tone="ghost"
        size="sm"
        className="h-auto p-0 text-current [--orb-size:0.875rem]"
      />
    ),
  },
  skipped: {
    label: "Skipped",
    color: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-50 dark:bg-amber-950",
    border: "border-amber-100 dark:border-amber-950",
    glow: "shadow-[0_0_12px_-2px_rgba(217,119,6,0.18)]",
    icon: <SkipForward size={14} />,
  },
};

const AdminAnalyticsSection = ({
  analyticsOverview,
  analyticsBreakdown,
  analyticsActivity,
  analyticsTopRepos,
  analyticsStats,
  isAnalyticsLoading,
  analyticsError,
  recentLogsData,
  isAnalyticsRefreshing,
  onRefresh,
  shouldReduceMotion,
}) => {
  const safeStats = Array.isArray(analyticsStats) ? analyticsStats : [];
  const safeActivity = Array.isArray(analyticsActivity)
    ? analyticsActivity
    : [];
  const safeTopRepos = Array.isArray(analyticsTopRepos)
    ? analyticsTopRepos
    : [];
  const recentLogs = Array.isArray(recentLogsData) ? recentLogsData : [];

  return (
    <section className="mb-8">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.28em] uppercase">
            Section 01
          </p>
          <h2 className="text-foreground mt-2 text-2xl font-black tracking-tight uppercase sm:text-3xl">
            Analytics
          </h2>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          className="border-border bg-card text-muted-foreground inline-flex w-fit items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold tracking-[0.2em] uppercase transition-all hover:border-blue-200 hover:text-blue-600"
        >
          {isAnalyticsRefreshing ? (
            <ThinkingOrb
              preset="working"
              showLabel={false}
              tone="ghost"
              size="sm"
              className="h-auto p-0 text-current [--orb-size:0.875rem]"
            />
          ) : (
            <RefreshCw size={14} />
          )}
          Refresh
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05 }}
        className="rounded-panel-lg shadow-raised border-border bg-card/90 overflow-hidden border p-6 sm:p-8"
      >
        <div className="border-border mb-8 flex flex-col gap-5 border-b border-dashed pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-sky-600 sm:size-16 dark:border-sky-950 dark:bg-sky-950 dark:text-sky-300">
              <BarChart3 className="size-6 sm:size-8" strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.28em] uppercase">
                System Analytics
              </p>
              <h3 className="text-foreground mt-2 text-lg font-black tracking-tight whitespace-nowrap uppercase sm:text-2xl">
                Platform Health
              </h3>
              <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">
                Live operational insight across repository automation, run
                reliability, and current activity trends.
              </p>
            </div>
          </div>
          <div className="bg-muted text-muted-foreground inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-[10px] font-black tracking-[0.22em] uppercase">
            Latest Activity
            <span className="text-foreground">
              {formatAnalyticsTimestamp(analyticsOverview?.latestActivityAt)}
            </span>
          </div>
        </div>

        {isAnalyticsLoading ? (
          <div className="rounded-panel border-border bg-muted/70 flex min-h-[320px] flex-1 flex-col items-center justify-center gap-4 border border-dashed px-6 py-10 text-center">
            <ThinkingOrb preset="searching" label="Loading analytics" />
            <p className="text-muted-foreground text-sm">
              Aggregating repository activity and admin metrics.
            </p>
          </div>
        ) : analyticsError ? (
          <div className="rounded-panel flex min-h-[320px] flex-1 flex-col justify-between border border-rose-100 bg-rose-50/60 p-5 dark:border-rose-950 dark:bg-rose-950">
            <div>
              <div className="bg-card mb-4 flex h-11 w-11 items-center justify-center rounded-2xl text-rose-500">
                <AlertCircle size={22} />
              </div>
              <p className="font-mono text-[10px] font-black tracking-[0.24em] text-rose-500 uppercase">
                Analytics Error
              </p>
              <p className="mt-3 text-sm leading-relaxed text-rose-700 dark:text-rose-300">
                {analyticsError}
              </p>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold tracking-[0.2em] text-white uppercase transition-all hover:bg-rose-700"
            >
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.04,
                },
              },
            }}
            className="grid gap-5 xl:grid-cols-[1.35fr_0.85fr]"
          >
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {safeStats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    variants={fadeUpVariant}
                    className="rounded-tile border-border from-card to-muted/70 border bg-linear-to-b p-4"
                  >
                    <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                      {stat.label}
                    </p>
                    <p className={`mt-2 text-2xl font-black ${stat.tone}`}>
                      <CountUpNumber value={stat.value} suffix={stat.suffix} />
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                variants={fadeUpVariant}
                className="rounded-panel border-border via-card to-card border bg-linear-to-r from-blue-50/80 p-4 sm:p-5 dark:from-blue-950"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {
                            boxShadow: [
                              "0 8px 20px -12px rgba(59,130,246,0.20)",
                              "0 10px 24px -12px rgba(59,130,246,0.28)",
                              "0 8px 20px -12px rgba(59,130,246,0.20)",
                            ],
                          }
                    }
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            repeat: Infinity,
                            duration: 4.2,
                            ease: "easeInOut",
                          }
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200"
                  >
                    <Activity size={18} />
                  </motion.div>
                  <div>
                    <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                      Live Pulse
                    </p>
                    <p className="text-foreground text-lg font-black">
                      <CountUpNumber
                        value={analyticsOverview?.logsInLast24Hours || 0}
                      />{" "}
                      events in the last 24h
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    {
                      label: "Success",
                      value: analyticsBreakdown?.success || 0,
                      className:
                        "bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300",
                    },
                    {
                      label: "Failed",
                      value: analyticsBreakdown?.failed || 0,
                      className:
                        "bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-300",
                    },
                    {
                      label: "Skipped",
                      value: analyticsBreakdown?.skipped || 0,
                      className:
                        "bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300",
                    },
                    {
                      label: "Live",
                      value: analyticsOverview?.liveJobs || 0,
                      className:
                        "bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300",
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : 0.12 + index * 0.04,
                        duration: shouldReduceMotion ? 0 : 0.24,
                      }}
                      className={`rounded-2xl px-3 py-3 ${item.className}`}
                    >
                      <p className="font-mono text-[10px] font-black tracking-[0.2em] uppercase opacity-70">
                        {item.label}
                      </p>
                      <p className="mt-1 text-lg font-black">
                        <CountUpNumber value={item.value} />
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                variants={fadeUpVariant}
                className="rounded-panel border-border bg-card border p-4 sm:p-5"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                      Weekly Activity
                    </p>
                    <p className="text-muted-foreground text-sm font-semibold">
                      Total log volume over the last 7 days
                    </p>
                  </div>
                  <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 text-[10px] font-black tracking-[0.2em] uppercase">
                    7 days
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {safeActivity.map((day, index) => {
                    const height = Math.max(day.total * 16, 14);
                    return (
                      <motion.div
                        key={day.date}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: shouldReduceMotion ? 0 : 0.04 + index * 0.03,
                          duration: shouldReduceMotion ? 0 : 0.24,
                        }}
                        className="flex flex-col items-center gap-2"
                      >
                        <div className="bg-muted flex h-28 w-full items-end rounded-2xl px-2 py-2">
                          <motion.div
                            className="w-full rounded-xl bg-linear-to-t from-blue-600 to-sky-400"
                            initial={{ height: "0%" }}
                            animate={{
                              height: `${Math.min(height, 100)}%`,
                            }}
                            transition={{
                              delay: shouldReduceMotion
                                ? 0
                                : 0.08 + index * 0.04,
                              duration: shouldReduceMotion ? 0 : 0.4,
                              ease: [0.2, 0.8, 0.2, 1],
                            }}
                          />
                        </div>
                        <div className="text-center">
                          <p className="text-foreground text-xs font-black uppercase">
                            <CountUpNumber value={day.total} duration={800} />
                          </p>
                          <p className="text-muted-foreground font-mono text-[10px] font-bold tracking-[0.16em] uppercase">
                            {day.label}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                variants={fadeUpVariant}
                className="rounded-panel border-border bg-card border px-4 py-5 sm:p-6"
              >
                <div className="flex flex-col gap-2">
                  <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                    Recent Repository Activity
                  </p>
                  <p className="text-muted-foreground text-sm font-semibold">
                    {recentLogs.length} recent log entries
                  </p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.24 }}
                  className="border-border bg-muted/80 mt-4 space-y-3 rounded-2xl border p-3"
                >
                  {recentLogs.length === 0 ? (
                    <div className="border-border bg-card text-muted-foreground flex items-center gap-3 rounded-2xl border border-dashed px-4 py-6 text-sm">
                      <AlertCircle size={18} />
                      No recent activity has been recorded.
                    </div>
                  ) : (
                    recentLogs.map((log, index) =>
                      (() => {
                        const statusCfg =
                          STATUS_CONFIG[log.status] || STATUS_CONFIG.ongoing;

                        return (
                          <div
                            key={`${log._id || log.timestamp || log.repoName || "log"}-${index}`}
                            className="border-border bg-card flex items-center justify-between rounded-xl border px-3 py-2"
                          >
                            <div className="flex flex-col">
                              <p className="text-foreground truncate text-sm font-semibold">
                                {log.repoName || "Unknown repository"}
                              </p>
                              <p className="text-muted-foreground text-xs">
                                {log.repoOwner ? `by ${log.repoOwner}` : ""}
                              </p>
                              <p className="text-xs text-neutral-400">
                                {formatAnalyticsTimestamp(
                                  log.updatedAt || log.timestamp,
                                )}
                              </p>
                            </div>
                            <div className="flex flex-col items-center justify-center gap-1">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-bold uppercase drop-shadow-2xl text-shadow-2xs ${statusCfg.bg} ${statusCfg.border} ${statusCfg.color} ${statusCfg.glow}`}
                              >
                                {statusCfg.icon}
                                {statusCfg.label}
                              </span>
                            </div>
                          </div>
                        );
                      })(),
                    )
                  )}
                </motion.div>
              </motion.div>
            </div>

            <div className="space-y-5">
              <motion.div
                variants={fadeUpVariant}
                className="rounded-panel border-border bg-muted/80 border p-4 sm:p-5"
              >
                <div className="mb-4">
                  <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                    Top Repositories
                  </p>
                  <p className="text-muted-foreground mt-2 text-sm font-semibold">
                    Most active repos by automation events
                  </p>
                </div>

                <div className="space-y-3">
                  {safeTopRepos.length === 0 ? (
                    <div className="border-border bg-card text-muted-foreground rounded-2xl border border-dashed px-4 py-6 text-sm">
                      No repository activity has been recorded yet.
                    </div>
                  ) : (
                    safeTopRepos.map((repo, index) => (
                      <motion.div
                        key={`${repo.repoOwner}-${repo.repoName}`}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: shouldReduceMotion ? 0 : 0.08 + index * 0.04,
                          duration: shouldReduceMotion ? 0 : 0.22,
                        }}
                        className="border-border bg-card flex items-center justify-between gap-4 rounded-2xl border px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="text-foreground truncate text-sm font-black tracking-tight uppercase">
                            {repo.repoName}
                          </p>
                          <p className="text-muted-foreground truncate font-mono text-[10px] font-bold tracking-[0.18em] uppercase">
                            {repo.repoOwner || "unknown owner"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-black text-blue-700 dark:text-blue-300">
                            <CountUpNumber value={repo.count} duration={850} />
                          </p>
                          <p className="text-muted-foreground text-xs">
                            {formatAnalyticsTimestamp(repo.lastEventAt)}
                          </p>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </motion.div>

              <motion.div
                variants={fadeUpVariant}
                className="rounded-panel border-border from-muted to-card border bg-linear-to-b p-4 sm:p-5"
              >
                <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.24em] uppercase">
                  Reliability Notes
                </p>
                <div className="mt-4 space-y-3">
                  {[
                    {
                      label: "Current queue",
                      value: `${analyticsOverview?.liveJobs || 0} live jobs`,
                    },
                    {
                      label: "Run health",
                      value: `${analyticsOverview?.successRate || 0}% success rate`,
                    },
                    {
                      label: "Recent pace",
                      value: `${analyticsOverview?.logsInLast24Hours || 0} events in 24h`,
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : 0.08 + index * 0.04,
                        duration: shouldReduceMotion ? 0 : 0.22,
                      }}
                      className="border-border bg-card rounded-2xl border px-4 py-3"
                    >
                      <p className="text-muted-foreground font-mono text-[10px] font-black tracking-[0.18em] uppercase">
                        {item.label}
                      </p>
                      <p className="text-foreground mt-1 text-sm font-semibold">
                        {item.value}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

export default AdminAnalyticsSection;
