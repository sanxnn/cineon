# Konteks UI Cineon

## Tema dan identitas

Gunakan Netflix, Disney+, dan Prime Video untuk referensi hierarki banner, deretan poster, dan perpindahan ke pemutar. Cineon memiliki palet, tipografi, dan komposisi visual sendiri. Dark mode dan ambient mode termasuk cakupan. Implementasi saat ini memakai tema gelap secara default, Inter Variable, ikon Lucide, dan aksen tombol yang memenuhi kontras teks normal. Tema terang tetap tersedia sebagai preferensi.

## Token yang diusulkan

| Peran | Token | Status |
|---|---|---|
| Latar dan permukaan | `--bg-base`, `--bg-surface` | Nilai ditentukan saat desain |
| Teks | `--text-primary`, `--text-muted` | Kontras diuji pada kedua tema dan di atas banner |
| Interaksi | `--accent-primary`, `--border-default`, `--focus-ring` | Nilai ditentukan saat desain |
| Status | `--state-error`, `--state-success` | Disertai teks atau ikon bermakna |
| Tipografi dan bentuk | `--font-sans`, `--radius-control`, `--radius-card`, `--radius-overlay` | Font dan ukuran final terbuka |

## Tata letak dan perilaku

- Navigasi memakai rail di desktop dan bar horizontal di ponsel. Alur guest menyediakan Beranda, Film, Serial, dan Cari.
- Beranda memprioritaskan banner yang dapat dipilih dan deretan poster yang bisa digulir. Kartu tetap dapat dikenali saat gambar tidak tersedia.
- Katalog dan pencarian mempertahankan konteks filter dan halaman di URL. Status memuat, kosong, dan gagal memiliki tampilan berbeda.
- Detail menempatkan tindakan Tonton dan pilihan musim atau episode dekat informasi judul. Bagian kredit dan trailer dapat dimuat terpisah.
- Halaman tonton memberi prioritas pada video dan kontrol. Daftar episode berada di samping video pada desktop lebar dan ditumpuk pada ponsel. Pemilih sumber menampilkan FrameXTV sebagai default dan enam alternatif. Ambient memakai cahaya dekoratif dari artwork judul. Pengguna dapat mematikannya. Lapisan dekoratif tidak menangkap input.
- Pertahankan posisi halaman saat mengganti bahasa. Uji panjang teks Indonesia dan Inggris, navigasi keyboard, dan pengurangan gerakan.
- Tunda gambar di luar viewport dan tetapkan rasio banner, poster, serta pemutar untuk mengurangi pergeseran layout.

[PRD](../PRD.md) · [TRD](../TRD.md)
