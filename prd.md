# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# CUTE DIGITAL BOARD
### Interactive Desktop Wallpaper for Windows

**Version:** 1.0  
**Platform:** Windows 10 / Windows 11  
**Project Type:** Interactive Desktop Wallpaper  
**Development Status:** Planning  
**Runtime:** Lively Wallpaper  

---

# 1. PROJECT OVERVIEW

## 1.1 Deskripsi Produk

Cute Digital Board adalah aplikasi wallpaper interaktif untuk Windows yang mengubah tampilan desktop menjadi papan kerja digital yang dapat disesuaikan dan digunakan untuk produktivitas sehari-hari.

Aplikasi menggabungkan konsep corkboard, scrapbook, digital planner, sticky notes, dan personal dashboard.

Pengguna dapat berinteraksi langsung dengan berbagai elemen di desktop, seperti menulis catatan, mengelola agenda, memindahkan widget, melihat kalender, dan mengatur daftar pekerjaan.

Aplikasi dirancang agar tetap ringan, memiliki tampilan menarik, serta dapat digunakan sebagai pusat aktivitas pribadi.

## 1.2 Visi Produk

Menciptakan desktop Windows yang bukan hanya indah secara visual, tetapi juga menjadi ruang kerja digital pribadi yang interaktif, fungsional, dan mudah dikembangkan.

## 1.3 Tujuan Produk

1. Mengubah wallpaper biasa menjadi workspace interaktif.
2. Mengintegrasikan catatan, kalender, dan manajemen tugas.
3. Menyediakan widget yang dapat dipindahkan dan disesuaikan.
4. Menghubungkan layanan eksternal seperti Google Calendar dan Google Drive.
5. Menyediakan pengalaman visual yang menyenangkan.
6. Mengurangi kebutuhan membuka banyak aplikasi untuk aktivitas sederhana.

# 2. TARGET PLATFORM

- Windows 10.
- Windows 11.
- Lively Wallpaper sebagai wallpaper runtime.
- Resolusi utama 1920 × 1080.
- Mendukung resolusi 1366 × 768 dan 2560 × 1440.
- Mendukung konfigurasi multi-monitor sebagai pengembangan lanjutan.

# 3. TECHNOLOGY STACK

## 3.1 Frontend

| Teknologi | Fungsi |
|---|---|
| React | Component dan UI |
| TypeScript | Bahasa pemrograman utama |
| Vite | Development server dan build |
| HTML5 | Struktur tampilan |
| Tailwind CSS | Styling |
| Framer Motion | Animasi |
| Lucide React | Ikon |

## 3.2 Interaksi

| Library | Fungsi |
|---|---|
| dnd-kit | Drag and drop |
| Zustand | State management |
| React Hook Form | Pengelolaan formulir |
| date-fns | Pengolahan tanggal |

## 3.3 Penyimpanan

| Teknologi | Fungsi |
|---|---|
| IndexedDB | Penyimpanan data lokal |
| Dexie.js | Abstraksi IndexedDB |
| LocalStorage | Preferensi sederhana |

## 3.4 Integrasi

| Teknologi | Fungsi |
|---|---|
| Google OAuth 2.0 | Autentikasi Google |
| Google Calendar API | Agenda dan kalender |
| Google Drive API | Integrasi dokumen |
| Gmail API | Integrasi email |
| GitHub API | Informasi repository |

## 3.5 Runtime

Lively Wallpaper digunakan untuk menjalankan hasil build React sebagai wallpaper interaktif.

Format output utama:
- HTML
- CSS
- JavaScript
- Assets

Catatan: Lively berfungsi sebagai host wallpaper, bukan backend database. Integrasi sistem Windows dan autentikasi Google harus dirancang secara terpisah apabila membutuhkan kemampuan di luar browser wallpaper.

# 4. DESIGN SYSTEM

## 4.1 Konsep Visual

Tema utama: Cute Pastel Digital Board.

Referensi desain:
- Corkboard.
- Scrapbook.
- Pinterest.
- Notion.
- Digital Study Planner.

## 4.2 Color Palette

