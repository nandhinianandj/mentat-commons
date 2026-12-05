import React from 'react';
import { Inbox } from 'lucide-react';

/**
 * Designed empty state following 8-point grid, single-accent restraint,
 * optical icon alignment, and clear recovery affordance.
 */
export default function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  actionHref,
  compact = false,
}) {
  return (
    <div
      className={`border border-dashed border-slate-800 rounded-2xl bg-slate-900/20 flex flex-col items-center justify-center text-center ${
        compact ? 'p-6 min-h-[200px]' : 'p-8 md:p-12 min-h-[280px]'
      }`}
    >
      <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 mb-4 shrink-0">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>

      <h3 className="text-base font-semibold text-slate-100 leading-6">
        {title}
      </h3>

      {description && (
        <p className="text-sm text-slate-400 max-w-md mt-2 leading-relaxed">
          {description}
        </p>
      )}

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="btn-secondary text-sm mt-6"
        >
          {actionLabel}
        </button>
      )}

      {actionLabel && actionHref && !onAction && (
        <a href={actionHref} className="btn-secondary text-sm mt-6">
          {actionLabel}
        </a>
      )}
    </div>
  );
}
