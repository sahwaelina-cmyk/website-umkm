# Dapur Mak Win - Website UMKM

Website multi-halaman untuk usaha katering rumahan Dapur Mak Win (Pekalongan). Proyek ini dikerjakan untuk mata kuliah Pemrograman Web I dan dikembangkan bertahap dari pertemuan P01 sampai P15.

- **Live demo:** https://sahwaelina-cmyk.github.io/website-umkm/
- **Repository:** https://github.com/sahwaelina-cmyk/website-umkm
- **Pembuat:** Sahwa Elina, Informatika, UIN K.H. Abdurrahman Wahid Pekalongan

## Tujuan dan Target Pengguna

Website ini membantu calon pelanggan melihat menu nasi kotak, paket prasmanan, dan jajan pasar, mengecek harga, lalu menghubungi usaha lewat form kontak atau WhatsApp. Target penggunanya adalah warga sekitar dan pemesan acara kantor, arisan, atau hajatan, yang umumnya membuka situs lewat ponsel.

Data pada website (produk, harga, nomor WhatsApp) bersifat dummy untuk keperluan pembelajaran.

## Halaman

| Halaman | Isi |
| --- | --- |
| `index.html` | Beranda: hero, menu unggulan, jam buka, lokasi, kontak singkat |
| `tentang.html` | Cerita usaha dan nilai yang dibawa |
| `produk.html` | Katalog produk dari JSON, filter kategori, produk pilihan, tabel harga, FAQ |
| `galeri.html` | Foto usaha dan audio suasana dapur |
| `kontak.html` | Form kontak dengan validasi, preferensi kontak, preview data |

## Fitur

- Navigasi konsisten di semua halaman, dengan menu hamburger pada layar kecil (`js/nav.js`).
- Layout responsif mobile-first dengan CSS Grid dan Flexbox, memakai design token (CSS variables).
- Katalog produk dimuat dengan `fetch` dan `async/await` dari `data/products.json`, lengkap dengan status loading, berhasil, kosong, dan gagal (`js/catalog-api.js`). Tiap kartu menampilkan harga, minimal pemesanan (`minPorsi`), dan ketersediaan (`ketersediaan`).
- Filter produk berdasarkan kategori, termasuk tampilan kosong jika kategori belum punya produk.
- Form kontak dengan validasi yang aksesibel: pesan error per kolom, `aria-describedby`, dan validasi saat fokus meninggalkan kolom (`js/form.js`).
- Preferensi kontak disimpan di `localStorage` dan bisa dihapus.
- Tabel harga yang dapat digulir dan difokus dengan keyboard pada layar sempit.
- Accordion FAQ memakai Bootstrap 5.
- Audio suasana dapur dengan `controls`, teks penjelas, dan teks fallback.
- HTML semantik: landmark, heading berurutan, `alt` pada gambar, dan skip link.
- Tombol filter produk memakai `aria-pressed` agar statusnya terbaca pembaca layar, dan jumlah hasil diumumkan lewat `aria-live`.
- Favicon dan meta description pada kelima halaman, serta palet warna biru lembut yang tetap lolos kontras Lighthouse.
- Estimasi biaya pesanan di halaman Kontak: opsi paket dimuat dari `data/products.json`, total dihitung dari harga x jumlah porsi, dan jumlah divalidasi terhadap `minPorsi` paket (`js/form.js`).

## Teknologi

- HTML5, CSS3, JavaScript (tanpa framework)
- Bootstrap 5.3.8 dan Bootstrap Icons 1.11.3 (via CDN, hanya di `produk.html`)
- Git dan GitHub Pages

## Struktur Folder

```
website-umkm/
├── index.html
├── tentang.html
├── produk.html
├── galeri.html
├── kontak.html
├── css/
│   └── style.css
├── js/
│   ├── nav.js          # menu hamburger
│   ├── catalog-api.js  # katalog produk dari JSON (produk.html)
│   ├── form.js         # validasi form dan preferensi (kontak.html)
│   └── app.js          # tombol promo (index.html)
├── data/
│   └── products.json
└── assets/
    ├── images/
    └── audio/
```

## Cara Menjalankan

1. Clone repository:
   ```bash
   git clone https://github.com/sahwaelina-cmyk/website-umkm.git
   ```
2. Buka folder proyek di VS Code.
3. Jalankan dengan ekstensi Live Server (klik kanan `index.html`, pilih **Open with Live Server**).

