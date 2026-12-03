# Konteks Arsitektur

| Lapisan | Teknologi dan peran |
|---|---|
| Web | Next.js App Router, React, JavaScript ES Modules, dan runtime Node.js |
| Metadata | Klien server-only Cineon → OpenAPI Sanxnn `/v1` → TMDB |
| Pemutaran | Embed dari registry penyedia dengan FrameXTV sebagai default dan pemilih sumber manual |
| Preferensi guest | Cookie atau penyimpanan browser untuk preferensi UI. Rilis guest berjalan tanpa basis data. |

## Batas sistem

- `src/app` memuat rute dan mengoordinasikan data halaman.
- `src/components` memuat UI bersama dan interaksi browser.
- `src/lib/gateway` memuat autentikasi gateway, validasi input, dan pemetaan respons metadata.
- `src/lib/playback` memetakan judul dan episode yang valid ke penyedia embed.
- `src/i18n` memuat kamus Indonesia dan Inggris.

## Akses dan aturan arsitektur

1. Guest dapat membuka katalog dan pemutar. Token Cineon hanya dipakai server untuk origin gateway yang dikonfigurasi. Kredensial TMDB tetap di gateway.
2. Identitas katalog memakai pasangan `media_type` dan `id`. Gunakan `has_next` untuk menentukan halaman berikutnya, termasuk saat hasil gabungan di halaman berjalan kosong.
3. URL pemutar dibentuk dari penyedia yang dikonfigurasi dan ID tervalidasi. Validasi nomor episode terhadap respons musim. Musim 0 valid.
4. Gunakan cache gateway pada tahap awal sesuai TRD. Log operasi, status, waktu, dan request ID bila tersedia, dengan redaksi kredensial.
5. Detail serial pada gateway yang sudah diperbarui memuat daftar `seasons`. Ketersediaannya telah diverifikasi di workspace. Deployment perlu memakai versi kontrak yang sama untuk mengaktifkan pemilih daftar musim. Bahasa metadata mengikuti data yang tersedia dari gateway.

[TRD dan pemetaan endpoint](../TRD.md)
