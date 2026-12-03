"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { messages } from "../../../i18n/messages"

export default function NotFound() {
  const lang = usePathname()?.split("/")[1] === "en" ? "en" : "id"
  return <section className="section">
    <h1>{messages[lang].notFound}</h1>
    <Link className="primary" href={`/${lang}`}>{messages[lang].home}</Link>
  </section>
}