Gunakan Live Server atau server lokal lain, bukan membuka file langsung, karena katalog produk memuat `data/products.json` dengan `fetch`.

## Sumber Aset

- **Audio:** "Kitchen Cooking Show Music" oleh alex-morgan, Pixabay (Pixabay Content License). https://pixabay.com/id/music/lofi-kitchen-cooking-show-music-583291/
- **Foto produk dan galeri:** seluruhnya dari Pexels (Pexels License): `nasi-kotak.jpg` oleh Roy Renomeron, `proses-masak.jpg` oleh tahaasamett, dan `jajan-pasar.jpg` oleh Syam Arif.
- **Ikon:** Bootstrap Icons (lisensi MIT)

## Pengembangan Mandiri UAS

- Identitas visual baru (palet biru) menggantikan palet contoh.
- Data disesuaikan untuk katering: `minPorsi` dan `ketersediaan`, plus kategori Minuman.
- Estimasi biaya pesanan: pelanggan memilih paket dan jumlah porsi, total dihitung otomatis, dan jumlah di bawah minimal ditolak dengan pesan error yang aksesibel.
- Aksesibilitas tambahan: `aria-pressed` pada filter dan `aria-live` pada ringkasan hasil.

## Riwayat Pengembangan

Proyek dikembangkan bertahap dan riwayat Git dipertahankan. Beberapa tonggak penting:

- P01 sampai P08: fondasi HTML, CSS, layout, dan responsif mobile-first (dikumpulkan pada commit `648bfd1`).
- P09 sampai P10: JavaScript dasar, render produk, filter, function, dan array methods.
- P11 sampai P12: form dengan validasi aksesibel dan penyimpanan preferensi di `localStorage`.
- P13: katalog dimuat dari JSON dengan `fetch`.
- P14: integrasi Bootstrap 5 secara selektif.
- Perbaikan sesuai masukan dosen: navbar konsisten, validasi saat fokus hilang, audio galeri, dan menu hamburger (commit `2e4083b`).
- Penyempurnaan UAS: katalog diperkaya data katering (minimal pesan dan ketersediaan), tombol filter diberi `aria-pressed`, favicon dan meta description ditambahkan, palet warna diganti menjadi biru lembut, serta estimasi biaya pesanan dengan validasi minimal porsi.

**Commit versi final P15:** `5b9126e`

## Catatan Pengujian

**HTML validator (validator.w3.org/nu):** lima halaman (Beranda, Tentang, Produk, Galeri, Kontak) menghasilkan 0 error dan 0 warning. Hanya ada pesan Info tentang trailing slash pada elemen void, yang tidak memengaruhi fungsi sehingga tidak diperbaiki.

**Lighthouse (Beranda, Mobile, Navigation):**

| Kategori | Sebelum | Sesudah |
|---|---|---|
| Performance | 73 | 95 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 91 | 91 |

LCP turun dari 10,0 detik menjadi 2,9 detik.

Pada tahap UAS, Lighthouse Accessibility diuji ulang di Beranda dan Produk (Live Server, Mobile) setelah palet warna diganti: skor tetap 100 pada keduanya.

**Perbaikan yang dikerjakan:** kompres tiga foto (nasi-kotak, proses-masak, jajan-pasar) dari sekitar 4,6 MB menjadi sekitar 725 KB tanpa mengubah nama file dan rasio gambar. Pada tahap UAS ditambahkan favicon dan meta description di kelima halaman.

**Isu yang belum diperbaiki:**
- Cache lifetimes: pengaturan cache ada di server GitHub Pages dan tidak bisa diubah dari proyek.
- Catatan Info dari Chrome DevTools tentang `loading="lazy"` pada satu gambar produk. Ini bukan error, karena gambarnya sudah memiliki `width`, `height`, dan `alt`.

## Keterbatasan

- Data produk, harga, dan nomor WhatsApp hanya contoh (dummy).
- Form kontak belum mengirim data ke server; hasilnya hanya ditampilkan sebagai preview.
- Ketersediaan produk (`Tersedia`, `Habis`) diatur manual di `data/products.json`, bukan dari sistem stok sungguhan. Estimasi biaya hanya perkiraan dan tidak mengirim pesanan ke server. Dapur Mak Win adalah usaha rekaan untuk keperluan UAS.