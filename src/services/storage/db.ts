import Dexie, { type EntityTable } from 'dexie';
import type {
  BoardSticker,
  CalendarEvent,
  KanbanCard,
  StickyNote,
  ThemeSettings,
  TodoItem,
  WhiteboardState,
  WidgetConfig,
} from '@/types';

export class CuteBoardDatabase extends Dexie {
  notes!: EntityTable<StickyNote, 'id'>;
  todos!: EntityTable<TodoItem, 'id'>;
  events!: EntityTable<CalendarEvent, 'id'>;
  widgets!: EntityTable<WidgetConfig, 'id'>;
  settings!: EntityTable<ThemeSettings, 'id'>;
  stickers!: EntityTable<BoardSticker, 'id'>;
  kanbanCards!: EntityTable<KanbanCard, 'id'>;
  whiteboard!: EntityTable<WhiteboardState, 'id'>;

  constructor() {
    super('CuteDigitalBoardDB');
    this.version(1).stores({
      notes: 'id, pinned, color, createdAt, updatedAt, zIndex',
      todos: 'id, status, priority, category, deadline, createdAt',
      events: 'id, date, startTime, createdAt',
      widgets: 'id, type, visible, zIndex',
      settings: 'id',
    });

    this.version(2).stores({
      notes: 'id, pinned, color, createdAt, updatedAt, zIndex',
      todos: 'id, status, priority, category, deadline, order, createdAt',
      events: 'id, date, startTime, createdAt',
      widgets: 'id, type, visible, zIndex',
      settings: 'id',
      stickers: 'id, stickerId, zIndex',
      kanbanCards: 'id, column, priority, order, createdAt',
      whiteboard: 'id',
    });
  }
}

export const db = new CuteBoardDatabase();

export const THEME_PREF_LOCAL_KEY = 'cute_board_theme_cache_v1';

export function cacheThemeToLocalStorage(settings: ThemeSettings): void {
  try {
    const { customWallpaperDataUrl: _omitWallpaper, ...lightweight } = settings;
    localStorage.setItem(THEME_PREF_LOCAL_KEY, JSON.stringify(lightweight));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function readCachedThemeFromLocalStorage(): Partial<ThemeSettings> | null {
  try {
    const raw = localStorage.getItem(THEME_PREF_LOCAL_KEY);
    return raw ? (JSON.parse(raw) as Partial<ThemeSettings>) : null;
  } catch {
    return null;
  }
}
