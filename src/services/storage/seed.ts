import { addDays } from 'date-fns';
import type {
  CalendarEvent,
  Language,
  StickyNote,
  ThemeSettings,
  TodoItem,
} from '@/types';
import { formatISODate } from '@/utils/date';
import { clamp, computeDefaultWidgets } from '@/utils/layout';
import { cacheThemeToLocalStorage, db } from './db';

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  id: 'default',
  boardTheme: 'cream-cork',
  darkMode: false,
  defaultNoteColor: 'pink',
  widgetOpacity: 96,
  showDecorations: true,
  decorationStyle: 'full',
  userName: 'Sahabat',
  clock24h: true,
  showSeconds: true,
  language: 'id',
  snapToGrid: false,
  shortcuts: [
    {
      id: 'sc-google',
      label: 'Google',
      url: 'https://www.google.com',
      icon: 'search',
      color: 'blue',
    },
    {
      id: 'sc-calendar',
      label: 'G-Calendar',
      url: 'https://calendar.google.com',
      icon: 'calendar',
      color: 'green',
    },
    {
      id: 'sc-github',
      label: 'GitHub',
      url: 'https://github.com',
      icon: 'github',
      color: 'cream',
    },
    {
      id: 'sc-youtube',
      label: 'Lofi Music',
      url: 'https://www.youtube.com/results?search_query=lofi+study+beats',
      icon: 'music',
      color: 'pink',
    },
  ],
};

