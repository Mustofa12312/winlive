import { addDays } from 'date-fns';
import type {
  BoardSticker,
  CalendarEvent,
  KanbanCard,
  Language,
  StickyNote,
  ThemeSettings,
  TodoItem,
  WhiteboardState,
} from '@/types';
import { formatISODate } from '@/utils/date';
import { clamp, computeDefaultWidgets, getDesktopBoardFrame } from '@/utils/layout';
import { cacheThemeToLocalStorage, db } from './db';

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  id: 'default',
  uiStyle: 'sci-fi-cockpit',
  boardTheme: 'tactical-charcoal',
  fontPreset: 'tactical-cyber',
  darkMode: true,
  defaultNoteColor: 'pink',
  widgetOpacity: 100,
  showDecorations: true,
  decorationStyle: 'full',
  userName: 'Sahabat',
  clock24h: true,
  showSeconds: true,
  language: 'id',
  snapToGrid: false,
  boardLocked: false,
  cleanWallpaperMode: false,
  customBackgroundId: 'none',
  customWallpaperDataUrl: undefined,
  lowPowerMode: false,
  weatherCity: 'Jakarta',
  weatherEnabled: true,
  shortcuts: [
    {
      id: 'sc-google',
      label: 'Google',
      url: 'https://www.google.com',
      icon: 'search',
      color: 'blue',
      kind: 'web',
    },
    {
      id: 'sc-calendar',
      label: 'G-Calendar',
      url: 'https://calendar.google.com',
      icon: 'calendar',
      color: 'green',
      kind: 'web',
    },
    {
      id: 'sc-github',
      label: 'GitHub',
      url: 'https://github.com',
      icon: 'github',
      color: 'cream',
      kind: 'web',
    },
    {
      id: 'sc-youtube',
      label: 'Lofi Music',
      url: 'https://www.youtube.com/results?search_query=lofi+study+beats',
      icon: 'music',
      color: 'pink',
      kind: 'web',
    },
  ],
  integrations: {
    googleClientId: '',
    googleConnected: false,
    githubUsername: '',
    companionUrl: 'http://localhost:4820',
  },
  pet: {
    enabled: true,
    type: 'dog',
    name: 'REX-01',
    x: 640,
    y: 0,
    xp: 25,
    level: 1,
    mode: 'roam',
  },
};

export function createSampleStickers(
  viewportWidth: number,
  viewportHeight: number
): BoardSticker[] {
  const vw = Math.max(360, viewportWidth);
  const vh = Math.max(540, viewportHeight);
  const hasWideMargins = vw >= 1380;

  return [
    {
      id: 'stk-tank',
      stickerId: 'tank',
      x: 16,
      y: 16,
      scale: 1,
      rotation: 0,
      zIndex: 3,
    },
    {
      id: 'stk-coffee',
      stickerId: 'coffee',
      x: Math.max(24, vw - 76),
      y: 16,
      scale: 1,
      rotation: 0,
      zIndex: 3,
    },
    {
      id: 'stk-radar',
      stickerId: 'radar',
      x: hasWideMargins ? 24 : Math.round(vw * 0.28),
      y: hasWideMargins ? Math.max(140, vh - 120) : Math.max(140, vh - 138),
      scale: 0.9,
      rotation: 0,
      zIndex: 3,
    },
  ];
}

