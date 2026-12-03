"use client"

import { usePathname, useRouter } from "next/navigation"
import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

export function Controls({ lang, themeLabel, light }) {
  const pathname = usePathname()
  const router = useRouter()
  const [isLight, setLight] = useState(light)
  const other = lang === "id" ? "en" : "id"
  return <div className="controls">
    <button type="button" onClick={() => router.push(pathname.replace(/^\/(id|en)(?=\/|$)/, "/" + other) + window.location.search)}
      aria-label={other === "en" ? "English" : "Bahasa Indonesia"}><span className="current-language">{lang.toUpperCase()}</span><span aria-hidden="true">{other.toUpperCase()}</span></button>
    <button type="button" aria-label={themeLabel} aria-pressed={isLight} onClick={() => {
      const theme = isLight ? "dark" : "light"
      document.documentElement.dataset.theme = theme
      document.cookie = `cineon_theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`
      setLight(!isLight)
    }}>{isLight ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}</button>
  </div>
}

export function Retry({ label, retryAfter }) {
  const [waiting, setWaiting] = useState(() => {
    if (!retryAfter) return 0
    const delay = /^\d+$/.test(retryAfter) ? Number(retryAfter) * 1000 : Date.parse(retryAfter) - Date.now()
    return Number.isFinite(delay) ? Math.max(0, Math.min(delay, 2_147_483_647)) : 0
  })
  useEffect(() => {
    if (!waiting) return
    const timer = setTimeout(() => setWaiting(0), waiting)
    return () => clearTimeout(timer)
  }, [waiting])
  return <button type="button" disabled={waiting > 0} onClick={() => window.location.reload()}>{label}</button>
}
