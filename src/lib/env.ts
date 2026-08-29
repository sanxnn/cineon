// Centralized access to server-only environment variables.
// Importing this module from a client component throws at build time,
// which keeps secrets off the client.
import "server-only";

function read(name: string): string | undefined {
  const value = process.env[name];
  return value && value.length > 0 ? value : undefined;
}

export const env = {
  get tmdbApiKey() {
    return read("TMDB_API_KEY");
  },
};

export function isTmdbConfigured(): boolean {
  return Boolean(env.tmdbApiKey);
}
