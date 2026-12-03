import Link from "next/link"
import { Clapperboard } from "lucide-react"
import "@fontsource-variable/inter"
import Navigation from "../../components/navigation"
import { cookies } from "next/headers"
import { notFound } from "next/navigation"
import { messages } from "../../i18n/messages"
import { Controls } from "../../components/controls"
import "../style.css"

export const metadata = { title: "Cineon", description: "Jelajahi film dan serial di Cineon." }

export default async function Layout({ children, params }) {
  const { lang } = await params
  if (!Object.hasOwn(messages, lang)) notFound()
  const t = messages[lang]
  const light = (await cookies()).get("cineon_theme")?.value === "light"
  return <html lang={lang} data-theme={light ? "light" : "dark"}>
    <body>
      <a className="skip" href="#content">{t.skip}</a>
      <header className="top">
        <Link className="brand" href={`/${lang}`}><span className="brand-mark"><Clapperboard size={19} aria-hidden="true" /></span>Cineon</Link>
        <Controls lang={lang} themeLabel={t.theme} light={light} />
      </header>
      <Navigation lang={lang} labels={t} title={lang === "id" ? "Navigasi utama" : "Main navigation"} />
      <main id="content" tabIndex={-1}>{children}</main>
      <footer>{t.attribution}</footer>
    </body>
  </html>
}
