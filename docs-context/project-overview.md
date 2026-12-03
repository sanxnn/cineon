# Cineon — Ringkasan Proyek

Cineon adalah website streaming film dan serial untuk showcase CV dan portofolio. Aplikasi dibangun dari nol dengan JavaScript dan Next.js. Dua repo lama menjadi referensi pola interaksi dan pemutar. Ukuran keberhasilan utamanya adalah pengalaman yang bisa didemonstrasikan, tanpa target jumlah pengguna publik.

## Tujuan rilis

1. Pengunjung dapat menemukan dan memutar film serta episode tanpa akun.
2. Antarmuka responsif menyediakan bahasa Indonesia sebagai default dan pilihan Inggris, dark mode, serta ambient mode.
3. Metadata datang dari OpenAPI Sanxnn dan kredensial tetap berada di server.

## Alur utama

Beranda atau katalog → pilih judul → baca detail → pilih musim dan episode untuk serial → tonton. Pengunjung yang sudah tahu judul dapat mulai dari pencarian.

## Cakupan

Rilis guest meliputi banner, katalog, pencarian, detail, trailer jika tersedia, pemilihan episode, dan pemutaran melalui FrameXTV secara default dengan enam sumber alternatif. Watchlist dan favorit lintas perangkat masuk fase akun. Riwayat dan progres lintas perangkat masih terbuka. [Daftar sumber](playback-providers.md)

Demo rilis mencakup satu film dan satu episode yang benar-benar diputar, pergantian bahasa di desktop dan ponsel, serta keadaan ketika metadata atau sumber video tidak tersedia.

[PRD](../PRD.md) · [TRD](../TRD.md)
