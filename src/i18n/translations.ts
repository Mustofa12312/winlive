import type {
  AmbientTrackId,
  BoardThemeId,
  FontPresetId,
  KanbanColumnId,
  Language,
  PetMode,
  PetType,
  StickerKind,
  StickyNoteColor,
  TapeStyle,
  TodoPriority,
  TodoStatus,
  UiStyleId,
} from '@/types';

export interface TranslationDictionary {
  appName: string;
  appSubtitle: string;
  greetings: {
    morning: string;
    afternoon: string;
    evening: string;
    night: string;
  };
  widgets: {
    clock: string;
    calendar: string;
    todo: string;
    reminders: string;
    notesPanel: string;
    kanban: string;
    whiteboard: string;
    launcher: string;
    systemMonitor: string;
    minimize: string;
    maximize: string;
    restore: string;
    hide: string;
    resetPosition: string;
    dragHint: string;
    resizeHint: string;
    boardLockedHint: string;
  };
  clock: {
    todaySummary: string;
    tasksRemaining: string;
    eventsToday: string;
    notesCount: string;
    weatherOffline: string;
    weatherLoading: string;
    weatherClear: string;
    weatherCloudy: string;
    weatherRain: string;
    weatherStorm: string;
  };
  notes: {
    newNote: string;
    titlePlaceholder: string;
    contentPlaceholder: string;
    pin: string;
    unpin: string;
    pinnedBadge: string;
    deleteNote: string;
    duplicateNote: string;
    changeColor: string;
    changeTape: string;
    emptyTitle: string;
    emptyHint: string;
    autoSaved: string;
    totalNotes: string;
    searchNotes: string;
    toggleChecklistView: string;
    toggleEditView: string;
    insertChecklistItem: string;
    tapeNames: Record<TapeStyle, string>;
    colorNames: Record<StickyNoteColor, string>;
  };
  stickers: {
    addSticker: string;
    removeSticker: string;
    names: Record<StickerKind, string>;
  };
  calendar: {
    monthView: string;
    weekView: string;
    dayView: string;
    today: string;
    addEvent: string;
    editEvent: string;
    deleteEvent: string;
    noEvents: string;
    eventTitle: string;
    eventDate: string;
    startTime: string;
    endTime: string;
    description: string;
    reminder: string;
    noReminder: string;
    minutesBefore: string;
    save: string;
    cancel: string;
    upcomingAgenda: string;
    dayTimeline: string;
    allDay: string;
    reminderAlertTitle: string;
    dismiss: string;
    weekdaysShort: string[];
  };
  todo: {
    addTaskPlaceholder: string;
    addTask: string;
    editTask: string;
    deleteTask: string;
    all: string;
    allCategories: string;
    pending: string;
    inProgress: string;
    completed: string;
    priority: string;
    category: string;
    deadline: string;
    dailyProgress: string;
    emptyList: string;
    dragReorder: string;
    priorities: Record<TodoPriority, string>;
    statuses: Record<TodoStatus, string>;
    categories: string[];
  };
  reminders: {
    title: string;
    upcomingEvents: string;
    dueTasks: string;
    nothingDue: string;
    overdue: string;
    dueToday: string;
    focusTimer: string;
    focusStart: string;
    focusPause: string;
    focusReset: string;
    focusBreak: string;
    focusSessionDoneXp: string;
  };
  kanban: {
    addCard: string;
    cardTitle: string;
    description: string;
    moveLeft: string;
    moveRight: string;
    editCard: string;
    deleteCard: string;
    emptyColumn: string;
    columns: Record<KanbanColumnId, string>;
  };
  whiteboard: {
    addSticky: string;
    addText: string;
    addMindNode: string;
    connectNodes: string;
    connectingHint: string;
    zoomIn: string;
    zoomOut: string;
    resetZoom: string;
    clearEdges: string;
    deleteNode: string;
  };
  launcher: {
    title: string;
    subtitle: string;
    openLink: string;
    companionNote: string;
    addShortcut: string;
    protocolPresets: string;
    driveSearchPlaceholder: string;
  };
  systemMonitor: {
    title: string;
    networkOnline: string;
    networkOffline: string;
    cpuCores: string;
    deviceMemory: string;
    browserStorage: string;
    battery: string;
    batteryUnavailable: string;
    companionStatus: string;
    companionDisconnected: string;
    companionConnected: string;
    githubTelemetry: string;
    githubNotSet: string;
    checkNow: string;
    cpuUsage: string;
    ramUsage: string;
    recentRepos: string;
  };
  audio: {
    title: string;
    volume: string;
    tracks: Record<AmbientTrackId, string>;
  };
  commandPalette: {
    title: string;
    placeholder: string;
    empty: string;
    quickActions: string;
    actionNewNote: string;
    actionToggleStyle: string;
    actionToggleLock: string;
    actionOpenSettings: string;
    actionOpenKanban: string;
    notesGroup: string;
    todosGroup: string;
    eventsGroup: string;
    shortcutsGroup: string;
    hintShortcut: string;
  };
  dock: {
    addStickyNote: string;
    manageWidgets: string;
    addStickers: string;
    customizeTheme: string;
    resetLayout: string;
    shortcuts: string;
    addShortcut: string;
    shortcutName: string;
    shortcutUrl: string;
    lockBoard: string;
    unlockBoard: string;
    cleanMode: string;
    exitCleanMode: string;
    commandPalette: string;
    ambientAudio: string;
  };
  settings: {
    title: string;
    subtitle: string;
    tabAppearance: string;
    tabWidgets: string;
    tabBackup: string;
    tabIntegrations: string;
    boardTheme: string;
    boardThemeCockpit: string;
    uiStyle: string;
    uiStyles: Record<UiStyleId, { name: string; desc: string }>;
    fontPreset: string;
    fontPresets: Record<FontPresetId, { name: string; desc: string }>;
    customBackground: string;
    bgNone: string;
    bgScanlines: string;
    bgRadar: string;
    customWallpaper: string;
    uploadWallpaper: string;
    clearWallpaper: string;
    wallpaperHint: string;
    lowPowerMode: string;
    lowPowerHint: string;
    desktopNotifications: string;
    enableAction: string;
    themes: Record<BoardThemeId, string>;
    userName: string;
    weatherCity: string;
    weatherEnabled: string;
    clock24h: string;
    showSeconds: string;
    widgetOpacity: string;
    decorations: string;
    decorationsCockpit: string;
    decorationStyle: {
      full: string;
      minimal: string;
      none: string;
    };
    defaultNoteColor: string;
    snapToGrid: string;
    snapToGridCockpit: string;
    boardLocked: string;
    language: string;
    widgetVisibility: string;
    resetAllLayout: string;
    resetSampleData: string;
    confirmResetSample: string;
    confirmYes: string;
    confirmCancel: string;
    exportBackup: string;
    importBackup: string;
    importIcs: string;
    icsImportedCount: string;
    backupSuccess: string;
    backupError: string;
    googleClientId: string;
    githubUsername: string;
    companionUrl: string;
    integrationSecurityNote: string;
    connectDemo: string;
    syncNow: string;
    syncSuccess: string;
    syncFailed: string;
    launchGoogleOAuth: string;
    googleTokenLabel: string;
    googleConnectedAs: string;
    googleWorkspaceSummary: string;
    disconnect: string;
    close: string;
  };
  pet: {
    sectionTitle: string;
    enabled: string;
    petName: string;
    petType: string;
    petMode: string;
    types: Record<PetType, string>;
    modes: Record<PetMode, string>;
    dockLabel: string;
    levelLabel: string;
    xpGainToast: string;
    quotesActive: string;
    quotesAllDone: string;
    quotesNight: string;
    quotesIdle: string[];
  };
}

