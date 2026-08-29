import Image from "next/image";
import { User } from "lucide-react";
import { tmdbImage } from "@/lib/tmdb-images";

interface CastCardProps {
  id: number;
  name: string;
  character?: string;
  profilePath: string | null;
}

export function CastCard({ name, character, profilePath }: CastCardProps) {
  const photo = tmdbImage.profile(profilePath, 185);

  return (
    <div className="flex w-32 flex-shrink-0 flex-col gap-2 sm:w-36">
      <div className="relative aspect-[2/3] overflow-hidden rounded-md bg-[var(--color-surface)]">
        {photo ? (
          <Image src={photo} alt={name} fill className="object-cover" sizes="160px" />
        ) : (
          <div className="flex h-full items-center justify-center text-[var(--color-text-muted)]">
            <User className="h-8 w-8 opacity-30" />
          </div>
        )}
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-[var(--color-text-primary)]">{name}</p>
        {character && (
          <p className="mt-0.5 truncate text-[11px] text-[var(--color-text-muted)]">{character}</p>
        )}
      </div>
    </div>
  );
}
