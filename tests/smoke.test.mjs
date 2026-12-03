import assert from "node:assert/strict"
import { test } from "node:test"
import { chromium } from "playwright-core"

const base = process.env.CINEON_TEST_URL ?? "http://127.0.0.1:3001"

test("Guest Mode preserves search, localizes 404 and recovers from an unavailable embed", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.route("https://framextv.fun/**", (route) => route.abort("failed"))
    await page.route("https://vidsrc.mov/**", (route) => route.fulfill({ body: "Embed fixture" }))

    await page.goto(base + "/id/search?q=Interstellar&type=movie")
    await page.locator('a[href="/id/movie/157336"]').first().waitFor()
    await page.getByRole("button", { name: "English", exact: true }).click()
    await page.waitForURL("**/en/search?q=Interstellar&type=movie")
    assert.equal(await page.locator("html").getAttribute("lang"), "en")

    for (const [lang, heading, home] of [
      ["id", "Halaman tidak ditemukan", "Beranda"],
      ["en", "Page not found", "Home"],
    ]) {
      const response = await page.goto(base + "/" + lang + "/watch/tv/1399/1/9999")
      assert.equal(response.status(), 404)
      await page.getByRole("heading", { name: heading }).waitFor()
      assert.equal(await page.locator("html").getAttribute("lang"), lang)
      assert.equal(await page.locator("main").getByRole("link", { name: home }).getAttribute("href"), "/" + lang)
    }

    await page.goto(base + "/id/watch/tv/1399/1/5", { waitUntil: "domcontentloaded" })
    await page.getByText("Jika video tidak muncul, coba lagi atau pilih sumber lain.").waitFor()
    const frame = page.locator("iframe")
    const previous = await frame.elementHandle()
    await page.getByRole("button", { name: "Coba lagi" }).click()
    await page.waitForFunction((element) => !element.isConnected, previous)
    assert.equal(await frame.getAttribute("src"), "https://framextv.fun/embed/tv/1399/1/5")
    await page.getByRole("combobox", { name: "Sumber video" }).selectOption("vidsrc-mov")
    assert.equal(await frame.getAttribute("src"), "https://vidsrc.mov/embed/tv/1399/1/5")
    assert.equal(await page.getByRole("link", { name: /Kembali ke detail/ }).getAttribute("href"), "/id/tv/1399?season=1")
  } finally {
    await browser.close()
  }
})
