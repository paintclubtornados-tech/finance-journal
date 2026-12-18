# Finance Journal — Landing Page

Landing page statis untuk aplikasi Android Finance Journal. Tidak menyentuh source code aplikasi di `android/`.

## Isi folder

| File | Keterangan |
|---|---|
| `index.html` | Struktur halaman (semua konten Bahasa Indonesia) |
| `styles.css` | Token desain Mercury: `#171721` / `#ededf3` / `#1e1e2a`, radius 32/40, font display + body |
| `script.js` | Galeri 12 layar (tema Gelap/Terang, panah, keyboard), reveal on scroll |
| `assets/screens/` | Salinan screenshot `dark-*` dan `light-*` dari `design-handoff/` |
| `assets/logo-launcher.svg` | Logo aplikasi |
| `assets/fonts/inter_variable.ttf` | Fallback font (arcadia tidak didistribusikan) |
| `assets/downloads/finance-journal-1.2.apk` | Salinan APK rilis 1.2 dari `dist/` |

## Menjalankan

Buka `index.html` langsung di browser. Tidak butuh server, build, atau internet.

## Deploy

Unggah seluruh isi folder `landing/` ke hosting statis apa pun (Netlify, Vercel, GitHub Pages, Cloudflare Pages). Tidak ada dependensi eksternal.

## Memperbarui rilis

1. Ganti file di `assets/downloads/` dengan APK terbaru.
2. Perbarui tautan `href`, ukuran, dan nomor versi di `index.html` (bagian hero, CTA, FAQ).
