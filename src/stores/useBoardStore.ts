import { create } from 'zustand';
import type {
  AmbientTrackId,
  BoardSticker,
  CalendarEvent,
  CompanionMetricsSnapshot,
  GitHubTelemetrySnapshot,
  GoogleWorkspaceSnapshot,
  KanbanCard,
  KanbanColumnId,
  PetSettings,
  StickerKind,
  StickyNote,
  TapeStyle,
  ThemeSettings,
  TodoItem,
  WeatherSnapshot,
  WhiteboardEdge,
  WhiteboardNode,
  WhiteboardState,
  WidgetConfig,
} from '@/types';
import { cacheThemeToLocalStorage, db } from '@/services/storage/db';
import {
  createSampleEvents,
  createSampleKanbanCards,
  createSampleNotes,
  createSampleStickers,
  createSampleTodos,
  createSampleWhiteboard,
  DEFAULT_THEME_SETTINGS,
  initializeDatabase,
} from '@/services/storage/seed';
import { getTodayISO } from '@/utils/date';
import { createId } from '@/utils/id';
import {
  clampNoteToViewport,
  clampStickerToViewport,
  clampWidgetToViewport,
  computeDefaultWidgets,
  snapValue,
} from '@/utils/layout';

export interface ActiveReminderAlert {
  eventId: string;
  title: string;
  startTime: string;
  minutesLeft: number;
}

export interface BoardBackupPayload {
  version: 2;
  exportedAt: string;
  notes: StickyNote[];
  todos: TodoItem[];
  events: CalendarEvent[];
  widgets: WidgetConfig[];
  stickers: BoardSticker[];
  kanbanCards: KanbanCard[];
  whiteboard: WhiteboardState;
  settings: ThemeSettings;
}

interface BoardState {
  hydrated: boolean;
  viewport: { width: number; height: number };
  widgets: WidgetConfig[];
  notes: StickyNote[];
  todos: TodoItem[];
  events: CalendarEvent[];
  stickers: BoardSticker[];
  kanbanCards: KanbanCard[];
  whiteboard: WhiteboardState;
  weather: WeatherSnapshot | null;
  githubTelemetry: GitHubTelemetrySnapshot | null;
  companionConnected: boolean;
  companionMetrics: CompanionMetricsSnapshot | null;
  googleWorkspace: GoogleWorkspaceSnapshot | null;
  ambientTrack: AmbientTrackId;
  ambientVolume: number;
  activeReminderAlerts: ActiveReminderAlert[];
  dismissedAlertIds: string[];
  petFeedbackToken: { id: string; text: string } | null;
  selectedDate: string;
  settings: ThemeSettings;
  isSettingsOpen: boolean;
  isCommandPaletteOpen: boolean;

  hydrate: (vw: number, vh: number) => Promise<void>;
  setViewport: (vw: number, vh: number) => void;
  setSettingsOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setSelectedDate: (dateStr: string) => void;
  setWeather: (weather: WeatherSnapshot | null) => void;
  setGitHubTelemetry: (snap: GitHubTelemetrySnapshot | null) => void;
  setCompanionConnected: (connected: boolean) => void;
  setCompanionMetrics: (metrics: CompanionMetricsSnapshot | null) => void;
  setGoogleWorkspace: (snap: GoogleWorkspaceSnapshot | null) => void;
  setAmbientTrack: (track: AmbientTrackId) => void;
  setAmbientVolume: (vol: number) => void;
  disconnectGoogle: () => void;
  pushReminderAlert: (alert: ActiveReminderAlert) => void;
  dismissReminderAlert: (eventId: string) => void;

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
  duplicateNote: (id: string) => StickyNote | null;
  updateNote: (id: string, patch: Partial<StickyNote>) => void;
  deleteNote: (id: string) => void;
  moveNote: (id: string, x: number, y: number) => void;
  resizeNote: (id: string, width: number, height: number) => void;
  togglePinNote: (id: string) => void;
  bringNoteToFront: (id: string) => void;