export function createSampleNotes(
  viewportWidth: number,
  viewportHeight: number,
  language: Language = 'id'
): StickyNote[] {
  const isCompact = viewportWidth < 1024;
  const vw = viewportWidth;
  const vh = Math.max(600, viewportHeight);
  const now = new Date().toISOString();

  if (isCompact) {
    return [
      {
        id: 'note-welcome',
        title: language === 'en' ? 'Welcome!' : 'Selamat Datang!',
        content:
          language === 'en'
            ? 'Drag notes or widgets anywhere, resize corners, and click text to edit.'
            : 'Geser catatan atau widget ke mana saja, tarik sudut untuk ubah ukuran, dan klik teks untuk mengedit.',
        color: 'pink',
        x: 20,
        y: Math.max(180, vh - 260),
        width: Math.min(260, vw - 40),
        height: 175,
        createdAt: now,
        updatedAt: now,
        pinned: true,
        rotation: 0,
        tapeStyle: 'dither-orange',
        zIndex: 14,
      },
    ];
  }

  const { centerX, centerW } = getDesktopBoardFrame(vw);
  const contentTop = 18 + 116 + 20;
  const availableH = Math.max(420, vh - contentTop - 84);

  const gap = 20;
  const noteW = Math.floor((centerW - gap) / 2);
  const noteH = clamp(Math.round((availableH - 135) * 0.48), 186, 224);
  const row2Y = contentTop + 8 + noteH + 20;
  const note3W = Math.min(Math.round(centerW * 0.76), 470);
  const note3X = centerX + Math.round((centerW - note3W) / 2);
  const note3H = clamp(Math.round((availableH - 135) * 0.42), 160, 195);

  if (language === 'en') {
    return [
      {
        id: 'note-welcome',
        title: 'Welcome!',
        content:
          'Drag notes or widgets anywhere, resize from corners, and click text to edit. Auto-saved locally!',
        color: 'pink',
        x: centerX,
        y: contentTop + 8,
        width: noteW,
        height: noteH,
        createdAt: now,
        updatedAt: now,
        pinned: true,
        rotation: 0,
        tapeStyle: 'dither-orange',
        zIndex: 6,
      },
      {
        id: 'note-ideas',
        title: 'Quick Briefing',
        content:
          '- Organize command deck\n- Hydrate / brew black coffee\n- Check weekly focus targets',
        color: 'blue',
        x: centerX + noteW + gap,
        y: contentTop + 8,
        width: noteW,
        height: noteH,
        createdAt: now,
        updatedAt: now,
        pinned: false,
        rotation: 0,
        tapeStyle: 'dither-blue',
        zIndex: 5,
      },
      {
        id: 'note-quote',
        title: 'Quest Log',
        content:
          'Small consistent progress today beats grand delayed plans every single time.',
        color: 'green',
        x: note3X,
        y: row2Y,
        width: note3W,
        height: note3H,
        createdAt: now,
        updatedAt: now,
        pinned: false,
        rotation: 0,
        tapeStyle: 'dither-olive',
        zIndex: 4,
      },
    ];
  }

  return [
    {
      id: 'note-welcome',
      title: 'Selamat Datang!',
      content:
        'Geser catatan atau widget ke mana saja, tarik sudut untuk ubah ukuran, dan klik teks untuk mengedit. Tersimpan otomatis!',
      color: 'pink',
      x: centerX,
      y: contentTop + 8,
      width: noteW,
      height: noteH,
      createdAt: now,
      updatedAt: now,
      pinned: true,
      rotation: 0,
      tapeStyle: 'dither-orange',
      zIndex: 6,
    },
    {
      id: 'note-ideas',
      title: 'Ide & Catatan Cepat',
      content:
        '- Rapikan meja kerja digital\n- Minum air putih / kopi hangat\n- Cek jadwal fokus minggu ini',
      color: 'blue',
      x: centerX + noteW + gap,
      y: contentTop + 8,
      width: noteW,
      height: noteH,
      createdAt: now,
      updatedAt: now,
      pinned: false,
      rotation: 0,
      tapeStyle: 'dither-blue',
      zIndex: 5,
    },
    {
      id: 'note-quote',
      title: 'Pengingat Fokus',
      content:
        'Langkah kecil yang konsisten hari ini jauh lebih berarti daripada rencana besar yang tertunda.',
      color: 'green',
      x: note3X,
      y: row2Y,
      width: note3W,
      height: note3H,
      createdAt: now,
      updatedAt: now,
      pinned: false,
      rotation: 0,
      tapeStyle: 'dither-olive',
      zIndex: 4,
    },
  ];
}

