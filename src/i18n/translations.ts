import type { Language, StickyNoteColor, TodoPriority, TodoStatus } from '@/types';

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
    minimize: string;
    maximize: string;
    restore: string;
    hide: string;
    resetPosition: string;
    dragHint: string;
    resizeHint: string;
  };
  clock: {
    todaySummary: string;
    tasksRemaining: string;
    eventsToday: string;
    notesCount: string;
    focusStatus: string;
  };
  notes: {
    newNote: string;
    titlePlaceholder: string;
    contentPlaceholder: string;
    pin: string;
    unpin: string;
    pinnedBadge: string;
    deleteNote: string;
    changeColor: string;
    emptyTitle: string;
    emptyHint: string;
    autoSaved: string;
    totalNotes: string;
    searchNotes: string;
    bringToFront: string;
    colorNames: Record<StickyNoteColor, string>;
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
    weekdaysShort: string[];
  };
  todo: {
    addTaskPlaceholder: string;
    addTask: string;
    editTask: string;
    deleteTask: string;
    all: string;
    pending: string;
    inProgress: string;
    completed: string;
    priority: string;
    category: string;
    deadline: string;
    dailyProgress: string;
    emptyList: string;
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
  dock: {
    addStickyNote: string;
    manageWidgets: string;
    customizeTheme: string;
    resetLayout: string;
    shortcuts: string;
    addShortcut: string;
    shortcutName: string;
    shortcutUrl: string;
    livelyReady: string;
  };
  settings: {
    title: string;
    subtitle: string;
    boardTheme: string;
    themes: {
      'cream-cork': string;
      'pastel-scrapbook': string;
      'notebook-grid': string;
      'matcha-desk': string;
      'cozy-night': string;
    };
    darkMode: string;
    userName: string;
    clockFormat: string;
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
    language: string;
    widgetVisibility: string;
    resetAllLayout: string;
    resetSampleData: string;
    resetConfirm: string;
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
      minimize: 'Kecilkan',
      maximize: 'Perbesar',
      restore: 'Pulihkan ukuran',
      hide: 'Sembunyikan widget',
      resetPosition: 'Reset posisi',
      dragHint: 'Geser widget',
      resizeHint: 'Ubah ukuran widget',
    },
    clock: {
      todaySummary: 'Ringkasan Hari Ini',
      tasksRemaining: 'tugas aktif',
      eventsToday: 'agenda hari ini',
      notesCount: 'catatan tempel',
      focusStatus: 'Mode Fokus Lokal',
    },
    notes: {
      newNote: 'Catatan Baru',
      titlePlaceholder: 'Judul catatan...',
      contentPlaceholder: 'Tulis ide, pengingat, atau daftar singkat...',
      pin: 'Sematkan catatan',
      unpin: 'Lepas sematan',
      pinnedBadge: 'Disematkan',
      deleteNote: 'Hapus catatan',
      changeColor: 'Ganti warna',
      emptyTitle: 'Papan catatan masih kosong',
      emptyHint: 'Klik "Catatan Baru" untuk menempelkan sticky note pertamamu!',
      autoSaved: 'Tersimpan otomatis',
      totalNotes: 'Total Catatan',
      searchNotes: 'Cari catatan...',
      bringToFront: 'Bawa ke depan',
      colorNames: {
        pink: 'Soft Pink',
        yellow: 'Soft Yellow',
        green: 'Pastel Green',
        blue: 'Baby Blue',
        cream: 'Warm Cream',
        lavender: 'Soft Lavender',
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
      weekdaysShort: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    },
    todo: {
      addTaskPlaceholder: 'Tambah tugas baru...',
      addTask: 'Tambah',
      editTask: 'Edit tugas',
      deleteTask: 'Hapus tugas',
      all: 'Semua',
      pending: 'Pending',
      inProgress: 'Dikerjakan',
      completed: 'Selesai',
      priority: 'Prioritas',
      category: 'Kategori',
      deadline: 'Tenggat',
      dailyProgress: 'Progres Harian',
      emptyList: 'Belum ada tugas di filter ini.',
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
    dock: {
      addStickyNote: 'Catatan Baru',
      manageWidgets: 'Widget',
      customizeTheme: 'Tema',
      resetLayout: 'Reset Posisi',
      shortcuts: 'Pintasan Cepat',
      addShortcut: 'Tambah Pintasan',
      shortcutName: 'Nama',
      shortcutUrl: 'URL',
      livelyReady: 'Mode Lively Siap',
    },
    settings: {
      title: 'Kustomisasi Papan',
      subtitle: 'Atur tema, tampilan widget, dan preferensi personalmu',
      boardTheme: 'Tema Latar Papan',
      themes: {
        'cream-cork': 'Cream Corkboard',
        'pastel-scrapbook': 'Pastel Scrapbook',
        'notebook-grid': 'Kertas Kotak Study',
        'matcha-desk': 'Meja Matcha Pastel',
        'cozy-night': 'Cozy Night Board',
      },
      darkMode: 'Mode Gelap (Dark Mode)',
      userName: 'Nama Sapaan',
      clockFormat: 'Format Jam',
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
      language: 'Bahasa Antarmuka',
      widgetVisibility: 'Tampilkan / Sembunyikan Widget',
      resetAllLayout: 'Reset Posisi Semua Widget',
      resetSampleData: 'Muat Ulang Data Contoh',
      resetConfirm: 'Semua posisi widget akan dikembalikan ke tata letak awal.',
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
      minimize: 'Minimize',
      maximize: 'Maximize',
      restore: 'Restore size',
      hide: 'Hide widget',
      resetPosition: 'Reset position',
      dragHint: 'Drag widget',
      resizeHint: 'Resize widget',
    },
    clock: {
      todaySummary: 'Today Overview',
      tasksRemaining: 'active tasks',
      eventsToday: 'events today',
      notesCount: 'sticky notes',
      focusStatus: 'Local-First Mode',
    },
    notes: {
      newNote: 'New Note',
      titlePlaceholder: 'Note title...',
      contentPlaceholder: 'Write an idea, reminder, or quick note...',
      pin: 'Pin note',
      unpin: 'Unpin note',
      pinnedBadge: 'Pinned',
      deleteNote: 'Delete note',
      changeColor: 'Change color',
      emptyTitle: 'Your sticky board is empty',
      emptyHint: 'Click "New Note" to stick your first note on the board!',
      autoSaved: 'Auto-saved',
      totalNotes: 'Total Notes',
      searchNotes: 'Search notes...',
      bringToFront: 'Bring to front',
      colorNames: {
        pink: 'Soft Pink',
        yellow: 'Soft Yellow',
        green: 'Pastel Green',
        blue: 'Baby Blue',
        cream: 'Warm Cream',
        lavender: 'Soft Lavender',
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
      weekdaysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    todo: {
      addTaskPlaceholder: 'Add a new task...',
      addTask: 'Add',
      editTask: 'Edit task',
      deleteTask: 'Delete task',
      all: 'All',
      pending: 'Pending',
      inProgress: 'In Progress',
      completed: 'Completed',
      priority: 'Priority',
      category: 'Category',
      deadline: 'Deadline',
      dailyProgress: 'Daily Progress',
      emptyList: 'No tasks match this filter.',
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
    dock: {
      addStickyNote: 'New Note',
      manageWidgets: 'Widgets',
      customizeTheme: 'Theme',
      resetLayout: 'Reset Layout',
      shortcuts: 'Quick Shortcuts',
      addShortcut: 'Add Shortcut',
      shortcutName: 'Label',
      shortcutUrl: 'URL',
      livelyReady: 'Lively Ready',
    },
    settings: {
      title: 'Customize Board',
      subtitle: 'Personalize your theme, widget layout, and preferences',
      boardTheme: 'Board Background Theme',
      themes: {
        'cream-cork': 'Cream Corkboard',
        'pastel-scrapbook': 'Pastel Scrapbook',
        'notebook-grid': 'Study Grid Paper',
        'matcha-desk': 'Matcha Pastel Desk',
        'cozy-night': 'Cozy Night Board',
      },
      darkMode: 'Dark Mode',
      userName: 'Greeting Name',
      clockFormat: 'Clock Format',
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
      language: 'Interface Language',
      widgetVisibility: 'Show / Hide Widgets',
      resetAllLayout: 'Reset All Widget Positions',
      resetSampleData: 'Restore Sample Data',
      resetConfirm: 'All widgets will return to their default positions.',
      close: 'Close',
    },
  },
};
