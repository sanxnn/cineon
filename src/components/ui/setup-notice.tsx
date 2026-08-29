export function SetupNotice() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-24">
      <div className="w-full max-w-md space-y-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)]/10">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <h1 className="text-xl font-semibold">TMDB API Key Required</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Add your TMDB API key to <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-xs">.env</code> to get started.
        </p>
        <pre className="rounded bg-black/40 p-3 text-left text-xs text-[var(--color-text-muted)] overflow-x-auto">
{`TMDB_API_KEY=your_api_key_here`}
        </pre>
        <p className="text-xs text-[var(--color-text-muted)]">
          Get a free key at{" "}
          <a
            href="https://www.themoviedb.org/settings/api"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-accent)] hover:underline"
          >
            themoviedb.org
          </a>
        </p>
      </div>
    </div>
  );
}
