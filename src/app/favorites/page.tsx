import { Metadata } from "next";
import { Bookmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Favorites",
  description: "Your saved movies and TV shows.",
};

export default function FavoritesPage() {
  return (
    <div className="mx-auto flex max-w-screen-2xl flex-col items-center justify-center gap-4 px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-surface)]">
        <Bookmark className="h-7 w-7 text-[var(--color-text-muted)]" />
      </div>
      <div>
        <h1 className="text-xl font-semibold">Favorites</h1>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Sign in to save movies and TV shows to your favorites.
        </p>
      </div>
    </div>
  );
}
