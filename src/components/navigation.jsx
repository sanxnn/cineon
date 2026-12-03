"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { House, Film, Tv, Search } from "lucide-react"

export default function Navigation({ lang, labels, title }) {
  const pathname = usePathname()
  const section = pathname.split("/")[2] ?? ""
  const items = [
    { route: "", label: labels.home, Icon: House },
    { route: "movies", label: labels.movies, Icon: Film },
    { route: "tv", label: labels.tv, Icon: Tv },
    { route: "search", label: labels.search, Icon: Search },
  ]
  return <nav className="nav-rail" aria-label={title}>
    {items.map(({ route, label, Icon }) => {
      const href = "/" + [lang, route].filter(Boolean).join("/")
      const active = section === route || (route === "movies" && section === "movie")
      return <Link key={route} href={href} data-active={active || undefined} aria-current={pathname === href ? "page" : undefined}>
        <Icon size={21} aria-hidden="true" />
        <span>{label}</span>
      </Link>
    })}
  </nav>
}
