# Mockup CMS & PPDB SMP Muhammadiyah Bangkinang Kota

## Menjalankan
Partial HTML dimuat dengan fetch(), jadi harus lewat server lokal:
- VS Code: klik kanan index.html > Open with Live Server
- Python: `python -m http.server 8000`, lalu buka http://localhost:8000
- Laragon/XAMPP: salin folder ke www / htdocs

## Struktur
- index.html : kerangka dan daftar include
- partials/  : tampilan per halaman, section, dan modal
- css/       : gaya kustom
- js/data/   : data contoh
- js/core/   : navigasi, tab admin, modal, toast
- js/modules/: logika per fitur
- js/main.js : pemuat partial dan inisialisasi
