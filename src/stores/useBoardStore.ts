import { create } from 'zustand';
import type {
  CalendarEvent,
  StickyNote,
  TapeStyle,
  ThemeSettings,
  TodoItem,
  WidgetConfig,
} from '@/types';
import { cacheThemeToLocalStorage, db } from '@/services/storage/db';
import {
  createSampleEvents,
  createSampleNotes,
  createSampleTodos,
  DEFAULT_THEME_SETTINGS,
  initializeDatabase,
} from '@/services/storage/seed';
import { getTodayISO } from '@/utils/date';
import { createId } from '@/utils/id';
import {
  clampNoteToViewport,
  clampWidgetToViewport,
  computeDefaultWidgets,
  snapValue,
} from '@/utils/layout';

interface BoardState {
  hydrated: boolean;
  viewport: { width: number; height: number };
  widgets: WidgetConfig[];
  notes: StickyNote[];
  todos: TodoItem[];
  events: CalendarEvent[];
  selectedDate: string;
  settings: ThemeSettings;
  isSettingsOpen: boolean;

  hydrate: (vw: number, vh: number) => Promise<void>;
  setViewport: (vw: number, vh: number) => void;
  setSettingsOpen: (open: boolean) => void;
  setSelectedDate: (dateStr: string) => void;

  // Widgets
  moveWidget: (id: string, x: number, y: number) => void;
  resizeWidget: (id: string, width: number, height: number) => void;
  bringWidgetToFront: (id: string) => void;
  toggleWidgetVisibility: (id: string, visible?: boolean) => void;
  toggleWidgetMinimize: (id: string) => void;
  toggleWidgetMaximize: (id: string) => void;
  resetWidgetPosition: (id: string) => void;
  resetAllLayouts: () => void;
  updateWidgetConfig: (id: string, config: Record<string, unknown>) => void;

  // Sticky Notes
  addNote: (partial?: Partial<StickyNote>) => StickyNote;
  updateNote: (id: string, patch: Partial<StickyNote>) => void;
  deleteNote: (id: string) => void;
  moveNote: (id: string, x: number, y: number) => void;
  resizeNote: (id: string, width: number, height: number) => void;
  togglePinNote: (id: string) => void;
  bringNoteToFront: (id: string) => void;

  // Todos
  addTodo: (input: Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>) => TodoItem;
  updateTodo: (id: string, patch: Partial<TodoItem>) => void;
  toggleTodoStatus: (id: string) => void;
  deleteTodo: (id: string) => void;

