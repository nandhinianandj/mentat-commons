import React from 'react';

/**
 * Reusable geometry-matched skeleton screens aligned to the 8-point grid.
 */
export function SkeletonLine({ className = 'h-4 w-full' }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-slate-800/60 rounded animate-pulse ${className}`}
    />
  );
}

export function SkeletonInlinePill({ width = 'w-40' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-8 ${width} rounded-lg bg-slate-900/80 border border-slate-800 animate-pulse align-middle`}
    />
  );
}

export function SkeletonCardGrid({ count = 4, columns = 'md:grid-cols-2' }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading content"
      className={`grid grid-cols-1 ${columns} gap-6`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="card bg-slate-900/30 border-slate-800/80 p-6 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <SkeletonLine className="h-3 w-24" />
            <SkeletonLine className="h-6 w-3/4" />
            <div className="space-y-2 pt-1">
              <SkeletonLine className="h-4 w-full" />
              <SkeletonLine className="h-4 w-5/6" />
              <SkeletonLine className="h-4 w-2/3" />
            </div>
          </div>
          <SkeletonLine className="h-10 w-full rounded-lg" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonAccordionList({ count = 5 }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading chapters"
      className="space-y-4"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="card bg-slate-900/30 border-slate-800/80 p-6 space-y-3"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-3 flex-1">
              <SkeletonLine className="h-5 w-40 rounded-md" />
              <SkeletonLine className="h-6 w-2/3" />
              <SkeletonLine className="h-4 w-5/6" />
            </div>
            <SkeletonLine className="h-5 w-5 rounded shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonDetailView() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading details"
      className="card bg-slate-900/30 border-slate-800/80 p-6 md:p-8 space-y-8"
    >
      <div className="space-y-3 pb-6 border-b border-slate-800">
        <SkeletonLine className="h-4 w-32" />
        <SkeletonLine className="h-8 w-2/3" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-950/40 border border-slate-800/60 p-4 rounded-xl space-y-3">
          <SkeletonLine className="h-4 w-28" />
          <SkeletonLine className="h-4 w-full" />
          <SkeletonLine className="h-4 w-4/5" />
        </div>
        <div className="bg-slate-950/40 border border-slate-800/60 p-4 rounded-xl space-y-3">
          <SkeletonLine className="h-4 w-28" />
          <SkeletonLine className="h-4 w-full" />
          <SkeletonLine className="h-4 w-4/5" />
        </div>
      </div>

      <div className="space-y-3">
        <SkeletonLine className="h-4 w-40" />
        <SkeletonLine className="h-24 w-full rounded-xl" />
      </div>
    </div>
  );
}

export function SkeletonSidebarIndex({ groups = 3, itemsPerGroup = 4 }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading index"
      className="space-y-6 py-2"
    >
      {Array.from({ length: groups }).map((_, gIdx) => (
        <div key={gIdx} className="space-y-2">
          <SkeletonLine className="h-3 w-28 mb-3" />
          {Array.from({ length: itemsPerGroup }).map((__, iIdx) => (
            <SkeletonLine key={iIdx} className="h-8 w-full rounded-lg" />
          ))}
        </div>
      ))}
    </div>
  );
}
