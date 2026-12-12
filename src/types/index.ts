export type Language = 'id' | 'en';

export type WidgetType =
  | 'clock'
  | 'calendar'
  | 'todo'
  | 'reminders'
  | 'notes-panel'
  | 'kanban'
  | 'whiteboard'
  | 'launcher'
  | 'system-monitor';

export type StickyNoteColor =
  | 'pink'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'cream'
  | 'lavender';

export type TapeStyle =
  | 'dither-orange'
  | 'dither-blue'
  | 'dither-olive'
  | 'dither-steel'
  | 'pin'
  | 'none'
  | 'washi-pink'
  | 'washi-blue'
  | 'washi-mint'
  | 'washi-yellow';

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
  order?: number;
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
  | 'tactical-charcoal'
  | 'olive-bunker'
  | 'steel-command'
  | 'amber-crt'
  | 'stealth-obsidian'
  | 'cream-cork'
  | 'pastel-scrapbook'
  | 'notebook-grid'
  | 'matcha-desk'
  | 'cozy-night';

export type UiStyleId = 'sci-fi-cockpit' | 'tactical-pixel';

export type DecorationStyle = 'full' | 'minimal' | 'none';

export type FontPresetId = 'tactical-cyber' | 'modern-pixel' | 'sleek-terminal';

export type PetType = 'dog' | 'drone' | 'cat' | 'mech';

export type PetMode = 'roam' | 'stay' | 'sleep';

export interface PetSettings {
  enabled: boolean;
  type: PetType;
  name: string;
  x: number;
  y: number;
  xp: number;
  level: number;
  mode: PetMode;
}

export interface QuickShortcut {
  id: string;
  label: string;
  url: string;
  icon: string;
  color: StickyNoteColor;
  kind?: 'web' | 'protocol';
}

export type StickerKind =
  | 'tank'
  | 'coffee'
  | 'radar'
  | 'shield'
  | 'sword'
  | 'medal'
  | 'cloud'
  | 'matcha'
  | 'flower'
  | 'star'
  | 'cat'
  | 'heart';

export interface BoardSticker {
  id: string;
  stickerId: StickerKind;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  zIndex: number;
}

export type KanbanColumnId =
  | 'backlog'
  | 'todo'
  | 'in_progress'
  | 'review'
  | 'done';

export interface KanbanCard {
  id: string;
  column: KanbanColumnId;
  title: string;
  description?: string;
  priority: TodoPriority;
  category: string;
  deadline?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface WhiteboardNode {
  id: string;
  kind: 'note' | 'text' | 'mind';
  text: string;
  x: number;
  y: number;
  color: StickyNoteColor;
}

export interface WhiteboardEdge {
  id: string;
  fromId: string;
  toId: string;
}

export interface WhiteboardState {
  id: 'default';
  nodes: WhiteboardNode[];
  edges: WhiteboardEdge[];
  zoom: number;
}

export interface WeatherSnapshot {
  city: string;
  temperatureC: number;
  conditionCode: number;
  updatedAt: string;
}

export interface GitHubRepoItem {
  name: string;
  url: string;
  language?: string;
  stars: number;
}

export interface GitHubTelemetrySnapshot {
  username: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  latestEventSummary: string;
  repos: GitHubRepoItem[];
  fetchedAt: string;
}

export interface CompanionMetricsSnapshot {
  cpuUsagePct?: number;
  ramUsedGb?: number;
  ramTotalGb?: number;
  hostname?: string;
  uptimeMinutes?: number;
}

export interface GoogleWorkspaceSnapshot {
  email?: string;
  unreadEmails: number;
  recentDriveFiles: { id: string; name: string; webViewLink: string }[];
  syncedCalendarCount: number;
  syncedAt: string;
}

export type AmbientTrackId = 'off' | 'rain' | 'cockpit-hum' | 'brown-noise';

export interface IntegrationConfig {
  googleClientId: string;
  googleConnected: boolean;
  googleAccountEmail?: string;
  githubUsername: string;
  companionUrl: string;
}

export interface ThemeSettings {
  id: 'default';
  uiStyle: UiStyleId;
  boardTheme: BoardThemeId;
  fontPreset: FontPresetId;
  darkMode: boolean;
  defaultNoteColor: StickyNoteColor;
  widgetOpacity: number; // 75 - 100
  showDecorations: boolean;
  decorationStyle: DecorationStyle;
  userName: string;
  clock24h: boolean;
  showSeconds: boolean;
  language: Language;
  snapToGrid: boolean;
  boardLocked: boolean;
  cleanWallpaperMode: boolean;
  customBackgroundId?: string;
  customWallpaperDataUrl?: string;
  lowPowerMode: boolean;
  weatherCity: string;
  weatherEnabled: boolean;
  shortcuts: QuickShortcut[];
  integrations: IntegrationConfig;
  pet: PetSettings;
}
