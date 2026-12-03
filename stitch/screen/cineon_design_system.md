---
name: "Cineon — Streaming Detail Design System"
description: "Spesifikasi design system halaman detail film/serial Cineon untuk streaming showcase mode tamu."
---

# Design System Guidelines — Cineon

## Overview

Cineon mengusung pendekatan **Dark Mode Native** yang tenang, berfokus pada konten visual, dan siap didemonstrasikan untuk alur menonton tanpa akun (guest mode). Permukaan gelap `#121417` dan `#181B20` memberi ruang napas bagi poster, sinematografi banner, dan aksen hangat `#E0482A` agar mata tetap nyaman saat menonton atau berpindah judul.

## Colors

- **Primary (`#E0482A`):** Dipakai untuk tombol aksi utama (`Watch` / `Tonton`) dan indikator navigasi aktif.
- **Surface Elevation:** Menggunakan layering gelap bertahap (`#121417` canvas → `#181B20` surface → `#20242C` elevated/hover) dipadukan dengan hairline border `1px` (`#262A32`).
- **Accessibility:** Teks utama (`#F3F4F6`) dan teks sekunder (`#9CA3AF`) di atas permukaan gelap dijaga agar memenuhi standar kontras WCAG AA (`>= 4.5:1`).

```yaml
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
```

## Typography

- Seluruh angka tahun rilis, durasi, rating, dan jumlah tayangan menggunakan `font-variant-numeric: tabular-nums` agar alignment presisi.
- Heading menggunakan geometric sans (`Inter`) bobot `600–700`, H1 `32px`, body `14px`, dan metadata numerik dalam `tabular-nums`.

```yaml
typography:
  display:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -1px
  display-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.64px
  h1:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.64px
  h1-mobile:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.4px
  h2:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.18px
  h3:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.24px
  caption-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 17px
    letterSpacing: 0.12px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

- Spacing menggunakan basis `8px` (`16px` gap antar kolom/kartu, `24px` antar blok utama) dengan jarak di atas heading lebih besar daripada jarak ke konten di bawahnya.
- Desktop menggunakan layout 12 kolom dengan rail navigasi kiri `64px` dan detail 3 kolom + rail terkait; tablet menggunakan 8 kolom dengan rail yang dapat dilipat; mobile menggunakan layout 4 kolom bertumpuk dengan target sentuh minimum `44x44px`.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
```

## Elevation & Depth

Permukaan gelap bertahap (`#121417` → `#181B20` → `#20242C`) dipadukan dengan `1px` hairline border (`#262A32`) dan bayangan halus (`0 1px 2px rgba(0,0,0,0.35)` dan `0 8px 24px -4px rgba(0,0,0,0.5)`). Kontrol frosted pill di atas banner sinematik menggunakan transparansi lembut dengan border halus.

## Shapes

- **Kartu & Poster:** Menggunakan radius `12px` (`lg`) dengan padding konten `16px` (`md`).
- **Kontrol Aksi & Thumbnail Kecil:** Menggunakan radius `8px` (`md` / `DEFAULT`) untuk tombol ikon dan thumbnail terkait, serta `9999px` (`full`) untuk tombol pill `Watch` dan `Trailer`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

- **State Feedback:** Transisi `150ms–200ms` `ease-out` pada hover tombol, kartu judul serupa, dan ikon sidebar, serta focus ring `2px` dengan offset `2px` berwarna `#E0482A` untuk navigasi keyboard.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Cineon menggunakan bahasa yang ringkas, fokus pada judul dan informasi penting, serta mendukung toggle dwibahasa Indonesia dan Inggris (`ID` / `EN`) seperti label `Watch` / `Tonton`. Semua metadata numerik tampil konsisten dalam angka tabular tanpa teks placeholder.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Avatar** → `@components/avatar.html` — `avatar-image`, `avatar-editable`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
