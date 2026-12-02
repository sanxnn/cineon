# Alur Kerja Implementasi Cineon

## Mulai dari spesifikasi

Gunakan PRD untuk cakupan produk, TRD untuk rancangan teknis, dan kontrak OpenAPI dari deployment yang digunakan untuk bentuk API. Tracker mencatat bukti kemajuan, keputusan terbuka, dan kendala. Contoh dari repo lama memberi konteks untuk keputusan baru.

## Kerjakan per alur

1. Pilih alur yang bisa diverifikasi, misalnya katalog dengan filter dan paginasi.
2. Periksa parameter gateway, rute pengguna, serta keadaan memuat, kosong, dan gagal yang relevan.
3. Implementasikan perubahan yang diperlukan dan verifikasi melalui entry point normal. Jalankan lint atau build untuk perubahan aplikasi yang terkait.
4. Catat hasil verifikasi dan pekerjaan yang masih terbuka di tracker.

Jika kontrak atau keputusan yang belum tersedia memengaruhi fitur, catat ketergantungannya dan lanjutkan pekerjaan yang independen. Contohnya, fondasi katalog dapat berjalan sambil menunggu field daftar musim. Keputusan yang mengubah cakupan PRD harus dikonfirmasi sebelum diperlakukan sebagai persyaratan.

## Sinkronisasi dokumen

Jika implementasi mengubah batas sistem, kontrak, perilaku pengguna, atau kriteria penerimaan, perbarui dokumen yang bersangkutan. Catat status implementasi berdasarkan hasil pemeriksaan. Perubahan kode gateway merupakan pekerjaan pada repo OpenAPI dengan kontraknya sendiri.

[PRD](../PRD.md) · [TRD](../TRD.md) · [Tracker](progress-tracker.md)
