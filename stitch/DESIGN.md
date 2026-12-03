---
name: "Cineon — Streaming Detail Design System"
description: "Spesifikasi design system hasil reverse engineering halaman detail film/serial Cineon"
version: "1.0.0"
tokens:
  colors:
    primary: "#E0482A"
    primary-hover: "#C83B20"
    primary-content: "#F3F4F6"
    secondary: "#EAB308"
    background: "#121417"
    surface: "#181B20"
    surface-elevated: "#20242C"
    text-primary: "#F3F4F6"
    text-secondary: "#9CA3AF"
    border: "#262A32"
    border-subtle: "#1E2229"
    success: "#10B981"
    warning: "#EAB308"
    error: "#EF4444"
  typography:
    font-sans: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    font-mono: "JetBrains Mono, monospace"
    scale:
      display: { size: "2.5rem", lineHeight: "1.15", weight: "700", letterSpacing: "-0.025em" }
      h1: { size: "2rem", lineHeight: "1.2", weight: "700", letterSpacing: "-0.02em" }
      h2: { size: "1.125rem", lineHeight: "1.3", weight: "600", letterSpacing: "-0.01em" }
      h3: { size: "1rem", lineHeight: "1.35", weight: "600", letterSpacing: "0" }
      body-md: { size: "0.875rem", lineHeight: "1.5", weight: "400", letterSpacing: "0" }
      caption-sm: { size: "0.75rem", lineHeight: "1.4", weight: "500", letterSpacing: "0.01em" }
  spacing:
    xs: "4px"
    sm: "8px"
    md: "16px"
    lg: "24px"
    xl: "32px"
    2xl: "48px"
    3xl: "64px"
  radius:
    sm: "4px"
    md: "8px"
    lg: "12px"
    xl: "16px"
    full: "9999px"
  shadows:
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.35)"
    md: "0 8px 24px -4px rgba(0, 0, 0, 0.5)"
    border-hairline: "0 0 0 1px var(--color-border)"
---

# Design System Guidelines — Cineon

## 1. Visual Philosophy & Identity
Cineon mengusung pendekatan **Dark Mode Native** yang tenang, berfokus pada konten visual, dan siap didemonstrasikan untuk alur menonton tanpa akun (guest mode)[cite: 3, 4]. Permukaan gelap `#121417` dan `#181B20` memberi ruang napas bagi poster, sinematografi banner, dan aksen hangat `#E0482A` agar mata tetap nyaman saat menonton atau berpindah judul.

## 2. Color System & Contrast Rules
- **Primary (`#E0482A`):** Dipakai untuk tombol aksi utama (`Watch` / `Tonton`) dan indikator navigasi aktif.
- **Surface Elevation:** Menggunakan layering gelap bertahap (`#121417` canvas → `#181B20` surface → `#20242C` elevated/hover) dipadukan dengan hairline border `1px` (`#262A32`).
- **Accessibility:** Teks utama (`#F3F4F6`) dan teks sekunder (`#9CA3AF`) di atas permukaan gelap dijaga agar memenuhi standar kontras WCAG AA (`>= 4.5:1`).

## 3. Typography Hierarchy & Spacing Rhythm
- Seluruh angka tahun rilis, durasi, rating, dan jumlah tayangan menggunakan `font-variant-numeric: tabular-nums` agar alignment presisi.
- Spacing menggunakan basis `8px` (`16px` gap antar kolom/kartu, `24px` antar blok utama) dengan jarak di atas heading lebih besar daripada jarak ke konten di bawahnya.

## 4. Component Rules & Nested Radius Formula
- **Kartu & Poster:** Menggunakan radius `12px` (`radius.lg`) dengan padding konten `16px` (`spacing.md`).
- **Kontrol Aksi & Thumbnail Kecil:** Menggunakan radius `8px` (`radius.md`) untuk tombol ikon dan thumbnail terkait, serta `9999px` (`radius.full`) untuk tombol pill `Watch` dan `Trailer`.
- **State Feedback:** Transisi `150ms–200ms` `ease-out` pada hover dan focus ring `2px` yang jelas.