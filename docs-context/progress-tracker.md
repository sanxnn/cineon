# Tracker Cineon

## Fase dan tujuan

Guest Mode tersedia di branch GitHub `cineon-rebuild`. Metadata menggunakan OpenAPI Sanxnn produksi. Deployment HTTPS Cineon dan pemutaran aktual masih terbuka.

## Selesai

- Audit dua repo Cineon sebagai referensi.
- Setup OpenAPI Sanxnn di workspace pada commit `a068c7b`. Delapan tes otomatis lulus dan 13 rute metadata mengembalikan HTTP 200 pada pengujian langsung menggunakan TMDB.
- PRD, TRD, dan dokumen konteks ditulis.

- Fondasi P0 dibuat pada branch lokal `cineon-rebuild`. Root mengarah ke `/id` dan bahasa Inggris tersedia di `/en`.
- Katalog, pencarian, detail, dan rute tonton memakai data gateway. Pilihan musim memakai daftar gateway jika ada, dengan input nomor musim sebagai fallback sementara.
- Tema gelap Stitch menjadi default, warna tombol utama disesuaikan untuk kontras teks, dan pemutar menyediakan ambient berbasis artwork serta tindakan coba lagi.

## Verifikasi rebuild lokal

- Lint dan build produksi lulus.
- Smoke test memakai data TMDB asli melalui gateway lokal. Rute episode yang tidak ada mengembalikan HTTP 404.
- Skenario Chromium pada lebar 1440 dan 390 piksel lulus untuk pencarian, detail serial, pemilihan episode, pergantian bahasa, tema, dan ambient.
- Token gateway absen dari sampel HTML dan aset JavaScript build.
- Registry tujuh sumber dan CSP diperbarui. FrameXTV menjadi default dan 14 endpoint contoh merespons HTTP 200. [Temuan per sumber](playback-providers.md)
- Uji Chromium dengan iframe simulasi lulus untuk default, tujuh pilihan, CSP, dan coba ulang pada rute film serta episode.

- Detail OpenAPI lokal mengembalikan daftar musim terverifikasi dari TMDB, termasuk musim spesial 0. Cineon memakai daftar tersebut dan memilih musim reguler pertama secara default.

## Pemeriksaan awal showcase · 3 Desember 2026

- Gateway lokal siap dan kontrak daftar musim tersedia pada commit OpenAPI `a4878c7`. Gateway target via HTTPS mengembalikan 404 untuk readiness, skema dan detail serial. Akses deployment showcase diperlukan untuk menerapkan dan memeriksa commit tersebut.
- PLAY-01 dan PLAY-02 sudah dicoba di Chromium. Seluruh origin iframe gagal dengan `ERR_CERT_AUTHORITY_INVALID`. Pemutaran dan fullscreen masih terbuka. [Matriks sumber](playback-providers.md)
- Uji simulasi iframe gagal lulus untuk petunjuk pemulihan, coba ulang, pergantian sumber, dan tautan kembali ke detail.
- Review keyboard dan bahasa lulus pada lebar 390 dan 1440 piksel untuk skip link, pergantian bahasa, serta retensi query pencarian.

## Integrasi gateway produksi

- **P0 selesai**. OpenAPI produksi mengembalikan 200 untuk dokumentasi, readiness, skema, dan 13 rute metadata yang diuji dengan token Cineon.
- **P0 selesai**. Cineon workspace memakai origin HTTPS produksi. Proses gateway OpenAPI lokal dihentikan dan port 8010 bebas. Docker Compose OpenAPI tidak memiliki container yang sedang berjalan.
- **P0 kompatibilitas**. Detail serial produksi belum menyediakan `seasons`. Uji rute Cineon dengan musim spesial 0 berhasil melalui fallback nomor musim.
- **P1 selesai**. README, TRD, arsitektur, dan template konfigurasi mengikuti keadaan produksi. Token berada di `.env.local` yang diabaikan Git.

## Implementasi frontend Stitch

- Rail desktop, navigasi ponsel, banner pilihan, deretan poster, aksi detail, dan panel episode halaman tonton sudah diterapkan.
- Artwork memakai rute Cineon terbatas ke CDN TMDB dan ukuran gambar dari kontrak gateway. Route tidak meneruskan kredensial.
- Build, lint, dan uji Chromium 390/1440 px lulus untuk artwork, skip link, pilihan banner, pencarian sampai halaman tonton episode, bahasa, tema, dan ambient. Uji player memakai iframe simulasi.

## Persiapan deployment uji · 4 Desember 2026

- UX-01 lulus. Chromium menampilkan halaman 404 Cineon dalam bahasa Indonesia dan Inggris dengan status HTTP 404.
- DEP-01 lulus. Lockfile memakai `source-map-js` 1.3.0. Audit dependensi produksi melaporkan nol temuan.
- QA-01 tersedia sebagai `npm run test:smoke`. Uji mencakup query lintas bahasa, 404, dan pemulihan iframe simulasi.
- Build uji tersedia di workspace pada port 3001. Deployment HTTPS masih membutuhkan host atau port preview terkonfigurasi.
- Skema produksi detail serial masih memakai `Details` tanpa daftar musim. Fallback nomor musim tetap aktif.

## Berikutnya

1. **P0** Verifikasi pemilih daftar musim setelah OpenAPI produksi menambahkan `seasons`.
2. **P0 · PLAY-01** Verifikasi pemutaran FrameXTV pada desktop dan ponsel dengan satu film dan satu episode yang boleh ditayangkan. Lulus bila waktu putar bertambah, fullscreen berfungsi, dan kembali ke detail tersedia.
3. **P1 · PLAY-02** Verifikasi enam sumber alternatif. Catat hasil film dan episode per sumber, termasuk keadaan embed gagal. Pastikan coba ulang mempertahankan sumber aktif dan berpindah sumber tidak mengubah judul atau episode.
4. **P1** Jalankan review visual lanjutan dan smoke test lintas perangkat pada deployment showcase.

## Keputusan terbuka

- Review palet Stitch dan tipografi akhir.
- Implementasi ambient mode dan kompatibilitas tiap sumber pemutaran.
- Ketersediaan embed dan izin penayangan judul demo, serta hasil verifikasi playback di browser.

## Keputusan yang tercatat

Rilis pertama memakai Guest Mode, metadata server-to-server melalui OpenAPI Sanxnn, Indonesia sebagai bahasa default, serta FrameXTV sebagai sumber default. Prefiks bahasa dan ambient berbasis artwork sudah diterapkan. Pengujian gateway sebelumnya dilakukan di workspace dengan Redis dinonaktifkan. Deployment publik belum diverifikasi.

[PRD](../PRD.md) · [TRD](../TRD.md) · [Konfigurasi deployment](configuration.md)
