# Cute Digital Board — Interactive Desktop Wallpaper for Windows

**Cute Digital Board** adalah aplikasi wallpaper interaktif berbasis React + TypeScript + Vite yang dirancang untuk berjalan di Windows 10/11 melalui **Lively Wallpaper** (atau langsung di browser modern).

Menggabungkan estetika *corkboard*, *scrapbook pastel*, *sticky notes*, *local calendar*, dan *to-do list* dalam satu ruang kerja desktop pribadi yang ringan, *local-first*, dan 100% dapat berjalan tanpa koneksi internet.

## Fitur MVP yang Diimplementasikan

- **Cute Digital Board Background**: 5 tema papan (*Cream Corkboard*, *Pastel Scrapbook*, *Study Grid Paper*, *Matcha Desk*, *Cozy Night*) + dukungan Dark Mode, washi tape, pushpin, dan stiker dekoratif.
- **Digital Clock & Greeting**: Jam digital real-time (24 jam / 12 jam), tanggal lokal (Indonesia/English), sapaan otomatis berdasarkan waktu dengan nama yang dapat diedit, serta ringkasan tugas & agenda hari ini.
- **Local Calendar & Agenda**: Tampilan Bulan, Minggu, dan Hari; buat/edit/hapus jadwal kegiatan lengkap dengan label warna, rentang waktu, catatan, dan pengingat.
- **Digital Sticky Notes**: Catatan tempel bebas di papan tengah dengan fitur buat, edit langsung (*auto-save*), ubah 6 warna pastel, *drag & drop*, *resize* sudut, *pin* catatan penting, serta *Notes Index* untuk pencarian.
- **To-Do List & Reminders**: Tambah/edit/hapus tugas, status (*Pending*, *In Progress*, *Completed*), prioritas (*Low/Medium/High*), kategori, tenggat waktu, filter status, progress bar harian, dan panel *Reminders & Focus*.
- **Sistem Widget Modular**: Setiap widget mendukung *Drag*, *Resize*, *Minimize*, *Maximize/Restore*, *Hide/Show*, *Reset Position*, serta pengaturan Z-index otomatis.
- **Penyimpanan Local-First (IndexedDB / Dexie.js)**: Semua catatan, tugas, agenda, posisi/ukuran widget, dan preferensi tema tersimpan otomatis di IndexedDB sehingga tidak hilang saat wallpaper atau aplikasi dibuka ulang.
- **Bilingual UI (ID / EN)**: Mendukung Bahasa Indonesia dan English yang dapat diganti langsung dari dock atau menu pengaturan.
- **Integrasi Lively Wallpaper**: Tersedia `LivelyInfo.json`, `LivelyProperties.json`, path aset relatif (`base: './'`), serta `window.livelyPropertyListener` untuk sinkronisasi live dari panel *Customize Wallpaper* Lively.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build untuk Lively Wallpaper

```bash
npm run build
```

Hasil build siap pakai berada di folder `dist/` (`index.html`, `LivelyInfo.json`, `LivelyProperties.json`, dan `assets/`). Lihat panduan lengkap pemasangan di [docs/LIVELY_INTEGRATION.md](./docs/LIVELY_INTEGRATION.md).

## Pengujian & Verifikasi

```bash
npm run typecheck
npm test
npm run build
```
