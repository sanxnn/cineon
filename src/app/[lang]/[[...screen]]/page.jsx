import Image from "next/image"
import { ArrowLeft, ArrowRight, Play } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { messages } from "../../../i18n/messages"
import { gateway } from "../../../lib/gateway"
import { artwork, detailHref, integer, watchHref } from "../../../lib/routes"
import { playbackSources } from "../../../lib/playback/providers.mjs"
import Player from "../../../components/player"
import { Retry } from "../../../components/controls"

const sorts = ["popularity.desc", "popularity.asc", "vote_average.desc"]
const kinds = ["movies", "tv"]

async function optional(task) {
  try {
    return { data: await task }
  } catch (error) {
    if (!Number.isInteger(error.status)) throw error
    return { error }
  }
}

function Status({ result, t }) {
  return <div className="status"><p role="status">{result.error ? t.unavailable : t.empty}</p>
    {result.error && <Retry label={t.retry} retryAfter={result.error.retryAfter} />}
  </div>
}

function Artwork({ url, className, priority = false, sizes = "(max-width: 600px) 45vw, 220px" }) {
  const src = artwork(url)
  return <div className={className}>{src && <Image src={src} alt="" fill unoptimized sizes={sizes} preload={priority} />}</div>
}

function Cards({ items, lang, t, shelf = false }) {
  return <ul className={shelf ? "cards shelf" : "cards"}>{items.map((item) => <li key={`${item.media_type}-${item.id}`}>
    <Link href={detailHref(lang, item)}>
      <Artwork url={item.poster_url} className="poster" />
      <span className="card-play" aria-hidden="true"><Play size={18} /></span>
      <span className="card-title">{item.title}</span>
      <small>{item.media_type === "movie" ? t.film : t.series}{typeof item.release_date === "string" && item.release_date ? ` · ${item.release_date.slice(0, 4)}` : ""}</small>
    </Link>
  </li>)}</ul>
}

function Hero({ item, lang, t, detail = false, trailer, firstEpisode, spotlight }) {
  const year = typeof item.release_date === "string" ? item.release_date.slice(0, 4) : null
  const type = item.media_type === "movie" ? t.film : t.series
  const play = item.media_type === "movie" ? watchHref(lang, item.id) : firstEpisode
  return <section className={detail ? "hero detail-hero" : "hero"}>
    <Artwork url={item.backdrop_url} className="hero-art" sizes="100vw" priority />
    <div className="hero-copy">
      <p className="hero-meta">{type}{year && ` · ${year}`}</p>
      <h1>{item.title}</h1>
      {item.overview && <p className="overview">{item.overview}</p>}
      <div className="hero-actions">
        {play && <Link className="primary" href={play}><Play size={19} aria-hidden="true" />{t.watch}</Link>}
        {!detail && <Link className="secondary" href={detailHref(lang, item)}>{t.details}<ArrowRight size={17} aria-hidden="true" /></Link>}
        {detail && trailer && <a className="secondary" href={`https://www.youtube.com/watch?v=${trailer.key}`}>{t.trailer}<ArrowRight size={17} aria-hidden="true" /></a>}
      </div>
    </div>
    {spotlight}
  </section>
}

async function Home({ lang, t, query }) {
  const lists = await Promise.all(kinds.map((kind) => optional(gateway.trending(kind))))
  const items = lists.flatMap((list) => list.data?.items ?? [])
  const featured = items.filter((item) => artwork(item.backdrop_url)).slice(0, 5)
  const position = integer(query.featured, 1, featured.length) ?? 1
  const hero = featured[position - 1] ?? items[0]
  const spotlight = featured.length > 1 && <nav className="spotlight" aria-label={t.featured}>
    {featured.map((item, index) => <Link key={`${item.media_type}-${item.id}`}
      href={`/${lang}?featured=${index + 1}`} scroll={false} aria-label={item.title}
      aria-current={position === index + 1 ? "true" : undefined}><span /></Link>)}
  </nav>
  return <>
    {hero ? <Hero item={hero} lang={lang} t={t} spotlight={spotlight} /> : <h1>{t.home}</h1>}
    {lists.map((list, index) => <section className="section" key={kinds[index]}>
      <div className="section-heading"><h2>{index ? t.trendingTv : t.trendingMovies}</h2><Link href={`/${lang}/${kinds[index]}`}>{index ? t.tv : t.movies} <ArrowRight size={16} aria-hidden="true" /></Link></div>
      {list.data?.items.length ? <Cards items={list.data.items.slice(0, 10)} lang={lang} t={t} shelf /> : <Status result={list} t={t} />}
    </section>)}
  </>
}

