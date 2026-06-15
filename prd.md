PRD Lengkap (Revisi & Penyempurnaan)
1. Tujuan Proyek
Membangun landing page katalog digital yang eye-catching dan mencerminkan identitas brand Peachy Bloom (Press On Nails dan jasa nail art yang bisa home service) untuk memudahkan calon pelanggan memilih desain kuku, booking jasa nail art, dan melakukan pemesanan via WhatsApp.
2. Spesifikasi Fitur Utama
Loading Screen: Animasi full-screen berwarna pink dengan logo Peachy Bloom di tengah (efek pop-up). Durasi 1.5–2 detik sebelum transisi mulus ke halaman utama.
Navigation Bar: Fixed di atas dengan logo Peachy Bloom (1 baris mendatar). Menggunakan glass-effect atau solid border khas Neo-Brutalism.
Katalog Produk: Grid produk dengan kartu bergaya Neo-Brutalism (Border tebal, solid shadow, sudut melengkung).
Detail Produk: Split view (Foto di kiri, Deskripsi & Pilihan Ukuran di kanan).
Form Order & Size Picker: Fitur pemilihan ukuran kuku (XS, S, M, Custom) sebelum tombol "Pesan via WhatsApp" ditekan. Pesan otomatis di WA akan menyertakan detail produk + ukuran yang dipilih.
Footer: Berisi tautan Instagram (@peachybloom1) dan tombol cepat WhatsApp.
3. Panduan Teknis (Untuk Trae)
Tech Stack: Next.js (App Router), Tailwind CSS, Framer Motion (untuk animasi).
Data: File lokal src/data/products.json (ID, Name, Price, Description, Sizes, Image URL).
Style: Palet Warna:
Background: Pink sangat muda/pastel (sesuai background form).
Garis & Teks Utama: Deep Navy / Hampir Hitam (untuk kontras yang tajam).
Aksen & Tombol: Hot Pink / Magenta terang.
Elemen UI (Neo-Brutalism):
Bentuk tombol dan card produk bergaya pill (sangat membulat di ujungnya) atau kotak dengan sudut melengkung.
Gunakan border yang tebal (misal: 3px atau 4px solid Navy).
Shadow (bayangan) tidak boleh blur, melainkan blok warna solid yang digeser sedikit ke kanan bawah (khas gaya retro/Y2K).
Ornamen: Elemen bintang Y2K warna pink (outline) dan kupu-kupu yang disebar di area background kosong.
## 4. Aset
- Logo: `/Users/macbookpro/Documents/trae_projects/peachy bloom/public/asset/Peachy Bloom Logo@2x copy.png`