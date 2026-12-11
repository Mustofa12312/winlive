# Cute Digital Board — Interactive Desktop Wallpaper for Windows

**Cute Digital Board** adalah aplikasi wallpaper interaktif berbasis React + TypeScript + Vite yang dirancang untuk berjalan di Windows 10/11 melalui **Lively Wallpaper** (atau langsung di browser modern).

Menggabungkan estetika *corkboard*, *scrapbook pastel*, *sticky notes*, *local calendar*, *to-do list*, *Kanban board*, dan *digital whiteboard* dalam satu ruang kerja desktop pribadi yang ringan, *local-first*, dan tetap berfungsi tanpa koneksi internet.

## Fitur Utama

- **Cute Digital Board Background & Dark Mode**: 5 tema papan (*Cream Corkboard*, *Pastel Scrapbook*, *Study Grid Paper*, *Matcha Desk*, *Cozy Night*) dengan dukungan Dark Mode penuh, pola latar tambahan, *snap-to-grid* visual, *washi tape*, dan *pushpin*.
- **Digital Clock, Greeting & Weather**: Jam digital real-time (24 jam / 12 jam), tanggal lokal (Indonesia/English), sapaan otomatis dengan nama yang dapat diedit, cuaca kota (Open-Meteo + cache offline), serta ringkasan tugas/agenda/catatan hari ini.
- **Local Calendar & Timeline**: Tampilan Bulan, Minggu, dan *Day Timeline* per jam; buat/edit/hapus jadwal kegiatan lengkap dengan warna, rentang waktu, dan **notifikasi toast pengingat aktif**.
- **Digital Sticky Notes & Interactive Stickers**: Catatan tempel bebas dengan *auto-save* indikator, 6 warna pastel, pilihan tempelan (*washi tape* / *pushpin*), duplikat, *pin/unpin*, *drag & drop*, *resize* sudut, *Notes Index* pencarian, serta **stiker lucu interaktif** yang dapat digeser di papan.
- **To-Do List & Reminders**: Tambah/edit/hapus tugas, status (`Pending`, `In Progress`, `Completed`), prioritas, kategori, tenggat waktu, filter status & kategori, *drag-and-drop reorder*, *daily progress bar*, dan widget *Reminders & Focus*.
- **Kanban Board & Digital Whiteboard**: Papan Kanban 5 kolom (`Backlog`, `To Do`, `In Progress`, `Review`, `Done`) dengan *drag & drop*, serta Whiteboard ide dengan sticky ide, kotak teks, mind map node, garis penghubung, dan zoom.
- **App Launcher & System Monitor**: Pintasan cepat web & URI protocol (`vscode://`, `ms-settings:`) serta monitor koneksi jaringan, core CPU, kuota storage lokal, dan baterai via Web APIs.
- **Lock Board, Clean Mode & Backup JSON**: Kunci tata letak agar widget tidak tergeser saat klik desktop, mode bersih tanpa dock, serta ekspor/impor backup JSON penuh.
- **Integrasi Lively Wallpaper**: Tersedia `LivelyInfo.json`, `LivelyProperties.json`, path aset relatif (`base: './'`), serta `window.livelyPropertyListener` di `src/services/lively/livelyBridge.ts`.

## Menjalankan & Verifikasi

```bash
npm install
npm run dev       # Jalankan server development
npm run typecheck # Periksa tipe TypeScript
npm test          # Jalankan pengujian Vitest
npm run build     # Build produksi ke folder dist/ untuk Lively Wallpaper
```

Lihat panduan pemasangan Lively Wallpaper di [docs/LIVELY_INTEGRATION.md](./docs/LIVELY_INTEGRATION.md).
