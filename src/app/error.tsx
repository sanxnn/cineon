"use client";

import { useEffect } from "react";
import { EmptyState } from "@/components/ui/empty-state";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8">
      <EmptyState
        title="Something went wrong"
        message={error.message || "An unexpected error occurred."}
        actionHref="/"
        actionLabel="Go home"
      />
      <div className="flex justify-center">
        <button
          onClick={reset}
          className="text-sm text-[var(--color-text-secondary)] underline hover:text-[var(--color-accent)]"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
