import "server-only"
import { cache } from "react"

export class GatewayError extends Error {
  constructor(status, retryAfter = null) {
    super("Metadata request failed")
    this.status = status
    this.retryAfter = retryAfter
  }
}

async function request(path, query, validate) {
  let base
  try {
    base = new URL(process.env.SANXNN_API_BASE_URL)
  } catch {
    throw new GatewayError(503)
  }
  const token = process.env.SANXNN_API_TOKEN
  if (!token || !["https:", "http:"].includes(base.protocol) || base.username || base.password) {
    throw new GatewayError(503)
  }
  const url = new URL("/v1/" + path, base.origin)
  url.search = new URLSearchParams(query).toString()
  const started = Date.now()
  let response
  try {
    response = await fetch(url, {
      headers: { Authorization: "Bearer " + token },
      redirect: "error",
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    })
    if (!response.ok) throw new GatewayError(response.status, response.headers.get("retry-after"))
    const data = await response.json()
    if (!validate(data)) throw new GatewayError(503)
    return data
  } catch (error) {
    const failure = error instanceof GatewayError ? error : new GatewayError(503)
    console.warn("gateway", { operation: path.replace(/\d+/g, ":id"), status: failure.status, duration: Date.now() - started, requestId: response?.headers.get("x-request-id") })
    throw failure
  }
}

const item = (value) => value && Number.isSafeInteger(value.id) && ["movie", "tv"].includes(value.media_type) && typeof value.title === "string"
const page = (value) => Array.isArray(value?.items) && value.items.every(item) && Number.isInteger(value.page) && typeof value.has_next === "boolean"
const genreList = (value) => Array.isArray(value) && value.every((genre) => Number.isInteger(genre?.id) && typeof genre.name === "string")
const seasonData = (value) => Number.isInteger(value?.season_number) && Array.isArray(value.episodes) &&
  value.episodes.every((episode) => Number.isInteger(episode?.episode_number) && typeof episode.title === "string")
const credits = (value) => Array.isArray(value?.cast) && value.cast.every((person) => typeof person?.name === "string")
const videos = (value) => Array.isArray(value) && value.every((video) => typeof video?.key === "string")

export const gateway = {
  trending: (kind) => request(kind + "/trending", {}, page),
  catalog: (kind, query) => request(kind, query, page),
  search: (query) => request("search", query, page),
  genres: (type) => request("genres", { type }, genreList),
  detail: cache((kind, id) => request(kind + "/" + id, {}, item)),
  season: cache((id, season) => request("tv/" + id + "/seasons/" + season, {}, seasonData)),
  credits: (kind, id) => request(kind + "/" + id + "/credits", {}, credits),
  videos: (kind, id) => request(kind + "/" + id + "/videos", {}, videos),
}
