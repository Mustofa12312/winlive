# Tactical Pixel HUD — Interactive Desktop Wallpaper for Windows

**Tactical Pixel HUD** adalah aplikasi wallpaper interaktif bergaya 16-bit RPG & tactical field terminal untuk Windows 10/11 melalui **Lively Wallpaper** (atau browser modern).

Mengacu pada design system [ui/tactical_pixel_hud_design_system.md](./ui/tactical_pixel_hud_design_system.md) dan referensi visual [ui/tampiln.html](./ui/tampiln.html), seluruh antarmuka menggunakan sudut tajam `0px`, palet dark charcoal (`#121417`) dengan aksen *burnt orange* (`#D9531E`), *olive drab* (`#4A5D23`), dan *steel blue* (`#2B4C7E`), tipografi pixel (`Press Start 2P`, `Silkscreen`, `VT323`) yang dibundel offline, serta ikon SVG pixel-art `shape-rendering="crispEdges"`.

## Fitur Utama

- **Tactical HUD Background**: 5 tema pixel grid (*Tactical Charcoal*, *Olive Bunker*, *Steel Command*, *Amber CRT*, *Stealth Obsidian*), overlay *CRT Scanlines* / *Radar Crosshair*, strip *pixel dithering*, serta 3D bevel window dengan hard pixel shadow `4px 4px 0px #000000`.
- **Jam & Sapaan + Cuaca**: Jam digital pixel real-time, tanggal lokal, sapaan dengan nama komandan yang bisa diedit, badge cuaca Open-Meteo (cache offline), dan status misi harian.
- **Kalender & Agenda + Timeline Harian**: Tampilan *Bulan*, *Minggu*, dan *Hari* (*Hourly Timeline*), tambah/edit/hapus jadwal beserta pengingat aktif (*toast alert*).
- **Tactical Sticky Notes & Ikon HUD**: Kartu metal plate / clipboard / quest log yang dapat digeser, diubah ukurannya, disematkan (`DISEMATKAN`), diganti strip dither-nya, diduplikasi, dan disimpan otomatis ke IndexedDB; ditambah ikon stiker pixel-art (*Tank*, *Kopi Taktis*, *Radar*, *Perisai*, *Pedang*, *Medali*).
- **Daftar Tugas & Pengingat**: Segmented pixel progress bar, filter status & kategori, prioritas, tenggat waktu, *drag-and-drop reorder*, serta panel *Pengingat & Fokus*.
- **Modul Lanjutan**: Papan Kanban 5 kolom, Whiteboard Taktis + Mind Map, Peluncur Pintasan Web/URI, Monitor Sistem & Jaringan, Mode Kunci HUD, Mode Bersih, dan Ekspor/Impor Backup JSON.
- **Integrasi Lively Wallpaper**: Tersedia `LivelyInfo.json`, `LivelyProperties.json`, path relatif (`base: './'`), serta `window.livelyPropertyListener`.

## Menjalankan & Verifikasi

```bash
npm install
npm run dev       # Jalankan server development
npm run typecheck # Periksa tipe TypeScript
npm test          # Jalankan pengujian Vitest
npm run build     # Build produksi ke folder dist/ untuk Lively Wallpaper
```