| Warna | Hex | Penggunaan |
|---|---|---|
| Cream | #FFF8EC | Background |
| Soft Pink | #F6DDE9 | Sticky notes |
| Pastel Green | #E4EFD9 | Task widget |
| Baby Blue | #DFE9FA | Calendar |
| Soft Yellow | #F8EDC9 | Reminder |
| Brown | #806B57 | Typography |
| White | #FFFFFF | Card |

## 4.3 Visual Elements

- Efek kertas.
- Sticky notes.
- Pin papan.
- Washi tape.
- Stiker dekoratif.
- Shadow lembut.
- Rounded corners.
- Ilustrasi kecil.
- Animasi transisi.
- Tekstur corkboard atau kertas.

## 4.4 Layout

Desktop dibagi menjadi beberapa area:

1. Header: tanggal, jam, dan sapaan.
2. Left area: kalender dan agenda.
3. Center area: papan catatan dan proyek.
4. Right area: task list dan reminder.
5. Bottom area: shortcut aplikasi.

Layout tidak boleh terlalu padat. Pengguna harus dapat mengatur ulang semua elemen.

# 5. CORE FEATURES

## 5.1 Main Dashboard

Fitur:
- Jam digital real-time.
- Tanggal dan hari.
- Sapaan pengguna.
- Informasi cuaca.
- Ringkasan agenda.
- Ringkasan pekerjaan.
- Shortcut aplikasi.

## 5.2 Digital Sticky Notes

Pengguna dapat:
- Membuat catatan baru.
- Mengedit catatan.
- Menghapus catatan.
- Mengubah warna.
- Memindahkan posisi catatan.
- Mengubah ukuran.
- Pin catatan penting.
- Menyimpan otomatis.

Properti catatan:
- ID.
- Title.
- Content.
- Color.
- Position X.
- Position Y.
- Width.
- Height.
- Created At.
- Updated At.
- Pinned.

## 5.3 Calendar Widget

Fitur:
- Kalender bulanan.
- Kalender mingguan.
- Tampilan agenda harian.
- Membuat jadwal.
- Mengedit jadwal.
- Menghapus jadwal.
- Pengingat kegiatan.
- Integrasi Google Calendar.

Google Calendar harus dapat disinkronkan dengan kalender lokal.

## 5.4 To-do List

Fitur:
- Tambah pekerjaan.
- Edit pekerjaan.
- Hapus pekerjaan.
- Tandai selesai.
- Prioritas pekerjaan.
- Deadline.
- Kategori.
- Filter pekerjaan.
- Progress harian.

Status:
- Pending.
- In Progress.
- Completed.

## 5.5 Kanban Board

Kolom default:
- Backlog.
- To Do.
- In Progress.
- Review.
- Done.

Fitur:
- Tambah kartu.
- Edit kartu.
- Drag and drop.
- Deadline.
- Prioritas.
- Deskripsi.
- Label kategori.

## 5.6 Digital Whiteboard

Papan digital untuk menuangkan ide.

Fitur:
- Sticky notes.
- Text box.
- Koneksi antar ide.
- Mind map sederhana.
- Mengatur posisi elemen.
- Zoom in / zoom out.
- Menghapus elemen.
- Menyimpan papan.

## 5.7 App Launcher

Menyediakan shortcut untuk:
- Google Chrome.
- Visual Studio Code.
- File Explorer.
- Terminal.
- Browser.
- Folder proyek.
- Website favorit.

Catatan: Eksekusi aplikasi Windows membutuhkan mekanisme pendamping atau integrasi native. Jangan mengandalkan JavaScript browser untuk menjalankan executable secara langsung.

## 5.8 System Monitor

Menampilkan:
- CPU usage.
- RAM usage.
- Storage usage.
- Network status.
- Battery status jika tersedia.

Fitur ini memerlukan integrasi native Windows atau aplikasi pendamping.

## 5.9 Theme Customization

Pengguna dapat:
- Mengganti background.
- Mengganti warna papan.
- Mengganti warna sticky notes.
- Mengaktifkan dark mode.
- Mengubah ukuran widget.
- Menyembunyikan widget.
- Mengatur transparansi.
- Memilih tema dekorasi.

# 6. GOOGLE INTEGRATION

## 6.1 Google Calendar

