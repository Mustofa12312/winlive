# Panduan Integrasi Lively Wallpaper (Windows 10 / Windows 11)

## 1. Mempersiapkan Paket Build

Jalankan perintah berikut di root proyek:

```bash
npm install
npm run build
```

Vite (`base: './'`) menghasilkan folder `dist/` berisi:
- `dist/index.html`
- `dist/LivelyInfo.json`
- `dist/LivelyProperties.json`
- `dist/assets/*` (seluruh bundle JS, CSS, dan font `@fontsource` offline)

## 2. Memasang ke Lively Wallpaper

1. Buka aplikasi **Lively Wallpaper** di Windows 10/11.
2. Klik ikon **+ (Add Wallpaper)** -> pilih **Browse** atau drag-and-drop file `dist/index.html` (atau arsip `.zip` berisi seluruh isi folder `dist/`).
3. Lively akan otomatis membaca `LivelyInfo.json` dan `LivelyProperties.json`.
4. Aktifkan **Desktop Interaction** pada pengaturan Lively Wallpaper (*Settings -> Wallpaper -> Wallpaper Input -> Mouse & Keyboard*) agar klik, drag widget, resize, dan mengetik di sticky note bekerja langsung pada desktop.

## 3. Kustomisasi via Lively Properties

Klik kanan wallpaper di Lively -> **Customize Wallpaper** untuk mengatur langsung:
- **Tema Papan** (`boardTheme`)
- **Mode Gelap** (`darkMode`)
- **Nama Sapaan** (`userName`)
- **Format Jam 24 Jam** (`clock24h`)
- **Stiker & Washi Tape** (`showDecorations`)
- **Opasitas Widget** (`widgetOpacity`)
- **Bahasa Antarmuka** (`language`)
- **Reset Posisi Widget** (`resetLayout`)

Perubahan diteruskan secara real-time melalui `window.livelyPropertyListener` di `src/services/lively/livelyBridge.ts` dan otomatis disimpan ke IndexedDB + LocalStorage.

## 4. Catatan Fokus Keyboard pada Lively

Wallpaper host WebView2 di Windows terkadang menyerap fokus keyboard saat pengguna mengklik desktop secara cepat. Jika pengetikan di desktop terasa tidak aktif, pastikan opsi input keyboard di Lively Wallpaper diaktifkan, atau buka URL lokal preview di browser untuk pengisian jadwal panjang — data tetap tersinkronisasi per origin browser/WebView.
