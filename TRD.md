# TRD Cineon — Rebuild dari Nol

**Versi 0.1 · Rilis Guest Mode**

**Dokumen induk** [PRD Cineon](./PRD.md)

## 1. Arsitektur dan cakupan

Cineon dibangun sebagai aplikasi web baru menggunakan JavaScript ES Modules, React, dan Next.js App Router pada runtime Node.js. Gunakan rilis stabil yang masih didukung, pin versi runtime, dan commit lockfile saat inisialisasi. Versi dari repo lama tidak menjadi acuan pemilihan dependensi.

- **Metadata** mengalir dari browser ke server Next.js, lalu ke OpenAPI Sanxnn `/v1` dan TMDB. Server Components memanggil klien gateway secara internal. Pencarian awal memakai URL dan render server sehingga tidak memerlukan endpoint proxy terpisah.
- **Pemutaran** dimuat dari penyedia embed melalui browser setelah pengguna membuka halaman tonton. FrameXTV menjadi default, dengan enam sumber alternatif yang dipilih manual. Registry provider mendefinisikan URL dan origin CSP. [Kontrak pemutaran](docs-context/playback-providers.md)
- **Preferensi guest** mencakup bahasa, tema, dan ambient mode. Simpan preferensi tema dan ambient di cookie atau penyimpanan browser. Guest Mode berjalan tanpa basis data. Autentikasi, watchlist, favorit, dan sinkronisasi akun masuk fase selanjutnya.

## 2. Rute dan pembagian kode

Rute memakai prefiks bahasa `/id` dan `/en`. Root mengarah ke `/id`. Pemilih bahasa mempertahankan halaman dan query yang sedang dibuka. Gunakan atribut `lang` yang sesuai pada dokumen.

| Rute setelah prefiks bahasa | Tanggung jawab |
|---|---|
| `/` | Banner, tren film, dan tren serial |
| `/movies`, `/tv` | Katalog, genre, pengurutan, dan paginasi |
| `/search?q=…&type=all&page=1` | Pencarian dan tautan hasil menurut jenis media |
| `/movie/[id]`, `/tv/[id]?season=…` | Detail, trailer, kredit, dan pilihan musim atau episode |
| `/watch/movie/[id]`, `/watch/tv/[id]/[season]/[episode]` | Pemutar film atau episode dan navigasi kembali |

Pisahkan rute pada `src/app`, UI bersama pada `src/components`, klien gateway server-only pada `src/lib/gateway`, pemetaan penyedia pada `src/lib/playback`, dan kamus antarmuka pada `src/i18n`. Gunakan Server Components untuk permintaan metadata. Gunakan Client Components untuk interaksi seperti banner, pilihan tema, ambient mode, dan status pemutar.

## 3. Kontrak metadata

