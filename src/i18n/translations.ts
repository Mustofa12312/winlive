import type {
  KanbanColumnId,
  Language,
  StickerKind,
  StickyNoteColor,
  TapeStyle,
  TodoPriority,
  TodoStatus,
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
  };
  kanban: {
    addCard: string;
    cardTitle: string;
    description: string;
    moveLeft: string;
    moveRight: string;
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
  };
  settings: {
    title: string;
    subtitle: string;
    tabAppearance: string;
    tabWidgets: string;
    tabBackup: string;
    tabIntegrations: string;
    boardTheme: string;
    customBackground: string;
    bgNone: string;
    bgWaves: string;
    bgGingham: string;
    themes: {
      'cream-cork': string;
      'pastel-scrapbook': string;
      'notebook-grid': string;
      'matcha-desk': string;
      'cozy-night': string;
    };
    darkMode: string;
    userName: string;
    weatherCity: string;
    weatherEnabled: string;
    clock24h: string;
    showSeconds: string;
    widgetOpacity: string;
    decorations: string;
    decorationStyle: {
      full: string;
      minimal: string;
      none: string;
    };
    defaultNoteColor: string;
    snapToGrid: string;
    boardLocked: string;
    language: string;
    widgetVisibility: string;
    resetAllLayout: string;
    resetSampleData: string;
    exportBackup: string;
    importBackup: string;
    backupSuccess: string;
    backupError: string;
    googleClientId: string;
    githubUsername: string;
    companionUrl: string;
    integrationSecurityNote: string;
    connectDemo: string;
    disconnect: string;
    close: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  id: {
    appName: 'Cute Digital Board',
    appSubtitle: 'Papan Aktivitas Digital Interaktif',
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
      reminders: 'Pengingat Hari Ini',
      notesPanel: 'Indeks Catatan',
      kanban: 'Papan Kanban',
      whiteboard: 'Papan Tulis Ide',
      launcher: 'Peluncur Pintasan',
      systemMonitor: 'Monitor Sistem',
      minimize: 'Kecilkan',
      maximize: 'Perbesar',
      restore: 'Pulihkan ukuran',
      hide: 'Sembunyikan widget',
      resetPosition: 'Reset posisi',
      dragHint: 'Geser widget',
      resizeHint: 'Ubah ukuran widget',
      boardLockedHint: 'Papan sedang dikunci',
    },
    clock: {
      todaySummary: 'Ringkasan Hari Ini',
      tasksRemaining: 'tugas aktif',
      eventsToday: 'agenda hari ini',
      notesCount: 'catatan tempel',
      weatherOffline: 'Offline',
      weatherLoading: 'Memuat cuaca...',
      weatherClear: 'Cerah',
      weatherCloudy: 'Berawan',
      weatherRain: 'Hujan',
      weatherStorm: 'Badai',
    },
    notes: {
      newNote: 'Catatan Baru',
      titlePlaceholder: 'Judul catatan...',
      contentPlaceholder: 'Tulis ide, pengingat, atau daftar singkat...',
      pin: 'Sematkan catatan',
      unpin: 'Lepas sematan',
      pinnedBadge: 'Disematkan',
      deleteNote: 'Hapus catatan',
      duplicateNote: 'Duplikat catatan',
      changeColor: 'Ganti warna',
      changeTape: 'Ganti tempelan',
      emptyTitle: 'Papan catatan masih kosong',
      emptyHint: 'Klik "Catatan Baru" untuk menempelkan sticky note pertamamu!',
      autoSaved: 'Tersimpan',
      totalNotes: 'Total Catatan',
      searchNotes: 'Cari catatan...',
      tapeNames: {
        'washi-pink': 'Washi Pink',
        'washi-blue': 'Washi Biru',
        'washi-mint': 'Washi Mint',
        'washi-yellow': 'Washi Kuning',
        pin: 'Pin Papan',
        none: 'Polos',
      },
      colorNames: {
        pink: 'Soft Pink',
        yellow: 'Soft Yellow',
        green: 'Pastel Green',
        blue: 'Baby Blue',
        cream: 'Warm Cream',
        lavender: 'Soft Lavender',
      },
    },
    stickers: {
      addSticker: 'Stiker',
      removeSticker: 'Hapus stiker',
      names: {
        cloud: 'Awan Lucu',
        matcha: 'Teh Matcha',
        flower: 'Bunga Pastel',
        star: 'Bintang',
        cat: 'Kucing Mungil',
        heart: 'Hati Pastel',
      },
    },
    calendar: {
      monthView: 'Bulan',
      weekView: 'Minggu',
      dayView: 'Hari',
      today: 'Hari Ini',
      addEvent: 'Tambah Jadwal',
      editEvent: 'Edit Jadwal',
      deleteEvent: 'Hapus Jadwal',
      noEvents: 'Belum ada jadwal di tanggal ini.',
      eventTitle: 'Judul kegiatan',
      eventDate: 'Tanggal',
      startTime: 'Mulai',
      endTime: 'Selesai',
      description: 'Catatan tambahan',
      reminder: 'Pengingat',
      noReminder: 'Tanpa pengingat',
      minutesBefore: 'menit sebelumnya',
      save: 'Simpan',
      cancel: 'Batal',
      upcomingAgenda: 'Agenda Terpilih',
      dayTimeline: 'Timeline Harian',
      allDay: 'Sepanjang hari',
      reminderAlertTitle: 'Pengingat Jadwal',
      dismiss: 'Tutup',
      weekdaysShort: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    },
    todo: {
      addTaskPlaceholder: 'Tambah tugas baru...',
      addTask: 'Tambah',
      editTask: 'Edit tugas',
      deleteTask: 'Hapus tugas',
      all: 'Semua',
      allCategories: 'Semua Kategori',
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
      upcomingEvents: 'Agenda Mendatang',
      dueTasks: 'Tugas Prioritas / Tenggat',
      nothingDue: 'Semua aman! Tidak ada tenggat mendesak.',
      overdue: 'Terlewat',
      dueToday: 'Hari ini',
    },
    kanban: {
      addCard: 'Tambah Kartu',
      cardTitle: 'Judul kartu...',
      description: 'Deskripsi singkat',
      moveLeft: 'Geser kiri',
      moveRight: 'Geser kanan',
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
      addSticky: 'Sticky Ide',
      addText: 'Kotak Teks',
      addMindNode: 'Node Mind Map',
      connectNodes: 'Hubungkan Ide',
      connectingHint: 'Pilih node tujuan untuk menghubungkan garis...',
      zoomIn: 'Perbesar',
      zoomOut: 'Perkecil',
      resetZoom: 'Reset Zoom',
      clearEdges: 'Hapus Garis',
      deleteNode: 'Hapus elemen',
    },
    launcher: {
      title: 'Peluncur Aplikasi & Web',
      subtitle: 'Pintasan web favorit dan protokol aplikasi lokal',
      openLink: 'Buka',
      companionNote:
        'Catatan: Menjalankan file .exe Windows secara langsung membutuhkan companion app lokal (opsional). Pintasan web & URI protocol (vscode://, ms-settings:) bekerja langsung.',
      addShortcut: 'Tambah Pintasan',
      protocolPresets: 'Preset Protokol Windows/App',
    },
    systemMonitor: {
      title: 'Monitor Sistem & Koneksi',
      networkOnline: 'Terhubung (Online)',
      networkOffline: 'Offline',
      cpuCores: 'Core Logis CPU',
      deviceMemory: 'Memori Browser/Perangkat',
      browserStorage: 'Kuota Penyimpanan Lokal',
      battery: 'Baterai',
      batteryUnavailable: 'Tidak tersedia di browser ini',
      companionStatus: 'Windows Companion Bridge',
      companionDisconnected: 'Mode Browser API (tanpa companion)',
      companionConnected: 'Terhubung ke Companion',
    },
    dock: {
      addStickyNote: 'Catatan Baru',
      manageWidgets: 'Widget',
      addStickers: 'Stiker',
      customizeTheme: 'Tema',
      resetLayout: 'Reset Posisi',
      shortcuts: 'Pintasan Cepat',
      addShortcut: 'Tambah Pintasan',
      shortcutName: 'Nama',
      shortcutUrl: 'URL / URI',
      lockBoard: 'Kunci Papan',
      unlockBoard: 'Buka Kunci',
      cleanMode: 'Mode Bersih',
      exitCleanMode: 'Tampilkan Dock',
    },
    settings: {
      title: 'Kustomisasi & Pengaturan',
      subtitle: 'Atur tema papan, widget, cadangan data, dan integrasi',
      tabAppearance: 'Tampilan',
      tabWidgets: 'Widget',
      tabBackup: 'Backup Data',
      tabIntegrations: 'Integrasi',
      boardTheme: 'Tema Latar Papan',
      customBackground: 'Pola Tambahan Latar',
      bgNone: 'Bawaan Tema',
      bgWaves: 'Gelombang Pastel',
      bgGingham: 'Kain Kotak Gingham',
      themes: {
        'cream-cork': 'Cream Corkboard',
        'pastel-scrapbook': 'Pastel Scrapbook',
        'notebook-grid': 'Kertas Kotak Study',
        'matcha-desk': 'Meja Matcha Pastel',
        'cozy-night': 'Cozy Night Board',
      },
      darkMode: 'Mode Gelap (Dark Mode)',
      userName: 'Nama Sapaan',
      weatherCity: 'Kota Cuaca (Open-Meteo)',
      weatherEnabled: 'Tampilkan Cuaca di Jam',
      clock24h: 'Gunakan 24 Jam',
      showSeconds: 'Tampilkan Detik',
      widgetOpacity: 'Transparansi Kartu Widget',
      decorations: 'Dekorasi Washi Tape & Stiker',
      decorationStyle: {
        full: 'Lengkap',
        minimal: 'Minimal',
        none: 'Polos',
      },
      defaultNoteColor: 'Warna Default Sticky Note',
      snapToGrid: 'Tempel ke Grid (Snap 16px)',
      boardLocked: 'Kunci Posisi Papan (Lock Mode)',
      language: 'Bahasa Antarmuka',
      widgetVisibility: 'Tampilkan / Sembunyikan Widget',
      resetAllLayout: 'Reset Posisi Semua Widget',
      resetSampleData: 'Muat Ulang Data Contoh',
      exportBackup: 'Ekspor Backup JSON',
      importBackup: 'Impor Backup JSON',
      backupSuccess: 'Data cadangan berhasil dipulihkan!',
      backupError: 'File JSON tidak valid atau rusak.',
      googleClientId: 'Google OAuth Client ID (PKCE, tanpa secret)',
      githubUsername: 'Username GitHub',
      companionUrl: 'URL Companion App Lokal (opsional)',
      integrationSecurityNote:
        'Keamanan: Aplikasi frontend tidak menyimpan client secret atau password. Kredensial OAuth penuh dan eksekusi aplikasi Windows diproses melalui flow PKCE atau companion lokal terpisah.',
      connectDemo: 'Simpan Konfigurasi',
      disconnect: 'Putuskan',
      close: 'Tutup',
    },
  },
  en: {
    appName: 'Cute Digital Board',
    appSubtitle: 'Interactive Personal Desktop Workspace',
    greetings: {
      morning: 'Good morning',
      afternoon: 'Good afternoon',
      evening: 'Good evening',
      night: 'Good night',
    },
    widgets: {
      clock: 'Clock & Greeting',
      calendar: 'Calendar & Agenda',
      todo: 'To-Do List',
      reminders: 'Today Reminders',
      notesPanel: 'Notes Index',
      kanban: 'Kanban Board',
      whiteboard: 'Digital Whiteboard',
      launcher: 'App Launcher',
      systemMonitor: 'System Monitor',
      minimize: 'Minimize',
      maximize: 'Maximize',
      restore: 'Restore size',
      hide: 'Hide widget',
      resetPosition: 'Reset position',
      dragHint: 'Drag widget',
      resizeHint: 'Resize widget',
      boardLockedHint: 'Board layout is locked',
    },
    clock: {
      todaySummary: 'Today Overview',
      tasksRemaining: 'active tasks',
      eventsToday: 'events today',
      notesCount: 'sticky notes',
      weatherOffline: 'Offline',
      weatherLoading: 'Loading weather...',
      weatherClear: 'Clear',
      weatherCloudy: 'Cloudy',
      weatherRain: 'Rain',
      weatherStorm: 'Storm',
    },
    notes: {
      newNote: 'New Note',
      titlePlaceholder: 'Note title...',
      contentPlaceholder: 'Write an idea, reminder, or quick note...',
      pin: 'Pin note',
      unpin: 'Unpin note',
      pinnedBadge: 'Pinned',
      deleteNote: 'Delete note',
      duplicateNote: 'Duplicate note',
      changeColor: 'Change color',
      changeTape: 'Change tape/pin',
      emptyTitle: 'Your sticky board is empty',
      emptyHint: 'Click "New Note" to stick your first note on the board!',
      autoSaved: 'Saved',
      totalNotes: 'Total Notes',
      searchNotes: 'Search notes...',
      tapeNames: {
        'washi-pink': 'Pink Washi',
        'washi-blue': 'Blue Washi',
        'washi-mint': 'Mint Washi',
        'washi-yellow': 'Yellow Washi',
        pin: 'Pushpin',
        none: 'None',
      },
      colorNames: {
        pink: 'Soft Pink',
        yellow: 'Soft Yellow',
        green: 'Pastel Green',
        blue: 'Baby Blue',
        cream: 'Warm Cream',
        lavender: 'Soft Lavender',
      },
    },
    stickers: {
      addSticker: 'Stickers',
      removeSticker: 'Remove sticker',
      names: {
        cloud: 'Cute Cloud',
        matcha: 'Matcha Cup',
        flower: 'Pastel Flower',
        star: 'Happy Star',
        cat: 'Mochi Cat',
        heart: 'Pastel Heart',
      },
    },
    calendar: {
      monthView: 'Month',
      weekView: 'Week',
      dayView: 'Day',
      today: 'Today',
      addEvent: 'Add Event',
      editEvent: 'Edit Event',
      deleteEvent: 'Delete Event',
      noEvents: 'No events scheduled for this date.',
      eventTitle: 'Event title',
      eventDate: 'Date',
      startTime: 'Start',
      endTime: 'End',
      description: 'Notes',
      reminder: 'Reminder',
      noReminder: 'No reminder',
      minutesBefore: 'minutes before',
      save: 'Save',
      cancel: 'Cancel',
      upcomingAgenda: 'Selected Day Agenda',
      dayTimeline: 'Daily Timeline',
      allDay: 'All day',
      reminderAlertTitle: 'Upcoming Event Reminder',
      dismiss: 'Dismiss',
      weekdaysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    todo: {
      addTaskPlaceholder: 'Add a new task...',
      addTask: 'Add',
      editTask: 'Edit task',
      deleteTask: 'Delete task',
      all: 'All',
      allCategories: 'All Categories',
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
      title: 'Reminders & Focus',
      upcomingEvents: 'Upcoming Events',
      dueTasks: 'Priority & Due Tasks',
      nothingDue: 'All clear! No urgent deadlines right now.',
      overdue: 'Overdue',
      dueToday: 'Today',
    },
    kanban: {
      addCard: 'Add Card',
      cardTitle: 'Card title...',
      description: 'Short description',
      moveLeft: 'Move left',
      moveRight: 'Move right',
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
      addSticky: 'Sticky Idea',
      addText: 'Text Box',
      addMindNode: 'Mind Node',
      connectNodes: 'Connect Nodes',
      connectingHint: 'Click target node to draw connection...',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      resetZoom: 'Reset Zoom',
      clearEdges: 'Clear Lines',
      deleteNode: 'Delete element',
    },
    launcher: {
      title: 'App & Web Launcher',
      subtitle: 'Favorite web links and desktop app URI shortcuts',
      openLink: 'Open',
      companionNote:
        'Note: Launching local Windows .exe executables directly requires an optional companion app. Web bookmarks and URI protocols (vscode://, ms-settings:) work directly.',
      addShortcut: 'Add Shortcut',
      protocolPresets: 'Windows / App URI Presets',
    },
    systemMonitor: {
      title: 'System & Connection Monitor',
      networkOnline: 'Online',
      networkOffline: 'Offline',
      cpuCores: 'Logical CPU Cores',
      deviceMemory: 'Browser / Device Memory',
      browserStorage: 'Local Storage Quota',
      battery: 'Battery',
      batteryUnavailable: 'Unavailable in this browser',
      companionStatus: 'Windows Companion Bridge',
      companionDisconnected: 'Browser API Mode (no companion)',
      companionConnected: 'Connected to Companion',
    },
    dock: {
      addStickyNote: 'New Note',
      manageWidgets: 'Widgets',
      addStickers: 'Stickers',
      customizeTheme: 'Theme',
      resetLayout: 'Reset Layout',
      shortcuts: 'Quick Shortcuts',
      addShortcut: 'Add Shortcut',
      shortcutName: 'Label',
      shortcutUrl: 'URL / URI',
      lockBoard: 'Lock Board',
      unlockBoard: 'Unlock Board',
      cleanMode: 'Clean View',
      exitCleanMode: 'Show Dock',
    },
    settings: {
      title: 'Customize & Settings',
      subtitle: 'Configure themes, widgets, backups, and integrations',
      tabAppearance: 'Appearance',
      tabWidgets: 'Widgets',
      tabBackup: 'Backup',
      tabIntegrations: 'Integrations',
      boardTheme: 'Board Background Theme',
      customBackground: 'Background Pattern Overlay',
      bgNone: 'Theme Default',
      bgWaves: 'Pastel Waves',
      bgGingham: 'Cream Gingham',
      themes: {
        'cream-cork': 'Cream Corkboard',
        'pastel-scrapbook': 'Pastel Scrapbook',
        'notebook-grid': 'Study Grid Paper',
        'matcha-desk': 'Matcha Pastel Desk',
        'cozy-night': 'Cozy Night Board',
      },
      darkMode: 'Dark Mode',
      userName: 'Greeting Name',
      weatherCity: 'Weather City (Open-Meteo)',
      weatherEnabled: 'Show Weather in Clock',
      clock24h: 'Use 24-hour clock',
      showSeconds: 'Show seconds',
      widgetOpacity: 'Widget Card Opacity',
      decorations: 'Washi Tape & Sticker Decorations',
      decorationStyle: {
        full: 'Full',
        minimal: 'Minimal',
        none: 'Clean',
      },
      defaultNoteColor: 'Default Sticky Note Color',
      snapToGrid: 'Snap to Grid (16px)',
      boardLocked: 'Lock Board Layout',
      language: 'Interface Language',
      widgetVisibility: 'Show / Hide Widgets',
      resetAllLayout: 'Reset All Widget Positions',
      resetSampleData: 'Restore Sample Data',
      exportBackup: 'Export JSON Backup',
      importBackup: 'Import JSON Backup',
      backupSuccess: 'Backup restored successfully!',
      backupError: 'Invalid or corrupted JSON backup file.',
      googleClientId: 'Google OAuth Client ID (PKCE, no client secret)',
      githubUsername: 'GitHub Username',
      companionUrl: 'Local Companion App URL (optional)',
      integrationSecurityNote:
        'Security: Frontend never stores client secrets or passwords. Full OAuth flows and native Windows execution belong to PKCE or an external local companion service.',
      connectDemo: 'Save Configuration',
      disconnect: 'Disconnect',
      close: 'Close',
    },
  },
};
