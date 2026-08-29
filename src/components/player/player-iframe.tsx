"use client";

import { useState } from "react";

interface PlayerIframeProps {
  src: string;
  title: string;
}

export function PlayerIframe({ src, title }: PlayerIframeProps) {
  const [loading, setLoading] = useState(true);

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg border border-[var(--color-border)] bg-black"
      style={{ aspectRatio: "16 / 9" }}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-[var(--color-text-muted)]">
          <div className="flex items-center gap-3">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--color-text-muted)] border-t-transparent" />
            Loading player…
          </div>
        </div>
      )}
      {/* key forces a full remount when src changes — clean slate for the iframe */}
      <iframe
        key={src}
        src={src}
        title={title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        referrerPolicy="origin"
        onLoad={() => setLoading(false)}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