export function createSampleTodos(language: Language = 'id'): TodoItem[] {
  const now = new Date();
  const todayStr = formatISODate(now);
  const tomorrowStr = formatISODate(addDays(now, 1));
  const isoNow = now.toISOString();

  if (language === 'en') {
    return [
      {
        id: 'todo-1',
        title: 'Configure tactical HUD theme & callsign',
        category: 'Personal',
        priority: 'high',
        status: 'in_progress',
        deadline: todayStr,
        order: 0,
        createdAt: isoNow,
        updatedAt: isoNow,
      },
      {
        id: 'todo-2',
        title: 'Review today calendar schedule',
        category: 'Work',
        priority: 'medium',
        status: 'pending',
        deadline: todayStr,
        order: 1,
        createdAt: isoNow,
        updatedAt: isoNow,
      },
      {
        id: 'todo-3',
        title: 'Write top 3 targets on quest plates',
        category: 'Project',
        priority: 'low',
        status: 'completed',
        deadline: todayStr,
        order: 2,
        createdAt: isoNow,
        updatedAt: isoNow,
      },
      {
        id: 'todo-4',
        title: 'Prepare tomorrow morning deep focus',
        category: 'Study',
        priority: 'medium',
        status: 'pending',
        deadline: tomorrowStr,
        order: 3,
        createdAt: isoNow,
        updatedAt: isoNow,
      },
    ];
  }

  return [
    {
      id: 'todo-1',
      title: 'Atur tema papan & nama sapaan',
      category: 'Pribadi',
      priority: 'high',
      status: 'in_progress',
      deadline: todayStr,
      order: 0,
      createdAt: isoNow,
      updatedAt: isoNow,
    },
    {
      id: 'todo-2',
      title: 'Tinjau agenda kalender hari ini',
      category: 'Kerja',
      priority: 'medium',
      status: 'pending',
      deadline: todayStr,
      order: 1,
      createdAt: isoNow,
      updatedAt: isoNow,
    },
    {
      id: 'todo-3',
      title: 'Tulis 3 target utama di catatan taktis',
      category: 'Proyek',
      priority: 'low',
      status: 'completed',
      deadline: todayStr,
      order: 2,
      createdAt: isoNow,
      updatedAt: isoNow,
    },
    {
      id: 'todo-4',
      title: 'Siapkan sesi fokus besok pagi',
      category: 'Belajar',
      priority: 'medium',
      status: 'pending',
      deadline: tomorrowStr,
      order: 3,
      createdAt: isoNow,
      updatedAt: isoNow,
    },
  ];
}

export function createSampleEvents(language: Language = 'id'): CalendarEvent[] {
  const now = new Date();
  const todayStr = formatISODate(now);
  const tomorrowStr = formatISODate(addDays(now, 1));
  const twoDaysStr = formatISODate(addDays(now, 2));
  const isoNow = now.toISOString();

  if (language === 'en') {
    return [
      {
        id: 'evt-1',
        title: 'Morning Focus Block',
        description: 'Execute top priority without distractions',
        date: todayStr,
        startTime: '09:00',
        endTime: '10:30',
        color: 'blue',
        reminderMinutes: 15,
        createdAt: isoNow,
        updatedAt: isoNow,
      },
      {
        id: 'evt-2',
        title: 'Coffee & Tactical Break',
        description: 'Rest eyes for 15 minutes',
        date: todayStr,
        startTime: '15:00',
        endTime: '15:15',
        color: 'green',
        reminderMinutes: 10,
        createdAt: isoNow,
        updatedAt: isoNow,
      },
      {
        id: 'evt-3',
        title: 'Weekly Review & Ops Planning',
        description: 'Audit completed tasks and next sprint',
        date: tomorrowStr,
        startTime: '10:00',
        endTime: '11:00',
        color: 'pink',
        reminderMinutes: 30,
        createdAt: isoNow,
        updatedAt: isoNow,
      },
      {
        id: 'evt-4',
        title: 'Technical Reading Hour',
        date: twoDaysStr,
        startTime: '19:30',
        endTime: '20:30',
        color: 'yellow',
        createdAt: isoNow,
        updatedAt: isoNow,
      },
    ];
  }

  return [
    {
      id: 'evt-1',
      title: 'Sesi Fokus Pagi',
      description: 'Kerjakan prioritas utama tanpa distraksi',
      date: todayStr,
      startTime: '09:00',
      endTime: '10:30',
      color: 'blue',
      reminderMinutes: 15,
      createdAt: isoNow,
      updatedAt: isoNow,
    },
    {
      id: 'evt-2',
      title: 'Istirahat Kopi & Stretching',
      description: 'Istirahatkan mata 15 menit',
      date: todayStr,
      startTime: '15:00',
      endTime: '15:15',
      color: 'green',
      reminderMinutes: 10,
      createdAt: isoNow,
      updatedAt: isoNow,
    },
    {
      id: 'evt-3',
      title: 'Review Mingguan & Rencana',
      description: 'Evaluasi progres tugas dan agenda',
      date: tomorrowStr,
      startTime: '10:00',
      endTime: '11:00',
      color: 'pink',
      reminderMinutes: 30,
      createdAt: isoNow,
      updatedAt: isoNow,
    },
    {
      id: 'evt-4',
      title: 'Waktu Baca Teknis',
      date: twoDaysStr,
      startTime: '19:30',
      endTime: '20:30',
      color: 'yellow',
      createdAt: isoNow,
      updatedAt: isoNow,
    },
  ];
}

