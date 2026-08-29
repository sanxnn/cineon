"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Filter } from "lucide-react";
import { Select } from "@/components/ui/select";

interface Props {
  genres: { id: number; name: string }[];
  sortOptions: { value: string; label: string }[];
  currentSort: string;
  currentGenre?: string;
  currentYear?: string;
  currentPage: number;
  totalPages: number;
}

export function MoviesFilters({
  genres,
  sortOptions,
  currentSort,
  currentGenre,
  currentYear,
  currentPage,
  totalPages,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "" && value !== defaultFor(key)) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    if (key !== "page") params.delete("page");
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}` as any);
    });
  };

  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
        <Filter className="h-4 w-4" />
        Filters:
      </div>

      <Select
        aria-label="Sort"
        value={currentSort}
        onChange={(e) => updateParam("sort", e.target.value)}
        options={sortOptions}
        disabled={isPending}
      />

      <Select
        aria-label="Genre"
        value={currentGenre ?? ""}
        onChange={(e) => updateParam("genre", e.target.value || null)}
        options={[{ value: "", label: "All genres" }, ...genres.map((g) => ({ value: String(g.id), label: g.name }))]}
        disabled={isPending}
      />

      <input
        type="number"
        placeholder="Year"
        min={1900}
        max={2099}
        value={currentYear ?? ""}
        onChange={(e) => updateParam("year", e.target.value || null)}
        disabled={isPending}
        className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text-primary)] outline-none transition-colors focus:border-[var(--color-accent)] disabled:opacity-50"
      />

      {isPending && (
        <span className="text-xs text-[var(--color-text-muted)]">Updating…</span>
      )}
      {!isPending && currentPage > 1 && totalPages > 1 && (
        <span className="text-xs text-[var(--color-text-muted)]">Page {currentPage} of {totalPages}</span>
      )}
    </div>
  );
}

function defaultFor(key: string): string {
  if (key === "sort") return "popularity.desc";
  return "";
}
