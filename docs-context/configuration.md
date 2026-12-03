# Konfigurasi dan deployment Cineon

Panduan ini berlaku untuk branch `cineon-rebuild`. Cineon memerlukan Node.js 24 sesuai [versi yang dipin](../.nvmrc), npm, dan akses keluar dari server Next.js ke gateway. Guest Mode berjalan tanpa basis data. OpenAPI Sanxnn produksi sudah berjalan di server terpisah.

## Konfigurasi lokal

Salin [template env](../.env.example) ke `.env.local` di root repo dan isi token aplikasi Cineon yang diterbitkan pengelola gateway. Git mengabaikan `.env.local` dan melacak `.env.example`.

| Variabel | Kebutuhan | Nilai |
|---|---|---|
| `SANXNN_API_BASE_URL` | Wajib untuk metadata | Origin gateway. Contoh produksi `https://api.sanxnn.my.id`. Klien menambahkan `/v1` secara otomatis. |
| `SANXNN_API_TOKEN` | Wajib untuk metadata | Token Bearer aplikasi Cineon untuk origin tersebut. Isi di server atau penyimpanan secret deployment. |

Cineon menyimpan token gateway di sisi server. Kredensial TMDB dikelola oleh OpenAPI Sanxnn. Setelah env berubah, mulai ulang proses Next.js. Jika runtime bergantung pada proxy HTTP(S) lingkungan seperti workspace pengujian, jalankan Node.js 24 dengan `NODE_USE_ENV_PROXY=1` dan konfigurasi proxy serta CA yang sudah disediakan lingkungan. [Dokumentasi gateway produksi](https://api.sanxnn.my.id/docs)

## Deployment uji

1. Gunakan branch `cineon-rebuild`, Node.js dari `.nvmrc`, dan lockfile repository. Jalankan `npm ci`.
2. Pasang kedua variabel gateway di lingkungan server deployment.
3. Jalankan `npm run build`, lalu `npm run start`. Pada container atau preview, gunakan `npm run start -- --hostname 0.0.0.0 --port 3001` jika platform mengarahkan trafik ke port 3001.
4. Sajikan app lewat HTTPS pada host uji. Periksa root mengarah ke `/id`, katalog membaca data produksi, poster tampil, dan URL detail serta episode bisa dibuka langsung.
5. Jalankan smoke test dari bagian berikut. Verifikasi pemutaran aktual dan fullscreen secara terpisah pada desktop dan ponsel. [Matriks sumber](playback-providers.md)

## Smoke test Chromium

Jalankan Cineon lebih dahulu. Smoke test membutuhkan Chromium yang tersedia dan gateway dengan data *Interstellar* serta *Game of Thrones*. Tetapkan variabel ini di shell yang menjalankan tes.

| Variabel uji | Keterangan |
|---|---|
| `CINEON_TEST_URL` | URL Cineon yang sedang berjalan. Default `http://127.0.0.1:3001`. |
| `CHROMIUM_PATH` | Lokasi executable Chromium, misalnya `/usr/bin/chromium`. Bila kosong, Playwright memakai browser yang sudah dipasang melalui `npx playwright-core install chromium`. |

```bash
CINEON_TEST_URL=http://127.0.0.1:3001 CHROMIUM_PATH=/usr/bin/chromium npm run test:smoke
```

Uji mencakup retensi query lintas bahasa, halaman 404 lokal, dan pemulihan iframe simulasi. Untuk demo, catat bukti pemutaran aktual pada [tracker](progress-tracker.md).

## Pemeriksaan saat setup gagal

| Gejala | Pemeriksaan |
|---|---|
| Beranda tampil tetapi metadata gagal dimuat | Periksa koneksi HTTPS dari runtime Cineon dan respons `/health/ready` gateway. Periksa origin dan token server jika log menunjukkan `401`. |
| Input nomor musim tampil | Detail serial produksi saat ini belum menyertakan `seasons`. Masukkan nomor musim yang tersedia. Nomor `0` untuk spesial jika judul menyediakannya. |
| Iframe kosong atau gagal | Coba ulang sumber aktif atau pilih sumber lain. Periksa koneksi perangkat demo, kompatibilitas embed, dan status sumber pada matriks pemutaran. |