export function createSampleKanbanCards(language: Language = 'id'): KanbanCard[] {
  const now = new Date().toISOString();
  const todayStr = formatISODate(new Date());

  if (language === 'en') {
    return [
      {
        id: 'kb-1',
        column: 'backlog',
        title: 'Collect retro pixel HUD icons',
        description: 'Choose sharp 16-bit icons for command dock',
        priority: 'low',
        category: 'Personal',
        order: 0,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'kb-2',
        column: 'todo',
        title: 'Organize weekly mission sprint',
        description: 'Break down top deliverables into clear steps',
        priority: 'high',
        category: 'Project',
        deadline: todayStr,
        order: 0,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'kb-3',
        column: 'in_progress',
        title: 'Run Tactical Pixel HUD workflow',
        priority: 'high',
        category: 'Work',
        order: 0,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'kb-4',
        column: 'review',
        title: 'Verify Lively Wallpaper properties',
        priority: 'medium',
        category: 'Work',
        order: 0,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: 'kb-5',
        column: 'done',
        title: 'Setup local-first IndexedDB storage',
        priority: 'medium',
        category: 'Project',
        order: 0,
        createdAt: now,
        updatedAt: now,
      },
    ];
  }

  return [
    {
      id: 'kb-1',
      column: 'backlog',
      title: 'Kumpulkan ikon pixel HUD favorit',
      description: 'Pilih tema komando 16-bit untuk desktop',
      priority: 'low',
      category: 'Pribadi',
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'kb-2',
      column: 'todo',
      title: 'Susun target proyek mingguan',
      description: 'Pecah target utama menjadi langkah taktis',
      priority: 'high',
      category: 'Proyek',
      deadline: todayStr,
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'kb-3',
      column: 'in_progress',
      title: 'Jalankan alur Tactical Pixel HUD',
      priority: 'high',
      category: 'Kerja',
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'kb-4',
      column: 'review',
      title: 'Cek tampilan pada Lively Wallpaper',
      priority: 'medium',
      category: 'Kerja',
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'kb-5',
      column: 'done',
      title: 'Aktifkan penyimpanan lokal IndexedDB',
      priority: 'medium',
      category: 'Proyek',
      order: 0,
      createdAt: now,
      updatedAt: now,
    },
  ];
}

export function createSampleWhiteboard(language: Language = 'id'): WhiteboardState {
  return {
    id: 'default',
    zoom: 1,
    nodes: [
      {
        id: 'wb-1',
        kind: 'mind',
        text: language === 'en' ? 'Main Mission' : 'Misi Utama',
        x: 240,
        y: 120,
        color: 'pink',
      },
      {
        id: 'wb-2',
        kind: 'note',
        text: language === 'en' ? 'Focus Sprint' : 'Sesi Fokus',
        x: 60,
        y: 230,
        color: 'yellow',
      },
      {
        id: 'wb-3',
        kind: 'text',
        text: language === 'en' ? 'Field Log' : 'Catatan Taktis',
        x: 410,
        y: 230,
        color: 'green',
      },
    ],
    edges: [
      { id: 'wbe-1', fromId: 'wb-1', toId: 'wb-2' },
      { id: 'wbe-2', fromId: 'wb-1', toId: 'wb-3' },
    ],
  };
}