Menggunakan Google Calendar API.

Fitur:
- Login Google.
- Menampilkan agenda.
- Membuat event.
- Mengedit event.
- Menghapus event.
- Sinkronisasi perubahan.
- Menampilkan pengingat.

## 6.2 Google Drive

Fitur:
- Melihat daftar file.
- Membuka dokumen.
- Membuka folder.
- Mencari file.

## 6.3 Gmail

Fitur:
- Melihat email terbaru.
- Menampilkan jumlah pesan belum dibaca.
- Membuka email melalui browser.
- Shortcut ke Gmail.

## 6.4 GitHub

Fitur:
- Menampilkan repository.
- Melihat aktivitas terbaru.
- Melihat jumlah repository.
- Shortcut ke GitHub.

## 6.5 Security

- Menggunakan OAuth 2.0.
- Tidak menyimpan password Google.
- Menggunakan izin akses minimum.
- Menyediakan fitur disconnect account.
- Tidak menyimpan client secret di frontend.
- Token harus dikelola melalui mekanisme yang sesuai dengan keamanan aplikasi desktop.

# 7. WIDGET SYSTEM

Semua fitur utama harus dibangun menggunakan sistem widget.

Setiap widget memiliki:
- Widget ID.
- Widget Name.
- Widget Type.
- Position X.
- Position Y.
- Width.
- Height.
- Visibility.
- Z-index.
- Configuration.

Kemampuan widget:
- Drag.
- Resize.
- Hide.
- Show.
- Minimize.
- Maximize.
- Reset position.

Layout widget harus tersimpan sehingga tidak kembali ke posisi awal setelah wallpaper dijalankan ulang.

# 8. USER INTERACTION

Interaksi utama:

1. Klik widget untuk membuka fitur.
2. Drag widget untuk memindahkan posisi.
3. Resize widget dengan menarik sudut.
4. Klik sticky note untuk mengedit.
5. Klik tombol tambah untuk membuat catatan.
6. Klik kalender untuk melihat agenda.
7. Klik task untuk mengubah status.
8. Klik shortcut untuk membuka aplikasi atau website.

Semua interaksi harus diuji langsung pada Lively Wallpaper, bukan hanya pada browser development.

Perhatian: Wallpaper host memiliki batasan input dan fokus keyboard. Untuk pengalaman mengetik, shortcut, atau membuka aplikasi yang tidak dapat dilakukan secara andal dari wallpaper, sediakan companion application sebagai pengembangan arsitektur.

# 9. DATA ARCHITECTURE

Penyimpanan menggunakan pendekatan Local First.

Alur:

1. Pengguna membuat data.
2. Data disimpan ke IndexedDB.
3. Dashboard membaca data lokal.
4. Ketika internet tersedia, layanan cloud disinkronkan.
5. Perubahan dari Google Calendar diperbarui pada dashboard.

Prioritas:
- Aplikasi tetap berjalan tanpa internet.
- Catatan tidak hilang ketika wallpaper ditutup.
- Sinkronisasi tidak menggandakan data.
- Perubahan lokal tidak langsung hilang ketika koneksi terputus.

# 10. PROJECT STRUCTURE

