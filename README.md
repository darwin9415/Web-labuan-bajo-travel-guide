# Bajo Guide — Labuan Bajo Travel Guide (Premium Rebuild)

Situs panduan perjalanan premium untuk Labuan Bajo & Taman Nasional Komodo.
Statis, tanpa framework, tanpa build step. Siap deploy ke GitHub Pages / Netlify / Cloudflare Pages.

## Struktur
```
index.html        — Halaman utama (Bahasa Indonesia, default)
en|de|es|fr|it|pt|ms|ru|zh|ar.html — Versi bahasa lain (ar = RTL)
assets/img/       — Gambar teroptimasi (jpg/webp), dipisah dari HTML
robots.txt        — Instruksi crawler
sitemap.xml       — Peta situs
IMAGE_CREDITS.csv — Atribusi lisensi gambar
README.md         — Dokumen ini
```

## Deploy ke GitHub Pages
1. Push isi folder ini ke branch `main` repo `Web-labuan-bajo-travel-guide` (atau repo baru).
2. Settings → Pages → Source: `main` / root.
3. Selesai — situs live dalam ±1 menit.

## Perbaikan utama vs versi lama
- `index.html` 5,65 MB → **70 KB** (47 gambar base64 diekstrak ke `assets/img/`, lazy-loaded).
- Total transfer halaman utama turun ±98% pada first load.
- `<html lang>` benar di semua 11 halaman; `dir="rtl"` untuk Arab.
- `hreflang` + `canonical` + Open Graph/Twitter card lengkap.
- Aset gambar fisik → dapat di-cache oleh browser & terindeks Google Images.
- Semua referensi aset tervalidasi (0 missing).

## Pengembangan lanjutan
- Tambah terjemahan sungguhan per bahasa (saat ini konten fallback ke EN/ID di halaman non-id/en).
- Ganti nomor WhatsApp (`WA` di dalam `<script>` index.html) bila berubah.
- Font Google (Fraunces + Plus Jakarta Sans) — pertimbangkan self-host untuk LCP lebih cepat.