  // Stickers
  addSticker: (stickerId: StickerKind) => BoardSticker;
  moveSticker: (id: string, x: number, y: number) => void;
  deleteSticker: (id: string) => void;

  // Todos
  addTodo: (input: Omit<TodoItem, 'id' | 'createdAt' | 'updatedAt'>) => TodoItem;
  updateTodo: (id: string, patch: Partial<TodoItem>) => void;
  toggleTodoStatus: (id: string) => void;
  reorderTodos: (activeId: string, overId: string) => void;
  deleteTodo: (id: string) => void;

  // Calendar Events
  addEvent: (input: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>) => CalendarEvent;
  importCalendarEvents: (
    inputs: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>[]
  ) => number;
  updateEvent: (id: string, patch: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;

  // Kanban
  addKanbanCard: (
    input: Omit<KanbanCard, 'id' | 'order' | 'createdAt' | 'updatedAt'>
  ) => KanbanCard;
  updateKanbanCard: (id: string, patch: Partial<KanbanCard>) => void;
  moveKanbanCard: (id: string, targetColumn: KanbanColumnId) => void;
  deleteKanbanCard: (id: string) => void;

  // Whiteboard
  addWhiteboardNode: (kind: WhiteboardNode['kind'], text: string) => void;
  updateWhiteboardNode: (id: string, patch: Partial<WhiteboardNode>) => void;
  moveWhiteboardNode: (id: string, x: number, y: number) => void;
  deleteWhiteboardNode: (id: string) => void;
  addWhiteboardEdge: (fromId: string, toId: string) => void;
  clearWhiteboardEdges: () => void;
  setWhiteboardZoom: (zoom: number) => void;

  // Settings & Backup
  updateSettings: (patch: Partial<ThemeSettings>) => void;
  updatePet: (patch: Partial<PetSettings>) => void;
  grantPetXp: (amount: number, reasonText?: string) => void;
  clearPetFeedback: () => void;
  restoreSampleData: () => Promise<void>;
  exportBackup: () => BoardBackupPayload;
  importBackup: (payload: BoardBackupPayload) => Promise<void>;
}

const TAPE_STYLES: TapeStyle[] = [
  'dither-orange',
  'dither-blue',
  'dither-olive',
  'dither-steel',
  'pin',
];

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
  stickers: [],
  kanbanCards: [],
  whiteboard: createSampleWhiteboard('id'),
  weather: null,
  githubTelemetry: null,
  companionConnected: false,
  companionMetrics: null,
  googleWorkspace: null,
  ambientTrack: 'off',
  ambientVolume: 0.25,
  activeReminderAlerts: [],
  dismissedAlertIds: [],
  petFeedbackToken: null,
  selectedDate: getTodayISO(),
  settings: DEFAULT_THEME_SETTINGS,
  isSettingsOpen: false,
  isCommandPaletteOpen: false,

  hydrate: async (vw, vh) => {
    const data = await initializeDatabase(vw, vh);
    const clampedWidgets = data.widgets.map((w) => clampWidgetToViewport(w, vw, vh));
    const clampedNotes = data.notes.map((n) => clampNoteToViewport(n, vw, vh));
    const clampedStickers = data.stickers.map((s) => clampStickerToViewport(s, vw, vh));

    set({
      hydrated: true,
      viewport: { width: vw, height: vh },
      settings: { ...DEFAULT_THEME_SETTINGS, ...data.settings },
      widgets: clampedWidgets,
      notes: clampedNotes,
      todos: data.todos,
      events: data.events,
      stickers: clampedStickers,
      kanbanCards: data.kanbanCards,
      whiteboard: data.whiteboard,
    });
  },

