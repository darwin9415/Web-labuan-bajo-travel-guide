# The Bajo Field Guide

Panduan perjalanan satu halaman yang responsif untuk Labuan Bajo, Taman Nasional Komodo, dan Flores. Situs dibuat dengan HTML, CSS, dan JavaScript statis; tidak memerlukan backend atau proses build.

## Memasang dari ZIP

1. Ekstrak **seluruh isi ZIP langsung ke akar repositori** GitHub Pages Anda (folder yang berisi berkas situs), bukan hanya `index.html` dan bukan di dalam folder pembungkus baru.
2. Pastikan folder `assets/` ikut terunggah bersama `index.html`, `styles.css`, `data.js`, dan `app.js`.
3. Commit dan push semua berkas ke cabang/ direktori yang digunakan GitHub Pages.

Struktur arsip sudah menempatkan `index.html` di akar ZIP. Foto-foto utama tersimpan di `assets/images/`, sehingga situs tetap menampilkan foto tanpa koneksi internet setelah semua isi arsip terpasang. URL cadangan Wikimedia Commons akan dicoba otomatis jika foto lokal tidak ditemukan.

## Menjalankan lokal

Buka `index.html` di browser modern atau jalankan server statis dari folder ini:

```sh
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Isi

- `index.html` — konten halaman, navigasi, dan metadata
- `styles.css` — tata letak editorial responsif
- `data.js` / `app.js` — destinasi, ide perjalanan, foto kategori, direktori, pencarian, dan filter
- `assets/images/` — foto lokal destinasi dan suasana kategori
- `IMAGE_CREDITS.csv` — pencipta, lisensi, sumber, dan keterangan perubahan tiap foto
- `manus-routes.json` — manifest rute halaman tunggal

Foto berasal dari Wikimedia Commons dengan sumber dan lisensi yang dicantumkan di situs serta di `IMAGE_CREDITS.csv`. Foto kategori makanan, penginapan, kapal, dan satwa hanya ilustrasi umum—bukan foto khusus setiap usaha yang muncul dalam direktori. Informasi usaha dan ide perjalanan bersifat informasional; konfirmasikan aturan taman, rute, harga, jadwal, kondisi keselamatan, jam buka, dan ketersediaan kepada pihak setempat sebelum bepergian.
