import React from "react";

const RepoCardSkeleton = () => (
  <div className="rounded-panel shadow-card sm:rounded-panel-lg border-border/80 bg-card/90 flex h-full flex-col overflow-hidden border p-4 backdrop-blur-xl sm:p-6">
    <div className="flex flex-col gap-3 sm:gap-4">
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3">
          <div className="bg-muted h-10 w-10 shrink-0 animate-pulse rounded-2xl sm:h-11 sm:w-11" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="bg-muted h-4 w-3/4 max-w-[140px] animate-pulse rounded-lg sm:h-5 sm:max-w-[160px]" />
            <div className="bg-muted h-3 w-full max-w-[200px] animate-pulse rounded sm:max-w-[220px]" />
          </div>
        </div>
        <div className="bg-muted h-[26px] w-[54px] shrink-0 animate-pulse rounded-full" />
      </div>

      <div className="flex items-center gap-2">
        <div className="bg-muted h-3 w-16 animate-pulse rounded" />
        <div className="bg-muted h-2 w-2 rounded-full" />
        <div className="bg-muted h-3 w-12 animate-pulse rounded" />
      </div>

      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        <div className="bg-muted h-7 w-20 animate-pulse rounded-xl sm:w-24" />
        <div className="flex items-center gap-2">
          <div className="bg-muted h-2 w-2 shrink-0 animate-pulse rounded-full" />
          <div className="bg-muted h-3 w-28 animate-pulse rounded sm:w-36" />
        </div>
      </div>
    </div>
  </div>
);

export default RepoCardSkeleton;
