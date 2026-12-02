# Standar Kode

## JavaScript dan Next.js

- Gunakan JavaScript ES Modules. Gunakan JSDoc untuk bentuk data lintas modul jika membantu pembaca. Validasi input URL dan payload eksternal saat runtime.
- Gunakan Server Components untuk metadata, dan Client Components untuk kontrol yang membutuhkan interaksi browser. Tandai modul gateway sebagai server-only.
- Pisahkan pengambilan data, presentasi, dan pembentukan URL embed. Gunakan daftar endpoint tetap dan API URL untuk membangun query.
- Pertahankan filter dan halaman di URL. Reset halaman saat filter berubah. Jangan anggap hasil kosong dan kegagalan gateway sebagai status yang sama.

## Data, akses, dan konfigurasi

- Gunakan `SANXNN_API_BASE_URL` dan `SANXNN_API_TOKEN` di server. Sertakan template env dengan placeholder ketika proyek diinisialisasi.
- Render poster dan backdrop dari kontrak gateway. Tangani URL yang kosong dan batasi host eksternal yang digunakan.
- Untuk gangguan sementara, pertahankan input dan hormati `Retry-After` jika tersedia. Kegagalan kredit atau trailer tidak menghilangkan detail utama.
- Simpan preferensi guest di sisi pengguna. Watchlist dan favorit tersinkron menjadi tanggung jawab fase akun.

## UI dan pemeriksaan

- Ambil teks antarmuka dari kamus. Pakai CSS custom properties untuk warna, jarak, dan tipografi.
- Gunakan kontrol semantik, fokus keyboard yang terlihat, dan hormati `prefers-reduced-motion`.
- Commit lockfile saat inisialisasi. Verifikasi lint, build, dan alur yang berubah melalui entry point normal.

[Arsitektur](architecture.md) · [UI](ui-context.md) · [TRD](../TRD.md)