export function createSampleNotes(
  viewportWidth: number,
  viewportHeight: number,
  language: Language = 'id'
): StickyNote[] {
  const vw = Math.max(1024, viewportWidth);
  const vh = Math.max(660, viewportHeight);
  const pad = 24;
  const leftW = clamp(Math.round(vw * 0.245), 310, 410);
  const rightW = clamp(Math.round(vw * 0.245), 310, 410);
  const centerX = pad + leftW + 24;
  const centerW = Math.max(320, vw - pad - rightW - 24 - centerX);
  const headerH = clamp(Math.round(vh * 0.135), 112, 146);
  const topY = 18 + headerH + 22;

  const noteW = clamp(Math.round(centerW * 0.45), 210, 270);
  const noteH = clamp(Math.round((vh - topY - 100) * 0.45), 185, 235);
  const col2X = centerX + Math.min(noteW + 22, Math.max(180, centerW - noteW - 12));
  const row2Y = topY + Math.min(noteH + 20, Math.max(180, vh - topY - 110 - noteH));

  const now = new Date().toISOString();

  if (language === 'en') {
    return [
      {
        id: 'note-welcome',
        title: 'Welcome to Your Board!',
        content:
          'Drag notes or widgets anywhere, resize from corners, and click text to edit. Everything saves automatically!',
        color: 'pink',
        x: centerX + 6,
        y: topY + 6,
        width: noteW,
        height: noteH,
        createdAt: now,
        updatedAt: now,
        pinned: true,
        rotation: -1.5,
        tapeStyle: 'washi-pink',
        zIndex: 6,
      },
      {
        id: 'note-ideas',
        title: 'Quick Ideas',
        content:
          '- Tidy up desktop workspace\n- Drink warm matcha / water\n- Review weekly goals',
        color: 'yellow',
        x: col2X,
        y: topY + 18,
        width: noteW,
        height: noteH,
        createdAt: now,
        updatedAt: now,
        pinned: false,
        rotation: 1.4,
        tapeStyle: 'pin',
        zIndex: 5,
      },
      {
        id: 'note-quote',
        title: 'Daily Mantra',
        content:
          'Small steps every day build big calm progress. Keep going at your own pace!',
        color: 'green',
        x: centerX + Math.round(centerW * 0.16),
        y: row2Y,
        width: Math.min(noteW + 30, centerW - 24),
        height: Math.max(175, noteH - 15),
        createdAt: now,
        updatedAt: now,
        pinned: false,
        rotation: -0.8,
        tapeStyle: 'washi-mint',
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
      x: centerX + 6,
      y: topY + 6,
      width: noteW,
      height: noteH,
      createdAt: now,
      updatedAt: now,
      pinned: true,
      rotation: -1.5,
      tapeStyle: 'washi-pink',
      zIndex: 6,
    },
    {
      id: 'note-ideas',
      title: 'Ide & Catatan Cepat',
      content:
        '- Rapikan meja kerja digital\n- Minum air putih / teh hangat\n- Cek jadwal fokus minggu ini',
      color: 'yellow',
      x: col2X,
      y: topY + 18,
      width: noteW,
      height: noteH,
      createdAt: now,
      updatedAt: now,
      pinned: false,
      rotation: 1.4,
      tapeStyle: 'pin',
      zIndex: 5,
    },
    {
      id: 'note-quote',
      title: 'Pengingat Manis',
      content:
        'Langkah kecil yang konsisten hari ini jauh lebih berarti daripada rencana besar yang tertunda.',
      color: 'green',
      x: centerX + Math.round(centerW * 0.16),
      y: row2Y,
      width: Math.min(noteW + 30, centerW - 24),
      height: Math.max(175, noteH - 15),
      createdAt: now,
      updatedAt: now,
      pinned: false,
      rotation: -0.8,
      tapeStyle: 'washi-mint',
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
        title: 'Customize board theme & greeting name',
        category: 'Personal',
        priority: 'high',
        status: 'in_progress',
        deadline: todayStr,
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
        createdAt: isoNow,
        updatedAt: isoNow,
      },
      {
        id: 'todo-3',
        title: 'Write top 3 goals on sticky notes',
        category: 'Project',
        priority: 'low',
        status: 'completed',
        deadline: todayStr,
        createdAt: isoNow,
        updatedAt: isoNow,
      },
      {
        id: 'todo-4',
        title: 'Plan tomorrow deep work session',
        category: 'Study',
        priority: 'medium',
        status: 'pending',
        deadline: tomorrowStr,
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
      createdAt: isoNow,
      updatedAt: isoNow,
    },
    {
      id: 'todo-3',
      title: 'Tulis 3 target utama di sticky note',
      category: 'Proyek',
      priority: 'low',
      status: 'completed',
      deadline: todayStr,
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
        description: 'Deep work without distractions',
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
        title: 'Tea & Stretch Break',
        description: 'Step away from screen for 15 mins',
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
        title: 'Weekly Review & Planning',
        description: 'Check completed tasks and next milestones',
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
        title: 'Creative Reading Hour',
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
      title: 'Istirahat Teh & Stretching',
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
      title: 'Waktu Baca Santai',
      date: twoDaysStr,
      startTime: '19:30',
      endTime: '20:30',
      color: 'yellow',
      createdAt: isoNow,
      updatedAt: isoNow,
    },
  ];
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
}> {
  const existingSettings = await db.settings.get('default');
  const existingWidgetsCount = await db.widgets.count();

  if (!existingSettings) {
    const initialSettings: ThemeSettings = { ...DEFAULT_THEME_SETTINGS };
    await db.settings.put(initialSettings);
    cacheThemeToLocalStorage(initialSettings);

    const sampleNotes = createSampleNotes(viewportWidth, viewportHeight, initialSettings.language);
    const sampleTodos = createSampleTodos(initialSettings.language);
    const sampleEvents = createSampleEvents(initialSettings.language);
    const defaultWidgets = computeDefaultWidgets(viewportWidth, viewportHeight);

    await db.transaction('rw', [db.notes, db.todos, db.events, db.widgets], async () => {
      await db.notes.bulkPut(sampleNotes);
      await db.todos.bulkPut(sampleTodos);
      await db.events.bulkPut(sampleEvents);
      await db.widgets.bulkPut(defaultWidgets);
    });

    return {
      settings: initialSettings,
      notes: sampleNotes,
      todos: sampleTodos,
      events: sampleEvents,
      widgets: defaultWidgets,
    };
  }

  let widgets = await db.widgets.toArray();
  if (existingWidgetsCount === 0 || widgets.length === 0) {
    widgets = computeDefaultWidgets(viewportWidth, viewportHeight);
    await db.widgets.bulkPut(widgets);
  }

  const [notes, todos, events] = await Promise.all([
    db.notes.toArray(),
    db.todos.toArray(),
    db.events.toArray(),
  ]);

  cacheThemeToLocalStorage(existingSettings);

  return {
    settings: existingSettings,
    notes,
    todos,
    events,
    widgets,
  };
}
