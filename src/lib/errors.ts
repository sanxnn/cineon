// Lightweight custom error classes so callers can branch on known error
// kinds (e.g. not-found vs API error) without parsing error strings.
export class NotFoundError extends Error {
  constructor(message = "Not found") {
    super(message);
    this.name = "NotFoundError";
  }
}

export class TmdbError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "TmdbError";
  }
}
