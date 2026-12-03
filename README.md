# Cineon

Cineon adalah website streaming film dan serial yang dikembangkan sebagai proyek eksperimen dan showcase portofolio. Rebuild berfokus pada pengalaman menonton tanpa akun, desain responsif, dan integrasi metadata melalui [OpenAPI Sanxnn](https://github.com/sanxnn/OpenAPI).

## Status proyek

**Rebuild Guest Mode sedang berjalan.** Aplikasi baru menggunakan JavaScript dan Next.js App Router serta mengambil metadata OpenAPI Sanxnn di sisi server. Metadata sudah teruji melalui OpenAPI Sanxnn produksi. Pemutar masih memerlukan verifikasi pemutaran aktual.

### Target rilis pertama

- Guest Mode untuk menjelajahi katalog, mencari judul, memilih episode, dan menonton tanpa akun.
- Banner, poster, dark mode, dan ambient mode dalam antarmuka responsif.
- Bahasa Indonesia sebagai default dengan pilihan bahasa Inggris.
- OpenAPI Sanxnn `/v1` untuk metadata dan FrameXTV sebagai sumber pemutaran default, dengan enam pilihan manual. [Daftar sumber](docs-context/playback-providers.md)

Akun, favorit, dan watchlist lintas perangkat masuk fase berikutnya. Pemilih musim lengkap memerlukan versi gateway yang menyertakan `seasons` pada detail serial.

## Arsitektur

Server Next.js mengakses OpenAPI Sanxnn menggunakan token khusus Cineon. Kredensial TMDB berada di gateway. Integrasi pemutaran memakai penyedia embed secara terpisah dari alur metadata. Rilis Guest Mode dirancang berjalan tanpa basis data. [Rancangan teknis](TRD.md)

## Menjalankan rebuild secara lokal

Gunakan Node.js 24 sesuai `.nvmrc` dan npm. Contoh berikut memakai nvm untuk memilih versi yang sudah terpasang. Konfigurasi contoh mengarah ke gateway produksi. [OpenAPI Sanxnn](https://api.sanxnn.my.id/docs)

```bash
git clone --branch cineon-rebuild https://github.com/sanxnn/cineon.git
cd cineon
nvm use
npm ci
cp -n .env.example .env.local
```

Edit `.env.local` dan isi token aplikasi Cineon. Gunakan origin produksi dari template atau origin gateway uji yang sesuai dengan token.

```dotenv
SANXNN_API_BASE_URL=https://api.sanxnn.my.id
SANXNN_API_TOKEN=
```

Jalankan `npm run dev` dan buka [localhost:3000](http://localhost:3000). Untuk deployment HTTPS dan parameter smoke test, ikuti [panduan konfigurasi](docs-context/configuration.md).

| Perintah | Kegunaan |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run lint` | Memeriksa kode dengan ESLint |
| `npm run build` | Membuat build produksi |
| `npm run start` | Menjalankan build produksi |
| `npm run test:smoke` | Menjalankan uji alur guest dengan Chromium |

## Smoke test deployment

Jalankan Cineon dengan gateway produksi atau gateway uji yang memiliki data judul yang sama. Siapkan Chromium, lalu jalankan uji dari root proyek.

```bash
CHROMIUM_PATH=/usr/bin/chromium CINEON_TEST_URL=http://127.0.0.1:3001 npm run test:smoke
```

Gunakan URL deployment untuk menguji build yang dipublikasikan. Smoke test mencakup pencarian, pergantian bahasa, halaman 404, dan pemulihan iframe simulasi. Verifikasi video aktual mengikuti matriks sumber.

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
| [Konfigurasi dan deployment](docs-context/configuration.md) | Variabel server, template env, dan setup host uji |
| [Sumber pemutaran](docs-context/playback-providers.md) | FrameXTV, alternatif, dan matriks pengujian |
| [Tracker](docs-context/progress-tracker.md) | Kemajuan dan keputusan yang masih terbuka |