const THEME_NAMES_ID: Record<BoardThemeId, string> = {
  'tactical-charcoal': 'Tactical Charcoal',
  'olive-bunker': 'Olive Bunker',
  'steel-command': 'Steel Command',
  'amber-crt': 'Amber CRT',
  'stealth-obsidian': 'Stealth Obsidian',
  'cream-cork': 'Tactical Charcoal',
  'pastel-scrapbook': 'Amber CRT',
  'notebook-grid': 'Steel Command',
  'matcha-desk': 'Olive Bunker',
  'cozy-night': 'Tactical Charcoal',
};

const THEME_NAMES_EN: Record<BoardThemeId, string> = {
  'tactical-charcoal': 'Tactical Charcoal',
  'olive-bunker': 'Olive Bunker',
  'steel-command': 'Steel Command',
  'amber-crt': 'Amber CRT',
  'stealth-obsidian': 'Stealth Obsidian',
  'cream-cork': 'Tactical Charcoal',
  'pastel-scrapbook': 'Amber CRT',
  'notebook-grid': 'Steel Command',
  'matcha-desk': 'Olive Bunker',
  'cozy-night': 'Tactical Charcoal',
};

export const translations: Record<Language, TranslationDictionary> = {
  id: {
    appName: 'Tactical Pixel HUD',
    appSubtitle: 'Pusat Komando Produktivitas Desktop 16-Bit',
    greetings: {
      morning: 'Selamat pagi',
      afternoon: 'Selamat siang',
      evening: 'Selamat sore',
      night: 'Selamat malam',
    },
    widgets: {
      clock: 'Jam & Sapaan',
      calendar: 'Kalender & Agenda',
      todo: 'Daftar Tugas',
      reminders: 'Pengingat & Fokus',
      notesPanel: 'Indeks Catatan',
      kanban: 'Papan Kanban',
      whiteboard: 'Papan Taktis Ide',
      launcher: 'Peluncur Pintasan',
      systemMonitor: 'Monitor Sistem',
      minimize: 'Perkecil',
      maximize: 'Perbesar',
      restore: 'Pulihkan ukuran',
      hide: 'Sembunyikan',
      resetPosition: 'Reset posisi',
      dragHint: 'Geser modul',
      resizeHint: 'Ubah ukuran modul',
      boardLockedHint: 'HUD sedang dikunci',
    },
    clock: {
      todaySummary: 'Status Misi Hari Ini',
      tasksRemaining: 'tugas aktif',
      eventsToday: 'agenda hari ini',
      notesCount: 'catatan tempel',
      weatherOffline: 'Offline',
      weatherLoading: 'Memuat...',
      weatherClear: 'Cerah',
      weatherCloudy: 'Berawan',
      weatherRain: 'Hujan',
      weatherStorm: 'Badai',
    },
    notes: {
      newNote: 'Catatan Baru',
      titlePlaceholder: 'Judul catatan...',
      contentPlaceholder: 'Tulis briefing, perintah, atau catatan cepat...',
      pin: 'Sematkan catatan',
      unpin: 'Lepas sematan',
      pinnedBadge: 'DISEMATKAN',
      deleteNote: 'Hapus catatan',
      duplicateNote: 'Duplikat catatan',
      changeColor: 'Ganti plate',
      changeTape: 'Ganti strip',
      emptyTitle: 'Papan catatan taktis kosong',
      emptyHint: 'Klik "Catatan Baru" untuk menambahkan kartu quest ke HUD!',
      autoSaved: 'SAVED',
      totalNotes: 'Total Catatan',
      searchNotes: 'Cari catatan...',
      toggleChecklistView: 'Mode checklist & tautan',
      toggleEditView: 'Edit teks catatan',
      insertChecklistItem: 'Tambah baris checklist (- [ ])',
      tapeNames: {
        'dither-orange': 'Dither Orange',
        'dither-blue': 'Dither Steel',
        'dither-olive': 'Dither Olive',
        'dither-steel': 'Dither Slate',
        pin: 'Rivet Pin',
        none: 'Polos',
        'washi-pink': 'Dither Orange',
        'washi-blue': 'Dither Steel',
        'washi-mint': 'Dither Olive',
        'washi-yellow': 'Dither Slate',
      },
      colorNames: {
        pink: 'Burnt Orange',
        blue: 'Steel Blue',
        green: 'Olive Drab',
        yellow: 'Amber Intel',
        cream: 'Slate Metal',
        lavender: 'Night Ops',
      },
    },
    stickers: {
      addSticker: 'Ikon HUD',
      removeSticker: 'Hapus ikon',
      names: {
        tank: 'Pixel Tank',
        coffee: 'Kopi Taktis',
        radar: 'Radar',
        shield: 'Perisai',
        sword: 'Pedang RPG',
        medal: 'Medali',
        cloud: 'Radar',
        matcha: 'Kopi Taktis',
        flower: 'Perisai',
        star: 'Medali',
        cat: 'Pixel Tank',
        heart: 'Pedang RPG',
      },
    },
    calendar: {
      monthView: 'Bulan',
      weekView: 'Minggu',
      dayView: 'Hari',
      today: 'Hari Ini',
      addEvent: '+ Tambah Jadwal',
      editEvent: 'Edit Jadwal',
      deleteEvent: 'Hapus Jadwal',
      noEvents: 'Belum ada jadwal di tanggal ini.',
      eventTitle: 'Judul agenda',
      eventDate: 'Tanggal',
      startTime: 'Mulai',
      endTime: 'Selesai',
      description: 'Briefing singkat',
      reminder: 'Pengingat',
      noReminder: 'Tanpa pengingat',
      minutesBefore: 'menit sebelumnya',
      save: 'Simpan',
      cancel: 'Batal',
      upcomingAgenda: 'Agenda Terpilih',
      dayTimeline: 'Timeline Harian',
      allDay: 'Sepanjang hari',
      reminderAlertTitle: 'ALERT JADWAL',
      dismiss: 'Tutup',
      weekdaysShort: ['SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB', 'MIN'],
    },
    todo: {
      addTaskPlaceholder: 'Tambah tugas baru...',
      addTask: '+ Tambah',
      editTask: 'Edit tugas',
      deleteTask: 'Hapus tugas',
      all: 'Semua',
      allCategories: 'Semua Kat.',
      pending: 'Pending',
      inProgress: 'Dikerjakan',
      completed: 'Selesai',
      priority: 'Prioritas',
      category: 'Kategori',
      deadline: 'Tenggat',
      dailyProgress: 'Progres Harian',
      emptyList: 'Belum ada tugas di filter ini.',
      dragReorder: 'Geser untuk urutkan',
      priorities: {
        low: 'Rendah',
        medium: 'Sedang',
        high: 'Tinggi',
      },
      statuses: {
        pending: 'Pending',
        in_progress: 'In Progress',
        completed: 'Completed',
      },
      categories: ['Pribadi', 'Kerja', 'Belajar', 'Proyek'],
    },
    reminders: {
      title: 'Pengingat & Fokus',
      upcomingEvents: 'AGENDA MENDATANG',
      dueTasks: 'TUGAS PRIORITAS / TENGGAT',
      nothingDue: 'Semua aman! Tidak ada tenggat mendesak.',
      overdue: 'TERLEWAT',
      dueToday: 'Hari ini',
      focusTimer: 'TIMER FOKUS',
      focusStart: 'Mulai',
      focusPause: 'Jeda',
      focusReset: 'Reset',
      focusBreak: 'Istirahat 5m',
      focusSessionDoneXp: 'Sesi Fokus tuntas! +35 XP',
    },
    kanban: {
      addCard: '+ Kartu',
      cardTitle: 'Judul misi...',
      description: 'Deskripsi singkat',
      moveLeft: 'Geser kiri',
      moveRight: 'Geser kanan',
      editCard: 'Edit kartu',
      deleteCard: 'Hapus kartu',
      emptyColumn: 'Kosong',
      columns: {
        backlog: 'Backlog',
        todo: 'To Do',
        in_progress: 'In Progress',
        review: 'Review',
        done: 'Done',
      },
    },
    whiteboard: {
      addSticky: '+ Plate',
      addText: '+ Teks',
      addMindNode: '+ Node',
      connectNodes: 'Hubungkan',
      connectingHint: 'Pilih node tujuan untuk membuat garis koneksi...',
      zoomIn: 'Perbesar',
      zoomOut: 'Perkecil',
      resetZoom: 'Reset Zoom',
      clearEdges: 'Hapus Garis',
      deleteNode: 'Hapus elemen',
    },
    launcher: {
      title: 'Peluncur Pintasan',
      subtitle: 'Pintasan web favorit dan URI protokol sistem',
      openLink: 'Buka',
      companionNote:
        'Catatan: Eksekusi file .exe Windows secara langsung memerlukan companion app lokal. URL web & URI protocol (vscode://, ms-settings:) berjalan langsung.',
      addShortcut: 'Tambah Pintasan',
      protocolPresets: 'Preset Protokol Sistem',
      driveSearchPlaceholder: 'Cari file Google Drive...',
    },
    systemMonitor: {
      title: 'Monitor Sistem & Jaringan',
      networkOnline: 'ONLINE',
      networkOffline: 'OFFLINE',
      cpuCores: 'Core Logis CPU',
      deviceMemory: 'Memori Perangkat',
      browserStorage: 'Kuota Storage Lokal',
      battery: 'Baterai',
      batteryUnavailable: 'Tidak tersedia',
      companionStatus: 'Companion Bridge',
      companionDisconnected: 'Browser API Mode',
      companionConnected: 'Terhubung',
      githubTelemetry: 'GitHub Telemetri',
      githubNotSet: 'Set username di Integrasi',
      checkNow: 'Cek',
      cpuUsage: 'Penggunaan CPU',
      ramUsage: 'Penggunaan RAM',
      recentRepos: 'Repo Terbaru',
    },
    audio: {
      title: 'Audio Fokus Ambient',
      volume: 'Volume',
      tracks: {
        off: 'Mati',
        rain: 'Hujan Halus',
        'cockpit-hum': 'Kabin Kokpit',
        'brown-noise': 'Brown Noise',
      },
    },
    commandPalette: {
      title: 'COMMAND PALETTE',
      placeholder: 'Ketik perintah atau cari catatan, tugas, jadwal, pintasan...',
      empty: 'Tidak ada hasil yang cocok.',
      quickActions: 'Aksi Cepat',
      actionNewNote: '+ Buat Catatan Tempel Baru',
      actionToggleStyle: 'Ganti Mode Cockpit / Pixel',
      actionToggleLock: 'Kunci / Buka Kunci HUD',
      actionOpenSettings: 'Buka Pengaturan HUD',
      actionOpenKanban: 'Buka / Tutup Papan Kanban',
      notesGroup: 'Catatan',
      todosGroup: 'Tugas',
      eventsGroup: 'Jadwal',
      shortcutsGroup: 'Pintasan',
      hintShortcut: 'Ctrl+K untuk buka cepat · Esc untuk tutup',
    },
    dock: {
      addStickyNote: 'Catatan Baru',
      manageWidgets: 'Widget',
      addStickers: 'Ikon HUD',
      customizeTheme: 'Tema',
      resetLayout: 'Reset Posisi',
      shortcuts: 'Pintasan',
      addShortcut: 'Tambah Pintasan',
      shortcutName: 'Nama',
      shortcutUrl: 'URL / URI',
      lockBoard: 'Kunci HUD',
      unlockBoard: 'Buka Kunci',
      cleanMode: 'Mode Bersih',
      exitCleanMode: 'Tampilkan Dock',
      commandPalette: 'Cari / Perintah (Ctrl+K)',
      ambientAudio: 'Audio',
    },
    settings: {
      title: 'Konfigurasi Tactical HUD',
      subtitle: 'Atur tema terminal, modul widget, backup JSON, dan integrasi',
      tabAppearance: 'Tampilan',
      tabWidgets: 'Widget',
      tabBackup: 'Backup',
      tabIntegrations: 'Integrasi',
      boardTheme: 'Tema Latar Pixel Grid',
      boardThemeCockpit: 'Tema Latar Cockpit Grid',
      uiStyle: 'Gaya Antarmuka HUD',
      uiStyles: {
        'sci-fi-cockpit': {
          name: 'Modern Sci-Fi Cockpit',
          desc: 'Vector HUD · Garis telemetry · Glow Cyan & Amber',
        },
        'tactical-pixel': {
          name: 'Tactical Pixel (16-Bit)',
          desc: 'Retro pixel art · Bevel keras · Strip dither',
        },
      },
      fontPreset: 'Gaya Font Taktis (Mudah Dibaca)',
      fontPresets: {
        'tactical-cyber': {
          name: 'Tactical Cyber HUD',
          desc: 'Chakra Petch + JetBrains Mono + IBM Plex Sans',
        },
        'modern-pixel': {
          name: 'Modern Readable Pixel',
          desc: 'Pixelify Sans + JetBrains Mono',
        },
        'sleek-terminal': {
          name: 'Sleek Developer Terminal',
          desc: 'Oxanium + JetBrains Mono + Space Grotesk',
        },
      },
      customBackground: 'Overlay Pattern HUD',
      bgNone: 'Grid Standar',
      bgScanlines: 'CRT Scanlines',
      bgRadar: 'Radar Crosshair',
      customWallpaper: 'Wallpaper Gambar Latar (Lokal)',
      uploadWallpaper: 'Pilih Gambar Wallpaper',
      clearWallpaper: 'Hapus Gambar',
      wallpaperHint: 'Disimpan lokal di perangkat & otomatis diredupkan agar panel HUD tetap terbaca.',
      lowPowerMode: 'Mode Hemat GPU (Matikan Blur & Animasi)',
      lowPowerHint: 'Disarankan untuk laptop/PC spesifikasi ringan.',
      desktopNotifications: 'Notifikasi Desktop Jadwal',
      enableAction: 'Aktifkan',
      themes: THEME_NAMES_ID,
      userName: 'Nama Komandan / Sapaan',
      weatherCity: 'Kota Cuaca (Open-Meteo)',
      weatherEnabled: 'Tampilkan Cuaca di HUD',
      clock24h: 'Format 24 Jam',
      showSeconds: 'Tampilkan Detik',
      widgetOpacity: 'Opasitas Panel HUD',
      decorations: 'Aksen Dither & Ikon Pixel',
      decorationsCockpit: 'Garis Telemetry & Reticle HUD',
      decorationStyle: {
        full: 'Lengkap',
        minimal: 'Minimal',
        none: 'Polos',
      },
      defaultNoteColor: 'Plate Default Catatan',
      snapToGrid: 'Snap ke Pixel Grid (16px)',
      snapToGridCockpit: 'Snap ke Grid Taktis (16px)',
      boardLocked: 'Kunci Tata Letak HUD',
      language: 'Bahasa Antarmuka',
      widgetVisibility: 'Aktifkan / Sembunyikan Modul',
      resetAllLayout: 'Reset Posisi Semua Modul',
      resetSampleData: 'Muat Ulang Data Contoh',
      confirmResetSample: 'Yakin ingin mengganti data saat ini dengan contoh awal?',
      confirmYes: 'Ya, Reset Data',
      confirmCancel: 'Batal',
      exportBackup: 'Ekspor Backup JSON',
      importBackup: 'Impor Backup JSON',
      importIcs: 'Impor Kalender (.ics)',
      icsImportedCount: '{n} jadwal dari file .ics ditambahkan!',
      backupSuccess: 'Data cadangan berhasil dipulihkan!',
      backupError: 'File JSON tidak valid.',
      googleClientId: 'Google OAuth Client ID (PKCE)',
      githubUsername: 'Username GitHub',
      companionUrl: 'URL Companion App Lokal',
      integrationSecurityNote:
        'Keamanan: Frontend tidak menyimpan client secret atau password. Flow OAuth lengkap dan eksekusi native diproses via PKCE atau companion lokal.',
      connectDemo: 'Simpan Konfigurasi',
      syncNow: 'Uji Koneksi & Sinkronkan',
      syncSuccess: 'Sinkronisasi berhasil diperbarui!',
      syncFailed: 'Server lokal/API belum merespons (offline atau CORS).',
      launchGoogleOAuth: 'Buka OAuth Google (PKCE)',
      googleTokenLabel: 'Access Token Sesi OAuth Google (Opsional)',
      googleConnectedAs: 'Terhubung Google Workspace',
      googleWorkspaceSummary: '{cal} agenda disinkron · {mail} email belum dibaca · {files} file Drive',
      disconnect: 'Putuskan',
      close: 'Tutup',
    },
    pet: {
      sectionTitle: 'Desktop Companion (Tactical Pet)',
      enabled: 'Aktifkan Tactical Pet di Desktop',
      petName: 'Callsign Pet',
      petType: 'Pilih Unit Companion',
      petMode: 'Mode Perilaku',
      types: {
        dog: 'K-9 Cyber Dog',
        drone: 'Recon Drone',
        cat: 'Shadow Cat',
        mech: 'Mini Mech Bot',
      },
      modes: {
        roam: 'Patroli',
        stay: 'Diam',
        sleep: 'Istirahat',
      },
      dockLabel: 'Pet',
      levelLabel: 'LVL',
      xpGainToast: '+15 XP Misi!',
      quotesActive: 'Komandan, masih ada {n} misi aktif!',
      quotesAllDone: 'Semua misi hari ini tuntas! GGWP!',
      quotesNight: 'Sudah larut malam, jaga stamina ya.',
      quotesIdle: [
        'Sistem HUD 100% optimal!',
        'Siap mengawal layar desktop!',
        'Jangan lupa cek jadwal fokus!',
        'Kopi atau air putih dulu, Komandan.',
      ],
    },
  },
  en: {
    appName: 'Tactical Pixel HUD',
    appSubtitle: '16-Bit Tactical Productivity Command Center',
    greetings: {
      morning: 'Good morning',
      afternoon: 'Good afternoon',
      evening: 'Good evening',
      night: 'Good night',
    },
    widgets: {
      clock: 'Clock & Briefing',
      calendar: 'Calendar & Schedule',
      todo: 'Mission Tasks',
      reminders: 'Alerts & Focus',
      notesPanel: 'Notes Index',
      kanban: 'Kanban Board',
      whiteboard: 'Tactical Whiteboard',
      launcher: 'App Launcher',
      systemMonitor: 'System Telemetry',
      minimize: 'Minimize',
      maximize: 'Maximize',
      restore: 'Restore',
      hide: 'Hide',
      resetPosition: 'Reset position',
      dragHint: 'Drag module',
      resizeHint: 'Resize module',
      boardLockedHint: 'HUD layout is locked',
    },
    clock: {
      todaySummary: 'Mission Overview',
      tasksRemaining: 'active tasks',
      eventsToday: 'events today',
      notesCount: 'sticky notes',
      weatherOffline: 'Offline',
      weatherLoading: 'Loading...',
      weatherClear: 'Clear',
      weatherCloudy: 'Cloudy',
      weatherRain: 'Rain',
      weatherStorm: 'Storm',
    },
    notes: {
      newNote: 'New Note',
      titlePlaceholder: 'Note title...',
      contentPlaceholder: 'Write briefing, command log, or quick memo...',
      pin: 'Pin note',
      unpin: 'Unpin note',
      pinnedBadge: 'PINNED',
      deleteNote: 'Delete note',
      duplicateNote: 'Duplicate note',
      changeColor: 'Change plate',
      changeTape: 'Change strip',
      emptyTitle: 'No tactical notes deployed',
      emptyHint: 'Click "New Note" to deploy a tactical memo card!',
      autoSaved: 'SAVED',
      totalNotes: 'Total Notes',
      searchNotes: 'Search notes...',
      toggleChecklistView: 'Checklist & links view',
      toggleEditView: 'Edit note text',
      insertChecklistItem: 'Insert checklist item (- [ ])',
      tapeNames: {
        'dither-orange': 'Dither Orange',
        'dither-blue': 'Dither Steel',
        'dither-olive': 'Dither Olive',
        'dither-steel': 'Dither Slate',
        pin: 'Rivet Pin',
        none: 'Plain',
        'washi-pink': 'Dither Orange',
        'washi-blue': 'Dither Steel',
        'washi-mint': 'Dither Olive',
        'washi-yellow': 'Dither Slate',
      },
      colorNames: {
        pink: 'Burnt Orange',
        blue: 'Steel Blue',
        green: 'Olive Drab',
        yellow: 'Amber Intel',
        cream: 'Slate Metal',
        lavender: 'Night Ops',
      },
    },
    stickers: {
      addSticker: 'HUD Icons',
      removeSticker: 'Remove icon',
      names: {
        tank: 'Pixel Tank',
        coffee: 'Tactical Mug',
        radar: 'Radar',
        shield: 'Shield',
        sword: 'RPG Blade',
        medal: 'Medal',
        cloud: 'Radar',
        matcha: 'Tactical Mug',
        flower: 'Shield',
        star: 'Medal',
        cat: 'Pixel Tank',
        heart: 'RPG Blade',
      },
    },
    calendar: {
      monthView: 'Month',
      weekView: 'Week',
      dayView: 'Day',
      today: 'Today',
      addEvent: '+ Add Event',
      editEvent: 'Edit Event',
      deleteEvent: 'Delete Event',
      noEvents: 'No events scheduled for this date.',
      eventTitle: 'Event title',
      eventDate: 'Date',
      startTime: 'Start',
      endTime: 'End',
      description: 'Short briefing',
      reminder: 'Reminder',
      noReminder: 'No reminder',
      minutesBefore: 'minutes before',
      save: 'Save',
      cancel: 'Cancel',
      upcomingAgenda: 'Selected Day Agenda',
      dayTimeline: 'Daily Timeline',
      allDay: 'All day',
      reminderAlertTitle: 'SCHEDULE ALERT',
      dismiss: 'Dismiss',
      weekdaysShort: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    },
    todo: {
      addTaskPlaceholder: 'Add a new task...',
      addTask: '+ Add',
      editTask: 'Edit task',
      deleteTask: 'Delete task',
      all: 'All',
      allCategories: 'All Cat.',
      pending: 'Pending',
      inProgress: 'In Progress',
      completed: 'Completed',
      priority: 'Priority',
      category: 'Category',
      deadline: 'Deadline',
      dailyProgress: 'Daily Progress',
      emptyList: 'No tasks match this filter.',
      dragReorder: 'Drag to reorder',
      priorities: {
        low: 'Low',
        medium: 'Medium',
        high: 'High',
      },
      statuses: {
        pending: 'Pending',
        in_progress: 'In Progress',
        completed: 'Completed',
      },
      categories: ['Personal', 'Work', 'Study', 'Project'],
    },
    reminders: {
      title: 'Alerts & Focus',
      upcomingEvents: 'UPCOMING EVENTS',
      dueTasks: 'PRIORITY / DUE TASKS',
      nothingDue: 'All clear! No urgent deadlines.',
      overdue: 'OVERDUE',
      dueToday: 'Today',
      focusTimer: 'FOCUS TIMER',
      focusStart: 'Start',
      focusPause: 'Pause',
      focusReset: 'Reset',
      focusBreak: 'Break 5m',
      focusSessionDoneXp: 'Focus session complete! +35 XP',
    },
    kanban: {
      addCard: '+ Card',
      cardTitle: 'Mission title...',
      description: 'Short description',
      moveLeft: 'Move left',
      moveRight: 'Move right',
      editCard: 'Edit card',
      deleteCard: 'Delete card',
      emptyColumn: 'Empty',
      columns: {
        backlog: 'Backlog',
        todo: 'To Do',
        in_progress: 'In Progress',
        review: 'Review',
        done: 'Done',
      },
    },
    whiteboard: {
      addSticky: '+ Plate',
      addText: '+ Text',
      addMindNode: '+ Node',
      connectNodes: 'Connect',
      connectingHint: 'Select target node to draw connection...',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      resetZoom: 'Reset Zoom',
      clearEdges: 'Clear Lines',
      deleteNode: 'Delete element',
    },
    launcher: {
      title: 'App & Web Launcher',
      subtitle: 'Favorite web links and desktop URI shortcuts',
      openLink: 'Open',
      companionNote:
        'Note: Executing local Windows .exe files directly requires an optional companion app. Web URLs & URI protocols (vscode://, ms-settings:) work directly.',
      addShortcut: 'Add Shortcut',
      protocolPresets: 'System URI Presets',
      driveSearchPlaceholder: 'Search Google Drive files...',
    },
    systemMonitor: {
      title: 'System & Network Telemetry',
      networkOnline: 'ONLINE',
      networkOffline: 'OFFLINE',
      cpuCores: 'Logical CPU Cores',
      deviceMemory: 'Device Memory',
      browserStorage: 'Local Storage Quota',
      battery: 'Battery',
      batteryUnavailable: 'Unavailable',
      companionStatus: 'Companion Bridge',
      companionDisconnected: 'Browser API Mode',
      companionConnected: 'Connected',
      githubTelemetry: 'GitHub Telemetry',
      githubNotSet: 'Set username in Integrations',
      checkNow: 'Ping',
      cpuUsage: 'CPU Usage',
      ramUsage: 'RAM Usage',
      recentRepos: 'Recent Repos',
    },
    audio: {
      title: 'Ambient Focus Audio',
      volume: 'Volume',
      tracks: {
        off: 'Off',
        rain: 'Soft Rain',
        'cockpit-hum': 'Cockpit Hum',
        'brown-noise': 'Brown Noise',
      },
    },
    commandPalette: {
      title: 'COMMAND PALETTE',
      placeholder: 'Type command or search notes, tasks, events, shortcuts...',
      empty: 'No matching items found.',
      quickActions: 'Quick Commands',
      actionNewNote: '+ Create New Sticky Note',
      actionToggleStyle: 'Switch Cockpit / Pixel UI',
      actionToggleLock: 'Lock / Unlock HUD Layout',
      actionOpenSettings: 'Open HUD Settings',
      actionOpenKanban: 'Toggle Kanban Board',
      notesGroup: 'Notes',
      todosGroup: 'Tasks',
      eventsGroup: 'Events',
      shortcutsGroup: 'Shortcuts',
      hintShortcut: 'Ctrl+K to toggle · Esc to close',
    },
    dock: {
      addStickyNote: 'New Note',
      manageWidgets: 'Widgets',
      addStickers: 'HUD Icons',
      customizeTheme: 'Theme',
      resetLayout: 'Reset Layout',
      shortcuts: 'Shortcuts',
      addShortcut: 'Add Shortcut',
      shortcutName: 'Label',
      shortcutUrl: 'URL / URI',
      lockBoard: 'Lock HUD',
      unlockBoard: 'Unlock HUD',
      cleanMode: 'Clean View',
      exitCleanMode: 'Show Dock',
      commandPalette: 'Search / Command (Ctrl+K)',
      ambientAudio: 'Audio',
    },
    settings: {
      title: 'Tactical HUD Settings',
      subtitle: 'Configure dark pixel themes, modules, backups, and integrations',
      tabAppearance: 'Appearance',
      tabWidgets: 'Widgets',
      tabBackup: 'Backup',
      tabIntegrations: 'Integrations',
      boardTheme: 'Pixel Grid Theme',
      boardThemeCockpit: 'Cockpit Grid Theme',
      uiStyle: 'HUD Visual Style',
      uiStyles: {
        'sci-fi-cockpit': {
          name: 'Modern Sci-Fi Cockpit',
          desc: 'Vector HUD · Telemetry lines · Cyan & Amber glow',
        },
        'tactical-pixel': {
          name: 'Tactical Pixel (16-Bit)',
          desc: 'Retro pixel art · Hard bevels · Dither strips',
        },
      },
      fontPreset: 'Tactical Font Preset',
      fontPresets: {
        'tactical-cyber': {
          name: 'Tactical Cyber HUD',
          desc: 'Chakra Petch + JetBrains Mono + IBM Plex Sans',
        },
        'modern-pixel': {
          name: 'Modern Readable Pixel',
          desc: 'Pixelify Sans + JetBrains Mono',
        },
        'sleek-terminal': {
          name: 'Sleek Developer Terminal',
          desc: 'Oxanium + JetBrains Mono + Space Grotesk',
        },
      },
      customBackground: 'HUD Pattern Overlay',
      bgNone: 'Standard Grid',
      bgScanlines: 'CRT Scanlines',
      bgRadar: 'Radar Crosshair',
      customWallpaper: 'Custom Background Image (Local)',
      uploadWallpaper: 'Choose Wallpaper Image',
      clearWallpaper: 'Clear Image',
      wallpaperHint: 'Stored locally on device and automatically dimmed so HUD glass remains legible.',
      lowPowerMode: 'Low-GPU Mode (Disable Blur & Animations)',
      lowPowerHint: 'Recommended for lightweight laptops or battery saving.',
      desktopNotifications: 'Desktop Reminder Alerts',
      enableAction: 'Enable',
      themes: THEME_NAMES_EN,
      userName: 'Commander / Greeting Name',
      weatherCity: 'Weather City (Open-Meteo)',
      weatherEnabled: 'Show Weather in HUD',
      clock24h: 'Use 24-hour clock',
      showSeconds: 'Show seconds',
      widgetOpacity: 'HUD Panel Opacity',
      decorations: 'Dither Strips & Pixel Icons',
      decorationsCockpit: 'Telemetry Bars & HUD Reticles',
      decorationStyle: {
        full: 'Full',
        minimal: 'Minimal',
        none: 'Clean',
      },
      defaultNoteColor: 'Default Note Plate',
      snapToGrid: 'Snap to Pixel Grid (16px)',
      snapToGridCockpit: 'Snap to Tactical Grid (16px)',
      boardLocked: 'Lock HUD Layout',
      language: 'Interface Language',
      widgetVisibility: 'Show / Hide Modules',
      resetAllLayout: 'Reset All Module Positions',
      resetSampleData: 'Restore Sample Data',
      confirmResetSample: 'Overwrite current local board data with factory samples?',
      confirmYes: 'Yes, Reset Data',
      confirmCancel: 'Cancel',
      exportBackup: 'Export JSON Backup',
      importBackup: 'Import JSON Backup',
      importIcs: 'Import Calendar (.ics)',
      icsImportedCount: 'Imported {n} events from .ics file!',
      backupSuccess: 'Backup restored successfully!',
      backupError: 'Invalid JSON backup file.',
      googleClientId: 'Google OAuth Client ID (PKCE)',
      githubUsername: 'GitHub Username',
      companionUrl: 'Local Companion App URL',
      integrationSecurityNote:
        'Security: Frontend never stores client secrets or passwords. Full OAuth flows and native execution run via PKCE or a separate local companion service.',
      connectDemo: 'Save Configuration',
      syncNow: 'Test Connection & Sync',
      syncSuccess: 'Sync completed!',
      syncFailed: 'API/Companion unreachable (offline or CORS).',
      launchGoogleOAuth: 'Open Google OAuth (PKCE)',
      googleTokenLabel: 'Google OAuth Session Access Token (Optional)',
      googleConnectedAs: 'Google Workspace Connected',
      googleWorkspaceSummary: '{cal} events synced · {mail} unread emails · {files} Drive files',
      disconnect: 'Disconnect',
      close: 'Close',
    },
    pet: {
      sectionTitle: 'Desktop Companion (Tactical Pet)',
      enabled: 'Enable Tactical Pet on Desktop',
      petName: 'Pet Callsign',
      petType: 'Select Companion Unit',
      petMode: 'Behavior Mode',
      types: {
        dog: 'K-9 Cyber Dog',
        drone: 'Recon Drone',
        cat: 'Shadow Cat',
        mech: 'Mini Mech Bot',
      },
      modes: {
        roam: 'Patrol',
        stay: 'Hold',
        sleep: 'Sleep',
      },
      dockLabel: 'Pet',
      levelLabel: 'LVL',
      xpGainToast: '+15 Mission XP!',
      quotesActive: 'Commander, {n} active missions left!',
      quotesAllDone: 'All missions cleared today! GGWP!',
      quotesNight: 'Getting late—remember to rest up.',
      quotesIdle: [
        'HUD telemetry 100% optimal!',
        'Guarding the command deck!',
        'Check your focus schedule!',
        'Stay hydrated, Commander.',
      ],
    },
  },
};