  setViewport: (vw, vh) => {
    set((state) => ({
      viewport: { width: vw, height: vh },
      widgets: state.widgets.map((w) => clampWidgetToViewport(w, vw, vh)),
      notes: state.notes.map((n) => clampNoteToViewport(n, vw, vh)),
      stickers: state.stickers.map((s) => clampStickerToViewport(s, vw, vh)),
    }));
  },

  setSettingsOpen: (open) => set({ isSettingsOpen: open }),

  setCommandPaletteOpen: (open) => set({ isCommandPaletteOpen: open }),

  setSelectedDate: (dateStr) => set({ selectedDate: dateStr }),

  setWeather: (weather) => set({ weather }),

  setGitHubTelemetry: (githubTelemetry) => set({ githubTelemetry }),

  setCompanionConnected: (companionConnected) => set({ companionConnected }),

  setCompanionMetrics: (companionMetrics) => set({ companionMetrics }),

  setGoogleWorkspace: (googleWorkspace) => set({ googleWorkspace }),

  setAmbientTrack: (ambientTrack) => set({ ambientTrack }),

  setAmbientVolume: (ambientVolume) => set({ ambientVolume }),

  disconnectGoogle: () => {
    set((state) => {
      const next: ThemeSettings = {
        ...state.settings,
        integrations: {
          ...state.settings.integrations,
          googleConnected: false,
          googleAccountEmail: undefined,
        },
        id: 'default',
      };
      void db.settings.put(next);
      cacheThemeToLocalStorage(next);
      return { settings: next, googleWorkspace: null };
    });
  },

  pushReminderAlert: (alert) => {
    set((state) => {
      if (
        state.dismissedAlertIds.includes(alert.eventId) ||
        state.activeReminderAlerts.some((a) => a.eventId === alert.eventId)
      ) {
        return state;
      }
      return {
        activeReminderAlerts: [...state.activeReminderAlerts, alert],
      };
    });
  },

  dismissReminderAlert: (eventId) => {
    set((state) => ({
      activeReminderAlerts: state.activeReminderAlerts.filter((a) => a.eventId !== eventId),
      dismissedAlertIds: [...state.dismissedAlertIds, eventId],
    }));
  },

  moveWidget: (id, x, y) => {
    const { viewport, settings } = get();
    if (settings.boardLocked) return;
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
    if (settings.boardLocked) return;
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
    const { viewport, widgets, settings } = get();
    const defaults = computeDefaultWidgets(viewport.width, viewport.height);
    const merged = defaults.map((def) => {
      const existing = widgets.find((w) => w.id === def.id);
      return existing
        ? { ...def, visible: existing.visible, config: existing.config }
        : def;
    });
    const resetPet: PetSettings = {
      ...settings.pet,
      x: 640,
      y: 0,
    };
    const nextSettings: ThemeSettings = {
      ...settings,
      pet: resetPet,
      id: 'default',
    };
    void db.widgets.bulkPut(merged);
    void db.settings.put(nextSettings);
    cacheThemeToLocalStorage(nextSettings);
    set({ widgets: merged, settings: nextSettings });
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

    // Smart cascade placement avoiding exact overlap with existing notes
    const baseCol = notes.length % 3;
    const baseRow = Math.floor(notes.length / 3) % 3;
    const centerStart = viewport.width >= 1024 ? Math.round(viewport.width * 0.3) : 24;
    let candidateX = partial?.x ?? centerStart + baseCol * 56 + (notes.length % 4) * 14;
    let candidateY = partial?.y ?? Math.round(viewport.height * 0.2) + baseRow * 48;

    while (
      partial?.x === undefined &&
      notes.some((n) => Math.abs(n.x - candidateX) < 20 && Math.abs(n.y - candidateY) < 20)
    ) {
      candidateX += 26;
      candidateY += 22;
    }

    const rawNote: StickyNote = {
      id: createId('note'),
      title: partial?.title ?? '',
      content: partial?.content ?? '',
      color: partial?.color ?? settings.defaultNoteColor,
      x: candidateX,
      y: candidateY,
      width: partial?.width ?? 248,
      height: partial?.height ?? 215,
      createdAt: now,
      updatedAt: now,
      pinned: partial?.pinned ?? false,
      rotation: 0,
      tapeStyle: partial?.tapeStyle ?? TAPE_STYLES[notes.length % TAPE_STYLES.length],
      zIndex: maxZ + 1,
    };

    const note = clampNoteToViewport(rawNote, viewport.width, viewport.height);
    set((state) => ({ notes: [...state.notes, note] }));
    void db.notes.put(note);
    return note;
  },

