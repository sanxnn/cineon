# Cineon

Cineon adalah website streaming film dan serial yang dikembangkan sebagai proyek eksperimen dan showcase portofolio. Rebuild berfokus pada pengalaman menonton tanpa akun, desain responsif, dan integrasi metadata melalui [OpenAPI Sanxnn](https://github.com/sanxnn/OpenAPI).

## Status proyek

**Rebuild Guest Mode sudah diimplementasikan dan diuji di workspace pada branch lokal `cineon-rebuild`.** Branch `main` masih memuat aplikasi referensi berbasis Next.js, TypeScript, dan Tailwind CSS yang mengambil metadata dari TMDB di sisi server. Implementasi baru dirancang dari nol menggunakan JavaScript dan Next.js App Router.

### Target rilis pertama

- Guest Mode untuk menjelajahi katalog, mencari judul, memilih episode, dan menonton tanpa akun.
- Banner, poster, dark mode, dan ambient mode dalam antarmuka responsif.
- Bahasa Indonesia sebagai default dengan pilihan bahasa Inggris.
- OpenAPI Sanxnn `/v1` untuk metadata dan FrameXTV sebagai sumber pemutaran default, dengan enam opsi manual.

Akun, favorit, dan watchlist lintas perangkat masuk fase berikutnya. Kontrak daftar musim sudah teruji di gateway lokal. Penerapan kontrak pada deployment showcase dan verifikasi pemutaran aktual masih tercatat di [roadmap](docs-context/progress-tracker.md).

## Arsitektur target

Server Next.js mengakses OpenAPI Sanxnn menggunakan token khusus Cineon. Kredensial TMDB berada di gateway. Integrasi pemutaran memakai penyedia embed secara terpisah dari alur metadata. Rilis Guest Mode dirancang berjalan tanpa basis data. [Rancangan teknis](TRD.md)

## Menjalankan aplikasi yang ada di main

Gunakan Node.js 20.9 atau lebih baru dan npm.

```bash
git clone https://github.com/sanxnn/cineon.git
cd cineon
npm ci
```

Buat file `.env.local` di root repo dan isi dengan API key v3 TMDB untuk aplikasi referensi.

```dotenv
TMDB_API_KEY=your_tmdb_api_key
```

Jalankan `npm run dev`, lalu buka [localhost:3000](http://localhost:3000).

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run lint` | Memeriksa kode dengan ESLint |
| `npm run build` | Membuat build produksi |
| `npm run start` | Menjalankan build produksi |

Rebuild akan menggunakan `SANXNN_API_BASE_URL` dan `SANXNN_API_TOKEN` di server Cineon sesuai [TRD](TRD.md). Variabel ini digunakan oleh implementasi rebuild di workspace.

## Dokumentasi

| Dokumen | Isi |
|---|---|
| [PRD](PRD.md) | Tujuan, cakupan Guest Mode, dan kriteria rilis |
| [TRD](TRD.md) | Arsitektur, kontrak API, pemutaran, dan verifikasi |
| [Ringkasan proyek](docs-context/project-overview.md) | Konteks dan alur utama Cineon |
| [Arsitektur](docs-context/architecture.md) | Batas sistem dan akses |
| [Standar kode](docs-context/code-standards.md) | Konvensi JavaScript, Next.js, dan UI |
| [Konteks UI](docs-context/ui-context.md) | Tema, bahasa, tata letak, dan ambient mode |
| [Alur implementasi](docs-context/ai-workflow-rules.md) | Panduan kerja berdasarkan spesifikasi |
| [Roadmap dan tracker](docs-context/progress-tracker.md) | Kemajuan, prioritas, dan kriteria verifikasi rilis |
| [Sumber pemutaran](docs-context/playback-providers.md) | Daftar sumber, pola URL embed, dan hasil pengujian |
