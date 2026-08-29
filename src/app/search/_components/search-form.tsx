"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRouter, usePathname } from "next/navigation";
import { useRef } from "react";
import { Search, X } from "lucide-react";

interface Props {
  initialQuery: string;
}

export function SearchForm({ initialQuery }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = inputRef.current?.value.trim() ?? "";
    if (q) {
      router.push(`${pathname}?q=${encodeURIComponent(q)}` as any);
    }
  };

  const handleClear = () => {
    if (inputRef.current) inputRef.current.value = "";
    router.push(pathname as any);
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-text-muted)]" />
        <input
          ref={inputRef}
          type="search"
          name="q"
          defaultValue={initialQuery}
          placeholder="Search movies, TV shows…"
          autoFocus
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] py-3 pl-10 pr-10 text-base text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] outline-none transition-colors focus:border-[var(--color-accent)]"
        />
        {initialQuery && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <button
        type="submit"
        className="rounded-lg bg-[var(--color-accent)] px-5 py-3 font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
      >
        Search
      </button>
    </form>
  );
}
