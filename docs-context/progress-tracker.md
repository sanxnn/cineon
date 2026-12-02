# Tracker Cineon

## Fase dan tujuan

Perencanaan rilis Guest Mode. Tujuan berikutnya adalah fondasi aplikasi baru berbasis JavaScript dan Next.js, dengan koneksi metadata melalui server.

## Selesai

- Audit dua repo Cineon sebagai referensi.
- Setup OpenAPI Sanxnn di workspace pada commit `a068c7b`. Delapan tes otomatis lulus dan 13 rute metadata mengembalikan HTTP 200 pada pengujian langsung menggunakan TMDB.
- PRD, TRD, dan dokumen konteks ditulis.

## Berikutnya

1. Inisialisasi aplikasi Next.js dan lockfile. Verifikasi konfigurasi klien gateway server-only.
2. Buat kamus UI dan fondasi token desain. Bangun beranda, katalog, dan pencarian.
3. Konfirmasi daftar musim dengan pengelola gateway. Bangun detail, trailer, dan pemutar guest.
4. Uji demo desktop dan ponsel dalam dua bahasa, lalu ulangi smoke test dari deployment yang dipakai showcase.

## Keputusan terbuka

- Kontrak daftar musim pada detail serial.
- Palet, font, pustaka UI, dan tema awal.
- Implementasi ambient mode dan kebutuhan penyedia video cadangan.
- Ketersediaan embed dan izin penayangan judul demo, serta hasil verifikasi playback di browser.

## Keputusan yang tercatat

Rilis pertama memakai Guest Mode, metadata server-to-server melalui OpenAPI Sanxnn, Indonesia sebagai bahasa default, serta VidSrc sebagai penyedia awal. Prefiks bahasa dan ambient berbasis artwork adalah usulan TRD. Pengujian gateway sebelumnya dilakukan di workspace dengan Redis dinonaktifkan. Deployment publik belum diverifikasi.

[PRD](../PRD.md) · [TRD](../TRD.md)