```text
cute-digital-board/
│
├── public/
│   ├── assets/
│   ├── backgrounds/
│   ├── stickers/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── providers/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── board/
│   │   └── widgets/
│   │
│   ├── modules/
│   │   ├── clock/
│   │   ├── calendar/
│   │   ├── notes/
│   │   ├── tasks/
│   │   ├── kanban/
│   │   ├── whiteboard/
│   │   ├── launcher/
│   │   ├── system-monitor/
│   │   └── settings/
│   │
│   ├── services/
│   │   ├── google/
│   │   ├── storage/
│   │   └── sync/
│   │
│   ├── stores/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   └── main.tsx
│
├── docs/
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

# 11. PERFORMANCE REQUIREMENTS

Target:
- Animasi berjalan dengan lancar.
- Tidak ada render berlebihan.
- Widget hanya memperbarui data ketika diperlukan.
- Data tersimpan otomatis.
- Wallpaper tidak menyebabkan penggunaan CPU dan RAM berlebihan.
- Tidak ada kebocoran event listener.
- Mendukung layar Full HD.
- Adaptif terhadap ukuran layar.

Target performa awal:
- Initial rendering maksimal 3 detik pada perangkat pengujian.
- Animasi target 30–60 FPS sesuai kemampuan perangkat.
- Tidak melakukan polling API secara berlebihan.
- Wallpaper tetap responsif saat komputer menjalankan aplikasi lain.

# 12. DEVELOPMENT ROADMAP

## Phase 1 — Foundation

- Setup React + TypeScript + Vite.
- Setup Tailwind CSS.
- Setup struktur proyek.
- Membuat background papan.
- Membuat layout utama.
- Membuat desain visual.

## Phase 2 — Interactive Widgets

- Digital Clock.
- Calendar lokal.
- Sticky Notes.
- To-do List.
- Widget drag and drop.
- Widget resize.
- Penyimpanan IndexedDB.

## Phase 3 — Productivity Features

- Kanban Board.
- Whiteboard.
- Project Management.
- App Launcher.
- Customization Settings.

## Phase 4 — External Integration

- Google OAuth.
- Google Calendar.
- Google Drive.
- Gmail.
- GitHub.

## Phase 5 — Windows Integration

- Integrasi Lively Wallpaper.
- Pengujian mouse interaction.
- Pengujian keyboard focus.
- Companion application jika diperlukan.
- Windows notification.
- System Monitor.
- Startup integration.

## Phase 6 — Optimization

- Optimasi performa.
- Pengujian multi-resolution.
- Pengujian multi-monitor.
- Pengujian penyimpanan.
- Pengujian sinkronisasi.
- Perbaikan bug.

# 13. MVP SCOPE

Versi pertama harus fokus pada fitur berikut:

1. Cute Digital Board background.
2. Digital Clock.
3. Calendar lokal.
4. Sticky Notes.
5. To-do List.
6. Drag and Drop.
7. Widget Resize.
8. IndexedDB storage.
9. Custom Theme.
10. Lively Wallpaper integration.

Fitur Google Calendar, Gmail, Drive, Whiteboard, dan System Monitor dapat ditambahkan setelah MVP stabil.

# 14. ACCEPTANCE CRITERIA

Produk MVP dinyatakan berhasil apabila:

- [ ] Wallpaper berjalan pada Windows melalui Lively.
- [ ] Desain papan terlihat konsisten.
- [ ] Jam menampilkan waktu aktual.
- [ ] Sticky notes dapat dibuat dan diedit.
- [ ] Catatan tersimpan setelah aplikasi ditutup.
- [ ] To-do list dapat digunakan.
- [ ] Widget dapat dipindahkan.
- [ ] Widget dapat diubah ukurannya.
- [ ] Layout tersimpan setelah restart.
- [ ] Kalender lokal berfungsi.
- [ ] Tampilan responsif terhadap resolusi layar.
- [ ] Tidak ada bug interaksi utama.
- [ ] Penggunaan sumber daya tetap wajar.

# 15. FUTURE DEVELOPMENT

Pengembangan lanjutan:

- AI Personal Assistant.
- AI Note Summarizer.
- Voice Notes.
- Smart Reminder.
- Google Calendar Two-Way Sync.
- Multi-board Workspace.
- Cloud Backup.
- Custom Widget Marketplace.
- Weather Forecast.
- Music Control.
- Windows System Integration.

# 16. PRODUCT PRINCIPLES

Prinsip pengembangan:

1. Visual menarik tanpa mengorbankan fungsi.
2. Mudah digunakan.
3. Modular dan mudah dikembangkan.
4. Local-first.
5. Tidak bergantung pada internet untuk fungsi dasar.
6. Privasi dan keamanan data.
7. Ringan dan stabil.
8. Semua widget dapat dikustomisasi.

---

**FINAL PRODUCT VISION**

Cute Digital Board bukan sekadar wallpaper Windows.

Ini adalah personal digital workspace yang menjadikan desktop sebagai papan aktivitas pribadi: tempat menyimpan ide, mengatur pekerjaan, memantau jadwal, dan mengelola kehidupan digital dalam satu tampilan yang menyenangkan.