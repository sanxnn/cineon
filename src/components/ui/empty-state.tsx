/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { Film } from "lucide-react";

interface EmptyStateProps {
  title: string;
  message?: string;
  actionHref?: string;
  actionLabel?: string;
  icon?: "film" | "search";
}

export function EmptyState({ title, message, actionHref, actionLabel, icon = "film" }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface)]">
        {icon === "search" ? (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-text-muted)]">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        ) : (
          <Film className="h-7 w-7 text-[var(--color-text-muted)]" />
        )}
      </div>
      <div>
        <h1 className="text-xl font-semibold">{title}</h1>
        {message && <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{message}</p>}
      </div>
      {actionHref && actionLabel && (
        <Link
          href={actionHref as any}
          className="rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
