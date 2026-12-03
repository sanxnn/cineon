"use client"

import { useEffect, useState } from "react"

function Frame({ src, title, t }) {
  const [state, setState] = useState("loading")
  useEffect(() => {
    const timeout = setTimeout(() => setState((current) => current === "loading" ? "slow" : current), 10000)
    return () => clearTimeout(timeout)
  }, [])

  return <>
    <iframe src={src} title={title} allow="fullscreen; picture-in-picture; encrypted-media" allowFullScreen
      sandbox="allow-scripts allow-same-origin allow-presentation" referrerPolicy="origin"
      onLoad={() => setState("loaded")} onError={() => setState("failed")} />
    {(state === "loading" || state === "failed") && <p role="status">{state === "loading" ? t.loading : t.playerFailed}</p>}
  </>
}

export default function Player({ sources, title, poster, t }) {
  const [ambient, setAmbient] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [sourceId, setSourceId] = useState(sources[0]?.id)
  const source = sources.find(({ id }) => id === sourceId) ?? sources[0]
  if (!source) return <p role="status">{t.playerFailed}</p>
  return <>
    <div className="player">
      {ambient && poster && <div aria-hidden="true" className="ambient" style={{ backgroundImage: `url("${poster}")` }} />}
      <Frame key={`${source.id}:${attempt}`} src={source.src} title={title} t={t} />
    </div>
    <div className="controls">
      <label>
        {t.source}{" "}
        <select aria-describedby="player-help" value={source.id} onChange={(event) => setSourceId(event.target.value)}>
          {sources.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      {poster && <button aria-pressed={ambient} onClick={() => setAmbient(!ambient)}>{t.ambient}</button>}
      <button onClick={() => setAttempt(attempt + 1)}>{t.retry}</button>
    </div>
    <p className="muted" id="player-help">{t.playerHelp}</p>
  </>
}
