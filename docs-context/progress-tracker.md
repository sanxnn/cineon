# Tracker Cineon

## Fase dan tujuan

Implementasi Guest Mode. Fondasi aplikasi baru sudah memakai JavaScript dan Next.js, dengan koneksi metadata melalui server.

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
- VidSrc .mov menjadi sumber awal dan .sbs menjadi pilihan manual. Endpoint embed contoh film dan episode .mov merespons HTTP 200. Proxy workspace menolak .sbs dengan 403. Uji Chromium dengan iframe simulasi mencakup pergantian sumber dan coba lagi. Pemutaran aktual serta fullscreen belum terverifikasi.

- Detail OpenAPI lokal mengembalikan daftar musim terverifikasi dari TMDB, termasuk musim spesial 0. Cineon memakai daftar tersebut dan memilih musim reguler pertama secara default.

## Berikutnya

1. **P0** Terapkan kontrak daftar musim yang sudah terverifikasi di workspace pada deployment gateway showcase.
2. **P0** Verifikasi film dan episode benar-benar diputar melalui embed pada desktop dan ponsel. Uji kegagalan sumber dan fullscreen.
3. **P1** Review visual terhadap Stitch, navigasi keyboard, dan kedua bahasa. Ulangi smoke test terhadap gateway HTTPS untuk showcase.

## Keputusan terbuka

- Review palet Stitch dan tipografi akhir.
- Implementasi ambient mode dan kebutuhan penyedia video cadangan.
- Ketersediaan embed dan izin penayangan judul demo, serta hasil verifikasi playback di browser.

## Keputusan yang tercatat

Rilis pertama memakai Guest Mode, metadata server-to-server melalui OpenAPI Sanxnn, Indonesia sebagai bahasa default, serta VidSrc sebagai penyedia awal. Prefiks bahasa dan ambient berbasis artwork adalah usulan TRD. Pengujian gateway sebelumnya dilakukan di workspace dengan Redis dinonaktifkan. Deployment publik belum diverifikasi.

[PRD](../PRD.md) · [TRD](../TRD.md)