  // Calendar Events
  addEvent: (input: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => CalendarEvent;
  updateEvent: (id: string, patch: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;

  // Settings
  updateSettings: (patch: Partial<ThemeSettings>) => void;
  restoreSampleData: () => Promise<void>;
}

const TAPE_STYLES: TapeStyle[] = ['washi-pink', 'washi-blue', 'washi-mint', 'pin'];

export const useBoardStore = create<BoardState>((set, get) => ({
  hydrated: false,
  viewport: {
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
  },
  widgets: [],
  notes: [],
  todos: [],
  events: [],
  selectedDate: getTodayISO(),
  settings: DEFAULT_THEME_SETTINGS,
  isSettingsOpen: false,

  hydrate: async (vw, vh) => {
    const data = await initializeDatabase(vw, vh);
    const clampedWidgets = data.widgets.map((w) => clampWidgetToViewport(w, vw, vh));
    const clampedNotes = data.notes.map((n) => clampNoteToViewport(n, vw, vh));
    set({
      hydrated: true,
      viewport: { width: vw, height: vh },
      settings: { ...DEFAULT_THEME_SETTINGS, ...data.settings },
      widgets: clampedWidgets,
      notes: clampedNotes,
      todos: data.todos,
      events: data.events,
    });
  },

  setViewport: (vw, vh) => {
    set((state) => ({
      viewport: { width: vw, height: vh },
      widgets: state.widgets.map((w) => clampWidgetToViewport(w, vw, vh)),
      notes: state.notes.map((n) => clampNoteToViewport(n, vw, vh)),
    }));
  },

  setSettingsOpen: (open) => set({ isSettingsOpen: open }),

  setSelectedDate: (dateStr) => set({ selectedDate: dateStr }),

  moveWidget: (id, x, y) => {
    const { viewport, settings } = get();
    const snappedX = snapValue(x, settings.snapToGrid);
    const snappedY = snapValue(y, settings.snapToGrid);

    set((state) => {
      const updated = state.widgets.map((w) => {
        if (w.id !== id) return w;
        const next = clampWidgetToViewport(
          { ...w, x: snappedX, y: snappedY },
          viewport.width,
          viewport.height
        );
        void db.widgets.put(next);
        return next;
      });
      return { widgets: updated };
    });
  },

  resizeWidget: (id, width, height) => {
    const { viewport, settings } = get();
    const snappedW = snapValue(width, settings.snapToGrid);
    const snappedH = snapValue(height, settings.snapToGrid);

    set((state) => {
      const updated = state.widgets.map((w) => {
        if (w.id !== id) return w;
        const next = clampWidgetToViewport(
          { ...w, width: snappedW, height: snappedH },
          viewport.width,
          viewport.height
        );
        void db.widgets.put(next);
        return next;
      });
      return { widgets: updated };
    });
  },

  bringWidgetToFront: (id) => {
    set((state) => {
      const maxZ = state.widgets.reduce((acc, w) => Math.max(acc, w.zIndex), 10);
      const target = state.widgets.find((w) => w.id === id);
      if (!target || target.zIndex === maxZ) return state;

      const updated = state.widgets.map((w) => {
        if (w.id !== id) return w;
        const next = { ...w, zIndex: maxZ + 1 };
        void db.widgets.put(next);
        return next;
      });
      return { widgets: updated };
    });
  },

  toggleWidgetVisibility: (id, visible) => {
    set((state) => {
      const updated = state.widgets.map((w) => {
        if (w.id !== id) return w;
        const next = {
          ...w,
          visible: visible !== undefined ? visible : !w.visible,
        };
        void db.widgets.put(next);
        return next;
      });
      return { widgets: updated };
    });
  },

  toggleWidgetMinimize: (id) => {
    set((state) => {
      const updated = state.widgets.map((w) => {
        if (w.id !== id) return w;
        const next = {
          ...w,
          minimized: !w.minimized,
          maximized: false,
        };
        void db.widgets.put(next);
        return next;
      });
      return { widgets: updated };
    });
  },

  toggleWidgetMaximize: (id) => {
    set((state) => {
      const maxZ = state.widgets.reduce((acc, w) => Math.max(acc, w.zIndex), 10);
      const updated = state.widgets.map((w) => {
        if (w.id !== id) return w;
        const next = {
          ...w,
          maximized: !w.maximized,
          minimized: false,
          zIndex: !w.maximized ? maxZ + 2 : w.zIndex,
        };
        void db.widgets.put(next);
        return next;
      });
      return { widgets: updated };
    });
  },

  resetWidgetPosition: (id) => {
    const { viewport } = get();
    const defaults = computeDefaultWidgets(viewport.width, viewport.height);
    const defaultWidget = defaults.find((w) => w.id === id);
    if (!defaultWidget) return;

    set((state) => {
      const updated = state.widgets.map((w) => {
        if (w.id !== id) return w;
        const next = {
          ...defaultWidget,
          visible: true,
          minimized: false,
          maximized: false,
          config: w.config,
        };
        void db.widgets.put(next);
        return next;
      });
      return { widgets: updated };
    });
  },

  resetAllLayouts: () => {
    const { viewport, widgets } = get();
    const defaults = computeDefaultWidgets(viewport.width, viewport.height);
    const merged = defaults.map((def) => {
      const existing = widgets.find((w) => w.id === def.id);
      return existing
        ? { ...def, visible: def.type !== 'notes-panel', config: existing.config }
        : def;
    });
    void db.widgets.bulkPut(merged);
    set({ widgets: merged });
  },

  updateWidgetConfig: (id, config) => {
    set((state) => {
      const updated = state.widgets.map((w) => {
        if (w.id !== id) return w;
        const next = { ...w, config: { ...w.config, ...config } };
        void db.widgets.put(next);
        return next;
      });
      return { widgets: updated };
    });
  },

  addNote: (partial) => {
    const { viewport, notes, settings } = get();
    const now = new Date().toISOString();
    const maxZ = notes.reduce((acc, n) => Math.max(acc, n.zIndex), 4);
    const offset = (notes.length % 6) * 22;

    const baseX = Math.round(viewport.width * 0.36) + offset;
    const baseY = Math.round(viewport.height * 0.24) + offset;
    const rawNote: StickyNote = {
      id: createId('note'),
      title: partial?.title ?? '',
      content: partial?.content ?? '',
      color: partial?.color ?? settings.defaultNoteColor,
      x: partial?.x ?? baseX,
      y: partial?.y ?? baseY,
      width: partial?.width ?? 248,
      height: partial?.height ?? 215,
      createdAt: now,
      updatedAt: now,
      pinned: partial?.pinned ?? false,
      rotation: partial?.rotation ?? Number((((notes.length % 5) - 2) * 0.7).toFixed(1)),
      tapeStyle: partial?.tapeStyle ?? TAPE_STYLES[notes.length % TAPE_STYLES.length],
      zIndex: maxZ + 1,
    };

    const note = clampNoteToViewport(rawNote, viewport.width, viewport.height);
    set((state) => ({ notes: [...state.notes, note] }));
    void db.notes.put(note);
    return note;
  },

  updateNote: (id, patch) => {
    const now = new Date().toISOString();
    set((state) => {
      const updated = state.notes.map((n) => {
        if (n.id !== id) return n;
        const next = { ...n, ...patch, updatedAt: now };
        void db.notes.put(next);
        return next;
      });
      return { notes: updated };
    });
  },

  deleteNote: (id) => {
    set((state) => ({
      notes: state.notes.filter((n) => n.id !== id),
    }));
    void db.notes.delete(id);
  },

  moveNote: (id, x, y) => {
    const { viewport, settings } = get();
    const snappedX = snapValue(x, settings.snapToGrid);
    const snappedY = snapValue(y, settings.snapToGrid);
    const now = new Date().toISOString();

    set((state) => {
      const updated = state.notes.map((n) => {
        if (n.id !== id) return n;
        const next = clampNoteToViewport(
          { ...n, x: snappedX, y: snappedY, updatedAt: now },
          viewport.width,
          viewport.height
        );
        void db.notes.put(next);
        return next;
      });
      return { notes: updated };
    });
  },

  resizeNote: (id, width, height) => {
    const { viewport, settings } = get();
    const snappedW = snapValue(width, settings.snapToGrid);
    const snappedH = snapValue(height, settings.snapToGrid);
    const now = new Date().toISOString();

    set((state) => {
      const updated = state.notes.map((n) => {
        if (n.id !== id) return n;
        const next = clampNoteToViewport(
          { ...n, width: snappedW, height: snappedH, updatedAt: now },
          viewport.width,
          viewport.height
        );
        void db.notes.put(next);
        return next;
      });
      return { notes: updated };
    });
  },

  togglePinNote: (id) => {
    const now = new Date().toISOString();
    set((state) => {
      const maxZ = state.notes.reduce((acc, n) => Math.max(acc, n.zIndex), 4);
      const updated = state.notes.map((n) => {
        if (n.id !== id) return n;
        const nextPinned = !n.pinned;
        const next: StickyNote = {
          ...n,
          pinned: nextPinned,
          zIndex: nextPinned ? maxZ + 1 : n.zIndex,
          updatedAt: now,
        };
        void db.notes.put(next);
        return next;
      });
      return { notes: updated };
    });
  },

  bringNoteToFront: (id) => {
    set((state) => {
      const maxZ = state.notes.reduce((acc, n) => Math.max(acc, n.zIndex), 4);
      const target = state.notes.find((n) => n.id === id);
      if (!target || target.zIndex === maxZ) return state;

      const updated = state.notes.map((n) => {
        if (n.id !== id) return n;
        const next = { ...n, zIndex: maxZ + 1 };
        void db.notes.put(next);
        return next;
      });
      return { notes: updated };
    });
  },

  addTodo: (input) => {
    const now = new Date().toISOString();
    const todo: TodoItem = {
      ...input,
      id: createId('todo'),
      createdAt: now,
      updatedAt: now,
    };
    set((state) => ({ todos: [todo, ...state.todos] }));
    void db.todos.put(todo);
    return todo;
  },

  updateTodo: (id, patch) => {
    const now = new Date().toISOString();
    set((state) => {
      const updated = state.todos.map((item) => {
        if (item.id !== id) return item;
        const next = { ...item, ...patch, updatedAt: now };
        void db.todos.put(next);
        return next;
      });
      return { todos: updated };
    });
  },

  toggleTodoStatus: (id) => {
    const now = new Date().toISOString();
    set((state) => {
      const updated = state.todos.map((item) => {
        if (item.id !== id) return item;
        const nextStatus =
          item.status === 'completed' ? 'pending' : 'completed';
        const next: TodoItem = {
          ...item,
          status: nextStatus,
          updatedAt: now,
        };
        void db.todos.put(next);
        return next;
      });
      return { todos: updated };
    });
  },

  deleteTodo: (id) => {
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    }));
    void db.todos.delete(id);
  },

  addEvent: (input) => {
    const now = new Date().toISOString();
    const event: CalendarEvent = {
      ...input,
      id: createId('evt'),
      createdAt: now,
      updatedAt: now,
    };
    set((state) => ({ events: [...state.events, event] }));
    void db.events.put(event);
    return event;
  },

  updateEvent: (id, patch) => {
    const now = new Date().toISOString();
    set((state) => {
      const updated = state.events.map((evt) => {
        if (evt.id !== id) return evt;
        const next = { ...evt, ...patch, updatedAt: now };
        void db.events.put(next);
        return next;
      });
      return { events: updated };
    });
  },

  deleteEvent: (id) => {
    set((state) => ({
      events: state.events.filter((e) => e.id !== id),
    }));
    void db.events.delete(id);
  },

  updateSettings: (patch) => {
    set((state) => {
      const next: ThemeSettings = { ...state.settings, ...patch, id: 'default' };
      void db.settings.put(next);
      cacheThemeToLocalStorage(next);
      return { settings: next };
    });
  },

  restoreSampleData: async () => {
    const { viewport, settings } = get();
    const sampleNotes = createSampleNotes(
      viewport.width,
      viewport.height,
      settings.language
    );
    const sampleTodos = createSampleTodos(settings.language);
    const sampleEvents = createSampleEvents(settings.language);
    const defaultWidgets = computeDefaultWidgets(viewport.width, viewport.height);

    await db.transaction('rw', [db.notes, db.todos, db.events, db.widgets], async () => {
      await db.notes.clear();
      await db.todos.clear();
      await db.events.clear();
      await db.widgets.clear();
      await db.notes.bulkPut(sampleNotes);
      await db.todos.bulkPut(sampleTodos);
      await db.events.bulkPut(sampleEvents);
      await db.widgets.bulkPut(defaultWidgets);
    });

    set({
      notes: sampleNotes,
      todos: sampleTodos,
      events: sampleEvents,
      widgets: defaultWidgets,
    });
  },
}));
