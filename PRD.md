# PRD Cineon — Rebuild dari Nol

**Versi 0.1 · Rilis pertama (Guest Mode)**

Cineon adalah website streaming film dan serial sekaligus proyek eksperimen untuk showcase CV dan portofolio. Keberhasilan rilis diukur dari kualitas desain, pengalaman menonton, dan integrasi teknis yang dapat didemonstrasikan. Jumlah pengguna publik bukan target rilis.

Cineon dibangun dari nol menggunakan JavaScript dan Next.js. Kedua repo Cineon terdahulu menjadi referensi pengalaman dan integrasi pemutar. Metadata film dan serial mengikuti kontrak OpenAPI Sanxnn `/v1`. [Kontrak OpenAPI Sanxnn](https://github.com/sanxnn/OpenAPI/blob/a068c7b/PRD.md)

## 1. Pengalaman utama

Pengunjung dapat membuka Cineon, menemukan judul, dan menonton langsung tanpa membuat akun. Beranda mengutamakan banner dan poster untuk membantu pengunjung memilih tontonan. Pencarian menyediakan jalur langsung bagi pengunjung yang sudah tahu judulnya. Tampilan pemutar memberi ruang pada video dan kontrol yang relevan.

Cineon dirancang untuk web responsif. Bahasa Indonesia menjadi default dan pengguna dapat beralih ke bahasa Inggris. Pilihan bahasa berlaku pada navigasi, kontrol, pesan kesalahan, dan status fitur. Judul dan sinopsis memakai bahasa metadata yang tersedia dari gateway.

## 2. Cakupan rilis pertama

| Area | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| Beranda | Banner pilihan dan deretan poster film serta serial. | Banner dan poster membuka judul yang benar. Navigasi tetap terbaca di atas gambar terang maupun gelap. Judul dapat dikenali dan dibuka saat aset gambar kosong. |
| Katalog dan pencarian | Pengunjung dapat menjelajahi koleksi atau mencari judul. | Film dan serial dapat dibedakan dan membuka detail yang tepat. Hasil kosong dibedakan dari gangguan layanan. Jika tersedia, filter tetap aktif saat pengguna berpindah halaman katalog. |
| Detail film dan serial | Detail menyediakan informasi untuk memilih tontonan, tombol Tonton, serta pilihan musim dan episode untuk serial. | Tombol Tonton membuka film atau episode yang dipilih. Pengunjung dapat berpindah episode dan kembali ke detail judul. |
| Streaming guest | Film dan episode diputar langsung di Cineon tanpa akun. FrameXTV menjadi sumber default dan pengguna dapat memilih sumber lain. | Satu film dan satu episode dapat diputar tanpa login saat demo. Jika sumber tidak tersedia, tampilkan pesan dan tindakan untuk mencoba lagi atau kembali ke detail. |
| Tema, bahasa, dan ambient mode | Sediakan dark mode, ambient mode, dan pilihan Indonesia–Inggris. | Bahasa dapat diubah dari halaman yang sama. Dark mode menjaga kontras. Ambient mode dapat dinonaktifkan dan kontrol pemutar tetap dapat digunakan. |

### Fase akun

Watchlist dan favorit membutuhkan akun dan tersinkron saat pengguna berpindah perangkat. Autentikasi dan penyimpanan akun dijadwalkan setelah rilis guest. Riwayat dan progres lintas perangkat belum ditetapkan.

## 3. Arah desain

- Gunakan Netflix, Disney+, dan Prime Video sebagai referensi pola navigasi, hierarki banner, deretan poster, dan transisi menuju pemutar. Cineon memiliki palet, tipografi, ikonografi, dan komposisi visualnya sendiri.
- Definisikan warna permukaan, aksen, skala tipografi, jarak, dan perlakuan gambar secara konsisten untuk katalog, detail, dan pemutar. Sertakan desain untuk keadaan memuat, kosong, dan gagal.
- Gunakan animasi untuk memperjelas perubahan fokus dan perpindahan tampilan. Hormati preferensi perangkat untuk mengurangi gerakan.
- Ambient mode diusulkan memakai cahaya latar dari poster atau backdrop. Efek yang mengikuti frame video bergantung pada kemampuan pemutar lintas origin dan memerlukan verifikasi.

## 4. Integrasi dan dependensi

**Metadata.** Browser mengakses server Next.js. Server Cineon memakai token gateway untuk mengakses OpenAPI Sanxnn, dan gateway menyimpan kredensial TMDB. Beranda, katalog, pencarian, detail, dan daftar episode memakai kontrak gateway yang sama. Seluruh 13 rute metadata sudah diuji dengan data TMDB asli di workspace. Cineon juga telah diuji terhadap gateway HTTPS produksi dari workspace. Uji dari deployment showcase tetap menjadi kriteria rilis.

**Pemutaran.** Integrasi pemutar terpisah dari metadata. Identitas film dan episode dipetakan ke sumber yang sesuai melalui pilihan sumber pemutaran. FrameXTV menjadi default. Ketersediaan judul serta izin penggunaan dan penayangan perlu diverifikasi untuk kebutuhan showcase. Kompatibilitas dan ketersediaan sumber alternatif perlu diverifikasi. [Daftar sumber](docs-context/playback-providers.md)

## 5. Definisi rilis berhasil

1. **Alur guest dapat didemonstrasikan.** Pengunjung menemukan film dari beranda dan memutarnya. Pengunjung kemudian mencari serial, memilih episode, dan menontonnya tanpa akun.
2. **Antarmuka konsisten pada desktop dan ponsel.** Banner, poster, tema, animasi, dan ambient mode berfungsi bersama. Alur utama tersedia dalam bahasa Indonesia dan Inggris, termasuk ketika gambar atau sumber video tidak tersedia.
3. **Integrasi dapat dibuktikan.** Aplikasi demo mengambil metadata dari OpenAPI Sanxnn, menjaga kredensial di server, serta menangani kegagalan gateway atau pemutar dengan pesan yang dapat dipahami.

## 6. Keputusan desain yang masih terbuka

- Review visual lanjutan dengan Inter Variable dan tema gelap sebagai default.
- Validasi ambient berbasis artwork pada perangkat demo.
- Ketersediaan pemutaran dan kompatibilitas embed tiap sumber.
