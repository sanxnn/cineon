export function CardSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <div className="aspect-[2/3] animate-pulse rounded-md bg-[var(--color-surface)]" />
          <div className="h-4 w-3/4 animate-pulse rounded bg-[var(--color-surface)]" />
          <div className="h-3 w-1/2 animate-pulse rounded bg-[var(--color-surface)]" />
        </div>
      ))}
    </div>
  );
}
