# Flora & Co — Website

Implementasi 5 halaman dari desain Figma, pakai HTML + Tailwind CSS.

## Struktur

```
index.html          Beranda
katalog.html        Katalog 9 produk + filter
produk.html         Detail produk — isi mengikuti ?id= di URL
keranjang.html      Keranjang belanja
checkout.html       Checkout: pengiriman & pembayaran
tentang.html        Tentang Kami, layanan korporat, pusat bantuan
konfirmasi.html     Konfirmasi pesanan

js/data.js          SUMBER DATA TUNGGAL — 9 produk, add-on, pilihan warna
js/site.js          Navbar + footer bersama, state keranjang
js/katalog.js       Render grid, filter, sort
js/produk.js        Mengisi halaman produk dari data.js sesuai ?id=
js/keranjang.js     Render isi keranjang, jumlah, hapus, voucher
js/checkout.js      Ringkasan dari keranjang, validasi, buat pesanan
js/konfirmasi.js    Menampilkan ringkasan pesanan terakhir

styles.css          Tailwind hasil compile — JANGAN diedit manual
src.css             Source CSS (@font-face + komponen). Edit di sini.
tailwind.config.js  Design token: warna, font, shadow, max-width
assets/             Gambar hasil ekstrak dari SVG Figma
fonts/              Playfair Display + Hanken Grotesk (self-hosted)
```

## Alur belanja

```
Beranda / Katalog  →  klik produk  →  produk.html?id=xxx
                                          ↓ Tambah ke Keranjang
                                      keranjang.html
                                          ↓ Lanjut ke Checkout
                                      checkout.html
                                          ↓ Bayar Sekarang
                                      konfirmasi.html  (keranjang dikosongkan)
```

Isi keranjang disimpan di `localStorage` dengan kunci `floraco.cart.v2`,
jadi bertahan saat pindah halaman maupun saat tab ditutup.

## Nambah atau ubah produk

Semua ada di `js/data.js`. Tambahkan satu entri ke objek `PRODUK`:
katalog, halaman detail, rangkaian serupa, dan filter ikut menyesuaikan
tanpa menyentuh HTML.

## Navbar & footer cuma ada di satu tempat

Keduanya di-render dari `js/site.js`. Tiap halaman cukup punya:

```html
<header data-site-header></header>
...
<footer data-site-footer></footer>
<script src="js/site.js"></script>
```

Mau ganti nomor telepon atau tambah menu? Edit `js/site.js` sekali, semua
halaman ikut berubah. Menu aktif ditentukan otomatis dari nama file.

## Nambah produk baru

Buka `js/katalog.js`, tambahkan satu objek ke array `PRODUK`. Semua filter,
sorting, dan kartu produk menyesuaikan sendiri.

## Cara pakai

Langsung buka `index.html` di browser, atau upload seluruh folder ini ke
hosting mana pun (Netlify, Vercel, GitHub Pages, cPanel). Nggak ada build step
yang wajib dijalankan — `styles.css` sudah ter-compile.

## Kalau mau ubah style

```bash
npm install
npx tailwindcss -i src.css -o styles.css --watch    # mode development
npx tailwindcss -i src.css -o styles.css --minify   # build untuk production
```

## Design token (diambil langsung dari file Figma)

| Token | Hex |
|---|---|
| maroon | #780026 |
| maroon-dark | #400010 |
| ink | #1B1C1B |
| ink-muted | #594143 |
| cream | #FBF9F7 |
| cream-alt | #F5F3F1 |
| cream-warm | #F7F6F4 |
| line | #EFEDEC |
| blush | #FFD9DC |
| mint | #C9EAD9 |
| mint-mid | #476558 |
| star | #F59E0B |

Container: `max-w-content` = 1280px dengan `px-16` → area konten 1152px (sama
persis dengan Figma).

## Catatan penting

1. **Gambar low-res DAN sebagian berisi teks/UI yang ikut ter-render.**
   Figma meng-compress jadi ~512px waktu export SVG. Lebih penting lagi:
   6 dari 9 foto produk ternyata screenshot mockup, bukan foto bersih —
   ada tulisan harga dan tombol yang menyatu di dalam gambarnya.

   Perlu diganti foto asli:
   - assets/p-blushing-rose.jpg
   - assets/p-pastel-sunset.jpg
   - assets/p-velvet-crimson.jpg
   - assets/p-angelic-ivory.jpg
   - assets/p-golden-dawn.jpg
   - assets/p-lavender-dream.jpg

   Sudah bersih: p-white-grace.jpg, p-sweet-macaron.jpg, p-pastoral-rose.jpg.

   Timpa dengan nama file yang sama — tidak perlu ubah kode sama sekali.

2. **Font adalah perkiraan.** Teks di SVG sudah di-outline jadi path, jadi nama
   font aslinya tidak terbawa. Dipakai Playfair Display (heading) dan Hanken
   Grotesk (body). Kalau font aslinya beda, ganti di `tailwind.config.js` dan
   `@font-face` di `src.css`.

3. **Nav link dibuat satu baris.** Di Figma "Katalog Bunga" dan "Tentang Kami"
   terlihat wrap dua baris karena constraint frame, bukan intensi desain.

4. **Responsive diturunkan sendiri**, karena tidak ada frame mobile di SVG.
   Breakpoint: < 640px (1 kolom), 640–1024px (2 kolom), > 1024px (desktop penuh).

5. **Penyimpangan yang disengaja dari Figma** (semua gampang dibalikin):
   - Navbar diseragamkan jadi 3 menu + tombol "Pesan Custom" di semua halaman.
     Di Figma tiap halaman punya navbar berbeda (halaman Checkout malah overflow
     dengan logo 3 baris dan 2 tombol Checkout) — itu artefak layout, bukan desain.
   - Filter katalog default tidak tercentang, supaya 9 produk langsung tampil.
     Kalau mengikuti Figma persis, cuma 2 produk yang lolos filter.
   - Form checkout pakai placeholder, bukan data contoh yang sudah terisi.
   - Tombol "Pesan Sekarang" dan kartu produk di Beranda sudah dihubungkan ke
     halaman katalog dan detail produk.

6. **Keranjang disimpan di localStorage**, jadi isinya bertahan antar halaman.
   Belum ada backend — tidak ada transaksi nyata yang diproses di checkout.