async function Listing({ lang, t, kind, query }) {
  const searching = kind === "search"
  const type = query.type ?? "all"
  const sort = query.sort ?? sorts[0]
  const page = integer(query.page ?? "1", 1, 500)
  const genre = query.genre === undefined || query.genre === "" ? null : integer(query.genre)
  const q = typeof query.q === "string" ? query.q.trim() : ""
  const invalid = !page || (searching
    ? !["all", "movie", "tv"].includes(type) || Array.isArray(query.q) || q.length > 200
    : !sorts.includes(sort) || (Boolean(query.genre) && genre === null))
  const params = searching ? { q, type } : { sort, ...(genre && { genre }) }
  const listing = invalid || (searching && !q) ? null : optional(searching
    ? gateway.search({ ...params, page }) : gateway.catalog(kind, { ...params, page }))
  const [result, genreResult] = await Promise.all([listing, searching ? null : optional(gateway.genres(kind === "tv" ? "tv" : "movie"))])
  const path = `/${lang}/${kind}`
  const toPage = (number) => path + "?" + new URLSearchParams({ ...params, page: number })
  return <section className="section">
    <h1>{t[kind]}</h1>
    <form key={JSON.stringify(params)} action={path} className="filters">
      {searching ? <>
        <input type="search" name="q" aria-label={t.searchHint} placeholder={t.searchHint} defaultValue={q} maxLength={200} required />
        <select name="type" aria-label={t.all} defaultValue={type}><option value="all">{t.all}</option><option value="movie">{t.movies}</option><option value="tv">{t.tv}</option></select>
      </> : <>
        {genreResult.data ? <select name="genre" aria-label={t.genres} defaultValue={genre ?? ""}><option value="">{t.genres}</option>
          {genreResult.data.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}</select>
          : genre && <input type="hidden" name="genre" value={genre} />}
        <select name="sort" aria-label={t.sort} defaultValue={sort}>{sorts.map((value, index) => <option key={value} value={value}>{[t.popular, t.lessPopular, t.rated][index]}</option>)}</select>
      </>}
      <button className="primary">{searching ? t.search : t.filter}</button>
    </form>
    {invalid && <p role="status">{t.invalid}</p>}
    {genreResult?.error && <Status result={genreResult} t={t} />}
    {result && (result.data?.items.length ? <Cards items={result.data.items} lang={lang} t={t} /> : <Status result={result} t={t} />)}
    {result?.data && <nav className="pagination" aria-label={t.next}>
      {page > 1 && <Link href={toPage(page - 1)}>{t.previous}</Link>}
      {(page > 1 || result.data.has_next) && <span>{page}</span>}
      {result.data.has_next && page < 500 && <Link href={toPage(page + 1)}>{t.next}</Link>}
    </nav>}
  </section>
}

