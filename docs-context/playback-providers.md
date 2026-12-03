# Kontrak sumber pemutaran Cineon

**Verifikasi endpoint dari workspace · 3 Desember 2026**

Cineon memakai FrameXTV secara default untuk film dan episode. Enam opsi lain bisa dipilih manual dari halaman tonton. Pilihan mengganti iframe aktif, dan tombol **Coba lagi** memuat ulang sumber terpilih. Metadata tetap berasal dari OpenAPI Sanxnn.

| Sumber | Rujukan | Origin pemutar | Prefix rute | HTTP film / episode |
|---|---|---|---|---|
| FrameXTV (default) | [Halaman API](https://framextv.fun/api), rute publik frontend | `https://framextv.fun` | `/embed` | 200 / 200 |
| VidSrc .sh | [Panduan embed](https://vidsrc.sh/) | `https://vidsrc.sh` | `/embed` | 200 / 200 |
| VidSrc .mov | [Panduan embed](https://vidsrc.mov/) | `https://vidsrc.mov` | `/embed` | 200 / 200 |
| VidAPI | [Contoh iframe resmi](https://vidapi.ru/) | `https://vaplayer.ru` | `/embed` | 200 / 200 |
| VidLink | [Panduan embed](https://vidlink.pro/) | `https://vidlink.pro` | Kosong | 200 / 200 |
| VidNest | [Panduan embed](https://vidnest.fun/) | `https://vidnest.fun` | Kosong | 200 / 200 |
| Videasy | [Panduan embed](https://videasy.xyz/) | `https://videasy.xyz` | `/embed` | 200 / 200 |

Setelah prefix, rute film memakai `/movie/{tmdbId}` dan rute episode memakai `/tv/{tmdbId}/{season}/{episode}`. Uji HTTP mengikuti redirect pada ID film `157336` dan serial `1399/1/5`. Semua URL berakhir pada origin yang tercantum dan merespons HTML. Pemeriksaan header tidak menemukan `X-Frame-Options` atau CSP pembatas frame pada respons contoh. Ini memverifikasi keterjangkauan dokumen embed. Ketersediaan stream, kompatibilitas sandbox, dan fullscreen memerlukan uji browser aktual. Dua domain VidSrc diperlakukan sebagai pilihan sumber. Independensi infrastrukturnya belum terverifikasi.

## Hasil Chromium melalui halaman tonton

| Cakupan | Film | Episode |
|---|---|---|
| FrameXTV · 390 dan 1440 px | TLS gagal | TLS gagal |
| VidSrc .sh, VidSrc .mov, VidAPI, VidLink, VidNest, Videasy · 1440 px | TLS gagal pada setiap sumber | TLS gagal pada setiap sumber |

Chromium workspace melaporkan `ERR_CERT_AUTHORITY_INVALID` sebelum dokumen iframe dapat diperiksa. PLAY-01 dan PLAY-02 masih memerlukan browser yang mempercayai rantai TLS dan judul demo yang boleh ditayangkan. Pada uji simulasi, tombol coba ulang memuat sumber yang sama dan pergantian sumber mempertahankan episode serta tautan kembali.

## Batas integrasi

- Registry menentukan URL dan daftar origin CSP secara bersamaan. URL menggunakan ID TMDB tervalidasi. Browser hanya memuat satu iframe aktif. Token metadata tidak dikirim ke penyedia.
- FrameXTV `/api` membuka halaman penyedia. Cineon memakai rute embed publik dan tidak bergantung pada endpoint internal pemutar.
- Feed katalog penyedia, injeksi subtitle, pengaturan kualitas, dan event pemutaran lintas origin belum menjadi bagian dari kontrak Cineon.
- VidSrc `.sbs` dikeluarkan dari daftar karena daftar sumber sekarang mengikuti tujuh pilihan rilis ini.

[TRD](../TRD.md) · [Tracker verifikasi](progress-tracker.md)