export async function initializeDatabase(
  viewportWidth: number,
  viewportHeight: number
): Promise<{
  settings: ThemeSettings;
  notes: StickyNote[];
  todos: TodoItem[];
  events: CalendarEvent[];
  widgets: ReturnType<typeof computeDefaultWidgets>;
  stickers: BoardSticker[];
  kanbanCards: KanbanCard[];
  whiteboard: WhiteboardState;
}> {
  const existingSettings = await db.settings.get('default');
  const existingWidgets = await db.widgets.toArray();
  const defaultWidgets = computeDefaultWidgets(viewportWidth, viewportHeight);

  if (!existingSettings) {
    const initialSettings: ThemeSettings = { ...DEFAULT_THEME_SETTINGS };
    await db.settings.put(initialSettings);
    cacheThemeToLocalStorage(initialSettings);

    const sampleNotes = createSampleNotes(viewportWidth, viewportHeight, initialSettings.language);
    const sampleTodos = createSampleTodos(initialSettings.language);
    const sampleEvents = createSampleEvents(initialSettings.language);
    const sampleStickers = createSampleStickers(viewportWidth, viewportHeight);
    const sampleKanban = createSampleKanbanCards(initialSettings.language);
    const sampleWhiteboard = createSampleWhiteboard(initialSettings.language);

    await db.transaction(
      'rw',
      [db.notes, db.todos, db.events, db.widgets, db.stickers, db.kanbanCards, db.whiteboard],
      async () => {
        await db.notes.bulkPut(sampleNotes);
        await db.todos.bulkPut(sampleTodos);
        await db.events.bulkPut(sampleEvents);
        await db.widgets.bulkPut(defaultWidgets);
        await db.stickers.bulkPut(sampleStickers);
        await db.kanbanCards.bulkPut(sampleKanban);
        await db.whiteboard.put(sampleWhiteboard);
      }
    );

    return {
      settings: initialSettings,
      notes: sampleNotes,
      todos: sampleTodos,
      events: sampleEvents,
      widgets: defaultWidgets,
      stickers: sampleStickers,
      kanbanCards: sampleKanban,
      whiteboard: sampleWhiteboard,
    };
  }

  const mergedWidgets = [...existingWidgets];
  const missingWidgets = defaultWidgets.filter(
    (def) => !existingWidgets.some((ex) => ex.id === def.id)
  );
  if (missingWidgets.length > 0) {
    await db.widgets.bulkPut(missingWidgets);
    mergedWidgets.push(...missingWidgets);
  }

  const [notes, todos, events, existingStickers, existingKanban, existingWhiteboard] =
    await Promise.all([
      db.notes.toArray(),
      db.todos.toArray(),
      db.events.toArray(),
      db.stickers.toArray(),
      db.kanbanCards.toArray(),
      db.whiteboard.get('default'),
    ]);

  let stickers = existingStickers;
  if (stickers.length === 0) {
    stickers = createSampleStickers(viewportWidth, viewportHeight);
    await db.stickers.bulkPut(stickers);
  }

  let kanbanCards = existingKanban;
  if (kanbanCards.length === 0) {
    kanbanCards = createSampleKanbanCards(existingSettings.language ?? 'id');
    await db.kanbanCards.bulkPut(kanbanCards);
  }

  let whiteboard = existingWhiteboard;
  if (!whiteboard) {
    whiteboard = createSampleWhiteboard(existingSettings.language ?? 'id');
    await db.whiteboard.put(whiteboard);
  }

  const normalizedSettings: ThemeSettings = {
    ...DEFAULT_THEME_SETTINGS,
    ...existingSettings,
    uiStyle: existingSettings.uiStyle ?? 'sci-fi-cockpit',
    lowPowerMode: existingSettings.lowPowerMode ?? false,
    darkMode: true,
    integrations: {
      ...DEFAULT_THEME_SETTINGS.integrations,
      ...(existingSettings.integrations ?? {}),
    },
    pet: {
      ...DEFAULT_THEME_SETTINGS.pet,
      ...(existingSettings.pet ?? {}),
    },
  };
  cacheThemeToLocalStorage(normalizedSettings);

  return {
    settings: normalizedSettings,
    notes,
    todos,
    events,
    widgets: mergedWidgets,
    stickers,
    kanbanCards,
    whiteboard,
  };
}
