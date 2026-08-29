/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { tmdb } from "@/lib/tmdb";
import { toSummary } from "@/lib/content";

export const revalidate = 1800; // 30 minutes

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";

  if (!query) {
    return NextResponse.json({ movies: [], tv: [], total: 0 });
  }

  try {
    const [movies, tv] = await Promise.all([
      tmdb.searchMovies(query).catch(() => null),
      tmdb.searchTv(query).catch(() => null),
    ]);

    return NextResponse.json({
      movies: movies?.results.map(toSummary) ?? [],
      tv: tv?.results.map(toSummary) ?? [],
      total: (movies?.results.length ?? 0) + (tv?.results.length ?? 0),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message ?? "Search failed" },
      { status: 500 }
    );
  }
}
