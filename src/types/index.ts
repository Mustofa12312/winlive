export type Language = 'id' | 'en';

export type WidgetType = 'clock' | 'calendar' | 'todo' | 'reminders' | 'notes-panel';

export type StickyNoteColor =
  | 'pink'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'cream'
  | 'lavender';

export type TapeStyle =
  | 'washi-pink'
  | 'washi-blue'
  | 'washi-mint'
  | 'pin'
  | 'none';

export interface StickyNote {
  id: string;
  title: string;
  content: string;
  color: StickyNoteColor;
  x: number;
  y: number;
  width: number;
  height: number;
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
  rotation: number;
  tapeStyle: TapeStyle;
  zIndex: number;
}

export type TodoPriority = 'low' | 'medium' | 'high';
export type TodoStatus = 'pending' | 'in_progress' | 'completed';

export interface TodoItem {
  id: string;
  title: string;
  category: string;
  priority: TodoPriority;
  status: TodoStatus;
  deadline?: string; // YYYY-MM-DD
  createdAt: string;
  updatedAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  date: string; // YYYY-MM-DD
  startTime?: string; // HH:mm
  endTime?: string; // HH:mm
  color: StickyNoteColor;
  reminderMinutes?: number;
  createdAt: string;
  updatedAt: string;
}

export interface WidgetConfig {
  id: string;
  name: string;
  type: WidgetType;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  visible: boolean;
  minimized: boolean;
  maximized: boolean;
  zIndex: number;
  config: Record<string, unknown>;
}

export type BoardThemeId =
  | 'cream-cork'
  | 'pastel-scrapbook'
  | 'notebook-grid'
  | 'matcha-desk'
  | 'cozy-night';

export type DecorationStyle = 'full' | 'minimal' | 'none';

export interface QuickShortcut {
  id: string;
  label: string;
  url: string;
  icon: string;
  color: StickyNoteColor;
}

export interface ThemeSettings {
  id: 'default';
  boardTheme: BoardThemeId;
  darkMode: boolean;
  defaultNoteColor: StickyNoteColor;
  widgetOpacity: number; // 65 - 100
  showDecorations: boolean;
  decorationStyle: DecorationStyle;
  userName: string;
  clock24h: boolean;
  showSeconds: boolean;
  language: Language;
  snapToGrid: boolean;
  shortcuts: QuickShortcut[];
}
