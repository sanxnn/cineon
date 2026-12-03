import Link from "next/link"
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
        <Link className="brand" href={`/${lang}`}>CINE<span>ON</span></Link>
        <nav aria-label={lang === "id" ? "Navigasi utama" : "Main navigation"}>
          <Link href={`/${lang}`}>{t.home}</Link>
          <Link href={`/${lang}/movies`}>{t.movies}</Link>
          <Link href={`/${lang}/tv`}>{t.tv}</Link>
          <Link href={`/${lang}/search`}>{t.search}</Link>
        </nav>
        <Controls lang={lang} themeLabel={t.theme} light={light} />
      </header>
      <main id="content">{children}</main>
      <footer>{t.attribution}</footer>
    </body>
  </html>
}