async function Detail({ lang, t, kind, id, query }) {
  const [main, cast, videos] = await Promise.all([
    optional(gateway.detail(kind, id)), optional(gateway.credits(kind, id)), optional(gateway.videos(kind, id)),
  ])
  if (main.error?.status === 404) notFound()
  if (!main.data) return <Status result={main} t={t} />
  const series = kind === "tv"
  const seasons = Array.isArray(main.data.seasons) ? main.data.seasons.filter((s) => Number.isInteger(s?.season_number) && s.season_number >= 0) : []
  const defaultSeason = seasons.find((entry) => entry.season_number > 0) ?? seasons[0]
  const season = integer(query.season ?? String(defaultSeason?.season_number ?? 1), 0)
  const validSeason = season !== null && (!seasons.length || seasons.some((entry) => entry.season_number === season))
  const episodes = series && validSeason ? await optional(gateway.season(id, season)) : null
  const trailer = videos.data?.find((video) => video.site === "YouTube" && video.type === "Trailer" && /^[\w-]{11}$/.test(video.key))
  const firstEpisode = episodes?.data?.episodes[0]
  return <>
    <Hero item={main.data} lang={lang} t={t} detail trailer={trailer}
      firstEpisode={firstEpisode && watchHref(lang, id, season, firstEpisode.episode_number)} />
    {series && <section className="section">
      <h2>{t.episodes}</h2>
      <form className="filters" key={season} action={`/${lang}/tv/${id}`}>
        {seasons.length ? <select name="season" aria-label={t.season} defaultValue={validSeason ? season : defaultSeason?.season_number}>
          {seasons.map((s) => <option key={s.season_number} value={s.season_number}>{typeof s.title === "string" ? s.title : `${t.season} ${s.season_number}`}</option>)}
        </select> : <input name="season" type="number" min="0" step="1" required aria-label={t.season} defaultValue={season ?? ""} />}
        <button>{t.openSeason}</button>
      </form>
      {seasons.length === 0 && <p className="muted">{t.seasonsUnavailable}</p>}
      {!validSeason && <p role="status">{t.invalid}</p>}
      {episodes?.error?.status === 404 ? <p>{t.notFound}</p> : episodes?.error && <Status result={episodes} t={t} />}
      {episodes?.data && <ol className="episodes">{episodes.data.episodes.map((ep) => <li key={ep.episode_number}>
        <Link href={watchHref(lang, id, season, ep.episode_number)}>
          <span className="episode-number">{String(ep.episode_number).padStart(2, "0")}</span>
          <span className="episode-copy"><strong>{ep.title}</strong>{ep.overview && <span>{ep.overview}</span>}</span>
          <Play size={20} aria-hidden="true" />
        </Link>
      </li>)}</ol>}
    </section>}
    {cast.error && <section className="section"><h2>{t.cast}</h2><Status result={cast} t={t} /></section>}
    {videos.error && <section className="section"><h2>{t.trailer}</h2><Status result={videos} t={t} /></section>}
    {cast.data?.cast.length > 0 && <section className="section"><h2>{t.cast}</h2><p>{cast.data.cast.slice(0, 8).map((person) => person.name).join(" · ")}</p></section>}
  </>
}

async function Watch({ lang, t, kind, id, season, episode }) {
  const [main, current] = await Promise.all([optional(gateway.detail(kind, id)), kind === "tv" ? optional(gateway.season(id, season)) : null])
  if (main.error?.status === 404 || current?.error?.status === 404) notFound()
  if (main.error || current?.error) return <Status result={main.error ? main : current} t={t} />
  const selected = current?.data.episodes.find((ep) => ep.episode_number === episode)
  if (kind === "tv" && !selected) notFound()
  const title = selected ? `${main.data.title} · ${selected.title}` : main.data.title
  const back = detailHref(lang, main.data) + (selected ? "?season=" + season : "")
  const sources = playbackSources(id, season, episode)
  return <section className="section watch">
    <Link className="back-link" href={back}><ArrowLeft size={18} aria-hidden="true" />{t.back}</Link>
    <h1>{title}</h1>
    <div className={current ? "watch-layout with-episodes" : "watch-layout"}><div className="watch-screen">
    <Player key={sources[0]?.src} sources={sources} title={title} poster={artwork(main.data.backdrop_url || main.data.poster_url)} t={t} />
    </div>
    {current && <aside className="watch-episodes"><h2>{t.episodes}</h2><ol className="episodes">{current.data.episodes.map((ep) => <li key={ep.episode_number}><Link aria-current={ep.episode_number === episode ? "page" : undefined} href={watchHref(lang, id, season, ep.episode_number)}>{ep.episode_number}. {ep.title}</Link></li>)}</ol></aside>}
    </div>
  </section>
}

export default async function Screen({ params, searchParams }) {
  const { lang, screen = [] } = await params
  if (!Object.hasOwn(messages, lang)) notFound()
  const t = messages[lang]
  const query = await searchParams
  const [route, segment, idParam, seasonParam, episodeParam] = screen
  if (!route) return <Home lang={lang} t={t} query={query} />
  if (screen.length === 1 && [...kinds, "search"].includes(route)) return <Listing lang={lang} t={t} kind={route} query={query} />
  if (screen.length === 2 && ["movie", "tv"].includes(route)) {
    const id = integer(segment)
    if (id !== null) return <Detail lang={lang} t={t} kind={route === "movie" ? "movies" : "tv"} id={id} query={query} />
  }
  if (route === "watch") {
    const id = integer(idParam)
    if (screen.length === 3 && segment === "movie" && id !== null) return <Watch lang={lang} t={t} kind="movies" id={id} />
    const season = integer(seasonParam, 0)
    const episode = integer(episodeParam)
    if (screen.length === 5 && segment === "tv" && id !== null && season !== null && episode !== null) return <Watch lang={lang} t={t} kind="tv" id={id} season={season} episode={episode} />
  }
  notFound()
}