Sumber kontrak adalah skema `/openapi.json` gateway pada deployment yang dipakai Cineon. Tabel berikut merujuk implementasi yang diverifikasi di workspace. [Gateway commit a068c7b](https://github.com/sanxnn/OpenAPI/blob/a068c7b/app/tmdb.py)

| Fitur | Endpoint dan pemetaan |
|---|---|
| Tren | `/v1/movies/trending` dan `/v1/tv/trending` menerima `window=day\|week` dan `page`. |
| Katalog | `/v1/movies` dan `/v1/tv` menerima `page`, `genre`, dan `sort`. Nilai sort yang tersedia ialah `popularity.desc`, `popularity.asc`, dan `vote_average.desc`. |
| Pencarian | `/v1/search` menerima `q` sepanjang 1–200 karakter, `type=all\|movie\|tv`, dan `page`. |
| Detail | `/v1/movies/{id}` dan `/v1/tv/{id}` menyediakan ringkasan beserta `genre_ids`. |
| Musim dan episode | `/v1/tv/{id}/seasons/{season_number}` mengembalikan satu musim dan daftar episode. Musim 0 valid. |
| Genre | `/v1/genres?type=movie` atau `/v1/genres?type=tv`. Parameter `type` wajib. |
| Kredit dan trailer | Akhiran `/credits` mengembalikan `cast` dan `crew`. Akhiran `/videos` mengembalikan daftar referensi video. |

Gunakan pasangan `media_type` dan `id` sebagai identitas kartu dan penentu tautan detail. Gunakan `poster_url` dan `backdrop_url` dari gateway serta placeholder ketika nilainya kosong. Paginasi berdasarkan `items`, `page`, dan `has_next`, dengan rentang halaman 1–500. Pada pencarian gabungan, `has_next=true` tetap mengizinkan navigasi ketika halaman saat ini kosong. Simpan filter di URL dan reset halaman ke 1 saat filter berubah.

### Prasyarat daftar musim

Pada audit gateway produksi, detail serial mengembalikan ringkasan dan `genre_ids`. Respons belum memuat `seasons`. Cineon memakai input nomor musim dan membuka musim 1 secara default. Endpoint musim menerima nomor 0 untuk spesial. Jika gateway menambahkan `seasons` dengan `season_number` dan `title`, Cineon memakai pemilih daftar dan memilih musim reguler pertama secara default. [Skema produksi](https://api.sanxnn.my.id/openapi.json)

### Bahasa dan metadata

Kamus UI menggunakan kode `id` dan `en`. Gateway saat ini tidak mendokumentasikan parameter bahasa pada rute metadata tersebut. Tampilkan metadata sebagaimana dikembalikan gateway dan gunakan locale UI untuk format tanggal. Pelokalan metadata memerlukan perubahan kontrak terpisah jika dibutuhkan.

## 4. Konfigurasi, cache, dan penanganan kegagalan

| Variabel server Cineon | Penggunaan |
|---|---|
| `SANXNN_API_BASE_URL` | Origin gateway, misalnya `https://api.sanxnn.my.id` untuk produksi. Modul klien menambahkan prefiks `/v1`. |
| `SANXNN_API_TOKEN` | Bearer token milik aplikasi Cineon. |

Validasi kedua nilai saat server memulai atau pertama mengakses klien gateway. Gunakan template dan panduan deployment di akhir bagian ini. Modul gateway menggunakan origin konfigurasi dan daftar rute tetap, memvalidasi ID dan parameter, memasang batas waktu, serta mengirim Authorization hanya ke origin gateway. Jauhkan token dari `NEXT_PUBLIC_*`, HTML, dan log. Batasi host gambar dan frame ke penyedia yang dipakai. Gunakan deployment HTTPS dan ikutkan atribusi TMDB sesuai ketentuan yang berlaku.

Gunakan cache metadata di gateway sebagai kebijakan awal. Panggilan Cineon memakai `cache: "no-store"` pada fase pertama agar data dan kegagalan mudah diverifikasi. Jalankan permintaan tren film dan serial secara paralel. Kredit dan trailer merupakan data tambahan yang dapat gagal secara independen. Ukur latensi dan kuota sebelum menentukan kebijakan cache tambahan.

| Situasi | Perilaku Cineon |
|---|---|
| Query kosong atau parameter tidak valid | Tampilkan formulir atau pesan input yang relevan. Gunakan nilai default hanya untuk parameter opsional yang kosong. |
| `200` dengan daftar kosong | Tampilkan keadaan kosong. Pertahankan navigasi halaman berikutnya jika `has_next` bernilai benar. |
| `404` | Tampilkan halaman judul, musim, atau episode tidak ditemukan. |
| `401` dari gateway | Laporkan kesalahan konfigurasi di server dan tampilkan pesan layanan tidak tersedia kepada pengguna. |
| `503`, batas waktu, atau payload tidak sesuai | Pertahankan input dan tampilkan tindakan coba lagi. Hormati `Retry-After` ketika tersedia. |
| Gangguan parsial | Tampilkan bagian yang berhasil. Beri status pada bagian yang gagal. |

Log kegagalan gateway memuat nama operasi, status, durasi, dan request ID bila tersedia. Authorization dan nilai pencarian mentah tidak dicatat. [Konfigurasi dan deployment](docs-context/configuration.md)

## 5. Pemutar, tema, dan performa

- Bangun URL embed dari jenis media, ID TMDB, dan nomor musim serta episode yang telah divalidasi. Verifikasi episode terhadap daftar episode pada respons musim. URL embed berasal dari konfigurasi penyedia, bukan dari input URL pengguna.
- Rendarkan iframe hanya di halaman tonton. Uji izin fullscreen, navigasi, dan aturan pembatasan iframe dengan penyedia yang aktif. Peristiwa `load` menandakan frame dimuat. Status video berhasil diputar memerlukan sinyal resmi penyedia atau verifikasi manual. Sediakan jalur coba lagi dan kembali ke detail bila penyedia tidak mengirim status kesalahan.
- Implementasikan tema dengan CSS custom properties dan komponen bersama. Usulan awal ambient mode memakai lapisan cahaya dekoratif dari artwork yang tidak menangkap interaksi. Hormati `prefers-reduced-motion` dan sediakan toggle.
- Sajikan artwork melalui rute same-origin Cineon dengan origin tetap `image.tmdb.org`, ukuran `w500` atau `w780`, dan cache browser. Rute tidak membawa kredensial gateway. Prioritaskan gambar banner utama. Tunda pemuatan gambar di luar viewport dan tetapkan rasio banner, poster, serta pemutar untuk mengurangi pergeseran layout.
- Verifikasi ketersediaan, kompatibilitas embed dan izin penayangan untuk judul showcase. Verifikasi setiap sumber sesuai matriks pemutaran. Tema gelap menjadi default dan tema terang tersedia sebagai preferensi.

## 6. Verifikasi dan urutan implementasi

1. **Fondasi.** Siapkan Next.js, konfigurasi server, rute bahasa, kamus UI, dan token desain. Lulus lint, build, dan smoke test gateway dari runtime Cineon.
2. **Katalog.** Verifikasi bentuk respons menggunakan fixture dan smoke test gateway asli. Uji tren parsial, pencarian kosong dan gagal, navigasi hasil campuran, paginasi dengan filter, dan fallback gambar.
3. **Detail dan tonton.** Pastikan daftar musim tersedia di gateway. Uji detail dengan kredit atau trailer gagal, pemilihan musim 0, validasi episode, serta akses rute tonton langsung. Verifikasi secara manual satu film dan satu episode benar-benar diputar tanpa akun.
4. **Showcase.** Jalankan alur dari beranda ke film dan dari pencarian ke episode pada desktop dan viewport ponsel. Uji navigasi keyboard, bahasa Indonesia dan Inggris, dark mode, ambient mode, preferensi gerakan, dan pesan ketika penyedia gagal. Pastikan kredensial absen dari bundle dan respons browser. Ulangi smoke test terhadap gateway HTTPS dari deployment Cineon.

Dokumen ini menetapkan rancangan teknis. Pemilih daftar musim menunggu field `seasons` di produksi. Verifikasi pemutaran aktual masih perlu dituntaskan.