  duplicateNote: (id) => {
    const target = get().notes.find((n) => n.id === id);
    if (!target) return null;
    return get().addNote({
      title: target.title ? `${target.title} (2)` : '',
      content: target.content,
      color: target.color,
      x: target.x + 28,
      y: target.y + 28,
      width: target.width,
      height: target.height,
      tapeStyle: target.tapeStyle,
    });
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
    if (settings.boardLocked) return;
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
    if (settings.boardLocked) return;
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

  addSticker: (stickerId) => {
    const { viewport, stickers } = get();
    const offset = (stickers.length % 6) * 26;
    const raw: BoardSticker = {
      id: createId('stk'),
      stickerId,
      x: Math.round(viewport.width * 0.45) + offset,
      y: Math.round(viewport.height * 0.28) + offset,
      scale: 1,
      rotation: ((stickers.length % 5) - 2) * 5,
      zIndex: 8,
    };
    const sticker = clampStickerToViewport(raw, viewport.width, viewport.height);
    set((state) => ({ stickers: [...state.stickers, sticker] }));
    void db.stickers.put(sticker);
    return sticker;
  },

  moveSticker: (id, x, y) => {
    const { viewport, settings } = get();
    if (settings.boardLocked) return;
    set((state) => {
      const updated = state.stickers.map((stk) => {
        if (stk.id !== id) return stk;
        const next = clampStickerToViewport(
          { ...stk, x: Math.round(x), y: Math.round(y) },
          viewport.width,
          viewport.height
        );
        void db.stickers.put(next);
        return next;
      });
      return { stickers: updated };
    });
  },

  deleteSticker: (id) => {
    set((state) => ({
      stickers: state.stickers.filter((s) => s.id !== id),
    }));
    void db.stickers.delete(id);
  },

  addTodo: (input) => {
    const now = new Date().toISOString();
    const minOrder = get().todos.reduce((min, t) => Math.min(min, t.order ?? 0), 0);
    const todo: TodoItem = {
      ...input,
      id: createId('todo'),
      order: minOrder - 1,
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
    let rewarded = false;
    set((state) => {
      const updated = state.todos.map((item) => {
        if (item.id !== id) return item;
        const nextStatus = item.status === 'completed' ? 'pending' : 'completed';
        if (nextStatus === 'completed') rewarded = true;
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
    if (rewarded) {
      get().grantPetXp(15);
    }
  },

  reorderTodos: (activeId, overId) => {
    if (activeId === overId) return;
    set((state) => {
      const sorted = [...state.todos].sort(
        (a, b) => (a.order ?? 0) - (b.order ?? 0)
      );
      const oldIndex = sorted.findIndex((t) => t.id === activeId);
      const newIndex = sorted.findIndex((t) => t.id === overId);
      if (oldIndex === -1 || newIndex === -1) return state;

      const [moved] = sorted.splice(oldIndex, 1);
      sorted.splice(newIndex, 0, moved);

      const reindexed = sorted.map((t, index) => ({ ...t, order: index }));
      void db.todos.bulkPut(reindexed);
      return { todos: reindexed };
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

  importCalendarEvents: (inputs) => {
    const now = new Date().toISOString();
    const existing = get().events;
    const seen = new Set(
      existing.map((e) => `${e.date}::${e.startTime ?? ''}::${e.title.toLowerCase()}`)
    );
    const created: CalendarEvent[] = [];
    for (const input of inputs) {
      const key = `${input.date}::${input.startTime ?? ''}::${input.title.toLowerCase()}`;
      if (seen.has(key)) continue;
      seen.add(key);
      created.push({
        ...input,
        id: createId('evt'),
        createdAt: now,
        updatedAt: now,
      });
    }
    if (created.length > 0) {
      set((state) => ({ events: [...state.events, ...created] }));
      void db.events.bulkPut(created);
    }
    return created.length;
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

  addKanbanCard: (input) => {
    const now = new Date().toISOString();
    const colCards = get().kanbanCards.filter((c) => c.column === input.column);
    const card: KanbanCard = {
      ...input,
      id: createId('kb'),
      order: colCards.length,
      createdAt: now,
      updatedAt: now,
    };
    set((state) => ({ kanbanCards: [...state.kanbanCards, card] }));
    void db.kanbanCards.put(card);
    return card;
  },

  updateKanbanCard: (id, patch) => {
    const now = new Date().toISOString();
    set((state) => {
      const updated = state.kanbanCards.map((c) => {
        if (c.id !== id) return c;
        const next = { ...c, ...patch, updatedAt: now };
        void db.kanbanCards.put(next);
        return next;
      });
      return { kanbanCards: updated };
    });
  },

  moveKanbanCard: (id, targetColumn) => {
    const now = new Date().toISOString();
    let rewarded = false;
    set((state) => {
      const targetCount = state.kanbanCards.filter((c) => c.column === targetColumn).length;
      const updated = state.kanbanCards.map((c) => {
        if (c.id !== id) return c;
        if (c.column !== 'done' && targetColumn === 'done') rewarded = true;
        const next: KanbanCard = {
          ...c,
          column: targetColumn,
          order: targetCount,
          updatedAt: now,
        };
        void db.kanbanCards.put(next);
        return next;
      });
      return { kanbanCards: updated };
    });
    if (rewarded) {
      get().grantPetXp(15);
    }
  },

  deleteKanbanCard: (id) => {
    set((state) => ({
      kanbanCards: state.kanbanCards.filter((c) => c.id !== id),
    }));
    void db.kanbanCards.delete(id);
  },

  addWhiteboardNode: (kind, text) => {
    set((state) => {
      const count = state.whiteboard.nodes.length;
      const newNode: WhiteboardNode = {
        id: createId('wb'),
        kind,
        text,
        x: 60 + (count % 4) * 140,
        y: 60 + Math.floor(count / 4) * 90,
        color: kind === 'mind' ? 'pink' : kind === 'note' ? 'yellow' : 'blue',
      };
      const next: WhiteboardState = {
        ...state.whiteboard,
        nodes: [...state.whiteboard.nodes, newNode],
      };
      void db.whiteboard.put(next);
      return { whiteboard: next };
    });
  },

  updateWhiteboardNode: (id, patch) => {
    set((state) => {
      const next: WhiteboardState = {
        ...state.whiteboard,
        nodes: state.whiteboard.nodes.map((n) => (n.id === id ? { ...n, ...patch } : n)),
      };
      void db.whiteboard.put(next);
      return { whiteboard: next };
    });
  },

  moveWhiteboardNode: (id, x, y) => {
    set((state) => {
      const next: WhiteboardState = {
        ...state.whiteboard,
        nodes: state.whiteboard.nodes.map((n) =>
          n.id === id ? { ...n, x: Math.max(8, x), y: Math.max(8, y) } : n
        ),
      };
      void db.whiteboard.put(next);
      return { whiteboard: next };
    });
  },

  deleteWhiteboardNode: (id) => {
    set((state) => {
      const next: WhiteboardState = {
        ...state.whiteboard,
        nodes: state.whiteboard.nodes.filter((n) => n.id !== id),
        edges: state.whiteboard.edges.filter((e) => e.fromId !== id && e.toId !== id),
      };
      void db.whiteboard.put(next);
      return { whiteboard: next };
    });
  },

  addWhiteboardEdge: (fromId, toId) => {
    if (fromId === toId) return;
    set((state) => {
      const exists = state.whiteboard.edges.some(
        (e) =>
          (e.fromId === fromId && e.toId === toId) ||
          (e.fromId === toId && e.toId === fromId)
      );
      if (exists) return state;
      const edge: WhiteboardEdge = { id: createId('wbe'), fromId, toId };
      const next: WhiteboardState = {
        ...state.whiteboard,
        edges: [...state.whiteboard.edges, edge],
      };
      void db.whiteboard.put(next);
      return { whiteboard: next };
    });
  },

  clearWhiteboardEdges: () => {
    set((state) => {
      const next: WhiteboardState = { ...state.whiteboard, edges: [] };
      void db.whiteboard.put(next);
      return { whiteboard: next };
    });
  },

  setWhiteboardZoom: (zoom) => {
    set((state) => {
      const clamped = Math.max(0.6, Math.min(1.6, Number(zoom.toFixed(2))));
      const next: WhiteboardState = { ...state.whiteboard, zoom: clamped };
      void db.whiteboard.put(next);
      return { whiteboard: next };
    });
  },

  updateSettings: (patch) => {
    set((state) => {
      const next: ThemeSettings = {
        ...state.settings,
        ...patch,
        integrations: patch.integrations
          ? { ...state.settings.integrations, ...patch.integrations }
          : state.settings.integrations,
        pet: patch.pet
          ? { ...state.settings.pet, ...patch.pet }
          : state.settings.pet,
        id: 'default',
      };
      void db.settings.put(next);
      cacheThemeToLocalStorage(next);
      return { settings: next };
    });
  },

  updatePet: (patch) => {
    set((state) => {
      const nextPet: PetSettings = {
        ...DEFAULT_THEME_SETTINGS.pet,
        ...(state.settings.pet ?? {}),
        ...patch,
      };
      const next: ThemeSettings = {
        ...state.settings,
        pet: nextPet,
        id: 'default',
      };
      void db.settings.put(next);
      cacheThemeToLocalStorage(next);
      return { settings: next };
    });
  },

  grantPetXp: (amount, reasonText) => {
    const state = get();
    const pet = state.settings.pet ?? DEFAULT_THEME_SETTINGS.pet;
    if (!pet.enabled) return;

    let xp = pet.xp + amount;
    let level = pet.level;
    while (xp >= 100) {
      xp -= 100;
      level += 1;
    }

    const label =
      reasonText ??
      (state.settings.language === 'en' ? `+${amount} Mission XP!` : `+${amount} XP Misi!`);

    state.updatePet({ xp, level });
    set({
      petFeedbackToken: {
        id: createId('xp'),
        text: level > pet.level ? `LEVEL UP -> LVL ${level}!` : label,
      },
    });
  },

  clearPetFeedback: () => set({ petFeedbackToken: null }),

  restoreSampleData: async () => {
    const { viewport, settings } = get();
    const sampleNotes = createSampleNotes(
      viewport.width,
      viewport.height,
      settings.language
    );
    const sampleTodos = createSampleTodos(settings.language);
    const sampleEvents = createSampleEvents(settings.language);
    const sampleStickers = createSampleStickers(viewport.width, viewport.height);
    const sampleKanban = createSampleKanbanCards(settings.language);
    const sampleWhiteboard = createSampleWhiteboard(settings.language);
    const defaultWidgets = computeDefaultWidgets(viewport.width, viewport.height);

    await db.transaction(
      'rw',
      [db.notes, db.todos, db.events, db.widgets, db.stickers, db.kanbanCards, db.whiteboard],
      async () => {
        await db.notes.clear();
        await db.todos.clear();
        await db.events.clear();
        await db.widgets.clear();
        await db.stickers.clear();
        await db.kanbanCards.clear();
        await db.notes.bulkPut(sampleNotes);
        await db.todos.bulkPut(sampleTodos);
        await db.events.bulkPut(sampleEvents);
        await db.widgets.bulkPut(defaultWidgets);
        await db.stickers.bulkPut(sampleStickers);
        await db.kanbanCards.bulkPut(sampleKanban);
        await db.whiteboard.put(sampleWhiteboard);
      }
    );

    set({
      notes: sampleNotes,
      todos: sampleTodos,
      events: sampleEvents,
      widgets: defaultWidgets,
      stickers: sampleStickers,
      kanbanCards: sampleKanban,
      whiteboard: sampleWhiteboard,
    });
  },

  exportBackup: () => {
    const state = get();
    return {
      version: 2,
      exportedAt: new Date().toISOString(),
      notes: state.notes,
      todos: state.todos,
      events: state.events,
      widgets: state.widgets,
      stickers: state.stickers,
      kanbanCards: state.kanbanCards,
      whiteboard: state.whiteboard,
      settings: state.settings,
    };
  },

  importBackup: async (payload) => {
    if (!payload || typeof payload !== 'object' || !Array.isArray(payload.notes)) {
      throw new Error('Invalid backup format');
    }
    const { viewport } = get();
    const nextSettings: ThemeSettings = {
      ...DEFAULT_THEME_SETTINGS,
      ...(payload.settings ?? {}),
      uiStyle: payload.settings?.uiStyle ?? DEFAULT_THEME_SETTINGS.uiStyle,
      lowPowerMode: payload.settings?.lowPowerMode ?? false,
      customWallpaperDataUrl:
        typeof payload.settings?.customWallpaperDataUrl === 'string' &&
        payload.settings.customWallpaperDataUrl.startsWith('data:image/')
          ? payload.settings.customWallpaperDataUrl
          : undefined,
      integrations: {
        ...DEFAULT_THEME_SETTINGS.integrations,
        ...(payload.settings?.integrations ?? {}),
      },
      pet: {
        ...DEFAULT_THEME_SETTINGS.pet,
        ...(payload.settings?.pet ?? {}),
      },
      id: 'default',
    };
    const notes = (payload.notes ?? []).map((n) =>
      clampNoteToViewport(n, viewport.width, viewport.height)
    );
    const todos = payload.todos ?? [];
    const events = payload.events ?? [];
    const stickers = (payload.stickers ?? []).map((s) =>
      clampStickerToViewport(s, viewport.width, viewport.height)
    );
    const kanbanCards = payload.kanbanCards ?? [];
    const whiteboard = payload.whiteboard ?? createSampleWhiteboard(nextSettings.language);
    const widgets = (
      payload.widgets?.length
        ? payload.widgets
        : computeDefaultWidgets(viewport.width, viewport.height)
    ).map((w) => clampWidgetToViewport(w, viewport.width, viewport.height));

    await db.transaction(
      'rw',
      [
        db.notes,
        db.todos,
        db.events,
        db.widgets,
        db.stickers,
        db.kanbanCards,
        db.whiteboard,
        db.settings,
      ],
      async () => {
        await db.notes.clear();
        await db.todos.clear();
        await db.events.clear();
        await db.widgets.clear();
        await db.stickers.clear();
        await db.kanbanCards.clear();
        await db.notes.bulkPut(notes);
        await db.todos.bulkPut(todos);
        await db.events.bulkPut(events);
        await db.widgets.bulkPut(widgets);
        await db.stickers.bulkPut(stickers);
        await db.kanbanCards.bulkPut(kanbanCards);
        await db.whiteboard.put(whiteboard);
        await db.settings.put(nextSettings);
      }
    );

    cacheThemeToLocalStorage(nextSettings);
    set({
      notes,
      todos,
      events,
      widgets,
      stickers,
      kanbanCards,
      whiteboard,
      settings: nextSettings,
    });
  },
}));
