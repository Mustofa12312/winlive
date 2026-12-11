import type { BoardSticker, StickyNote, WidgetConfig } from '@/types';

export const GRID_SIZE = 16;

export function snapValue(val: number, snap: boolean, grid = GRID_SIZE): number {
  if (!snap) return Math.round(val);
  return Math.round(val / grid) * grid;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(val, max));
}

export function getDesktopBoardFrame(viewportWidth: number) {
  const vw = Math.max(1024, viewportWidth);
  const boardW = Math.min(1440, vw - 48);
  const boardLeft = Math.round((vw - boardW) / 2);
  const leftW = clamp(Math.round(boardW * 0.24), 300, 344);
  const rightW = clamp(Math.round(boardW * 0.245), 310, 356);
  const colGap = 24;
  const centerX = boardLeft + leftW + colGap;
  const rightX = boardLeft + boardW - rightW;
  const centerW = Math.max(320, rightX - colGap - centerX);

  return { vw, boardW, boardLeft, leftW, rightW, colGap, centerX, rightX, centerW };
}

export function clampWidgetToViewport(
  widget: WidgetConfig,
  viewportWidth: number,
  viewportHeight: number
): WidgetConfig {
  const safeVw = Math.max(360, viewportWidth);
  const safeVh = Math.max(480, viewportHeight);
  const margin = 12;
  const dockReserve = 76;

  const width = clamp(
    widget.width,
    Math.min(widget.minWidth, safeVw - margin * 2),
    safeVw - margin * 2
  );
  const height = clamp(
    widget.height,
    Math.min(widget.minHeight, safeVh - margin - dockReserve),
    safeVh - margin - dockReserve
  );
  const x = clamp(widget.x, margin, Math.max(margin, safeVw - width - margin));
  const y = clamp(widget.y, margin, Math.max(margin, safeVh - height - dockReserve));

  return { ...widget, x, y, width, height };
}

export function clampNoteToViewport(
  note: StickyNote,
  viewportWidth: number,
  viewportHeight: number
): StickyNote {
  const safeVw = Math.max(360, viewportWidth);
  const safeVh = Math.max(480, viewportHeight);
  const margin = 12;
  const dockReserve = 82;

  const width = clamp(note.width, 180, Math.min(480, safeVw - margin * 2));
  const height = clamp(note.height, 150, Math.min(460, safeVh - margin - dockReserve));
  const x = clamp(note.x, margin, Math.max(margin, safeVw - width - margin));
  const y = clamp(note.y, margin, Math.max(margin, safeVh - height - dockReserve));

  return { ...note, x, y, width, height };
}

export function clampStickerToViewport(
  sticker: BoardSticker,
  viewportWidth: number,
  viewportHeight: number
): BoardSticker {
  const safeVw = Math.max(360, viewportWidth);
  const safeVh = Math.max(480, viewportHeight);
  const size = Math.round(56 * sticker.scale);
  return {
    ...sticker,
    x: clamp(sticker.x, 8, Math.max(8, safeVw - size - 8)),
    y: clamp(sticker.y, 8, Math.max(8, safeVh - size - 78)),
  };
}

export function computeDefaultWidgets(
  viewportWidth: number,
  viewportHeight: number
): WidgetConfig[] {
  // Compact/portrait or split-screen layout (< 1024px) prevents overlap
  if (viewportWidth < 1024) {
    const vw = Math.max(360, viewportWidth);
    const vh = Math.max(540, viewportHeight);
    const pad = 16;
    const fullW = vw - pad * 2;
    const halfW = vw >= 720 ? Math.floor((fullW - 14) / 2) : fullW;
    const col2X = vw >= 720 ? pad + halfW + 14 : pad;
    const calTop = 148;
    const cardH = clamp(Math.round((vh - calTop - 92) * 0.56), 240, 360);

    return [
      {
        id: 'widget-clock',
        name: 'Clock & Greeting',
        type: 'clock',
        x: pad,
        y: 14,
        width: fullW,
        height: 120,
        minWidth: 280,
        minHeight: 100,
        visible: true,
        minimized: false,
        maximized: false,
        zIndex: 12,
        config: {},
      },
      {
        id: 'widget-calendar',
        name: 'Calendar & Agenda',
        type: 'calendar',
        x: pad,
        y: calTop,
        width: halfW,
        height: cardH,
        minWidth: 260,
        minHeight: 280,
        visible: true,
        minimized: false,
        maximized: false,
        zIndex: 11,
        config: { viewMode: 'month' },
      },
      {
        id: 'widget-todo',
        name: 'To-Do List',
        type: 'todo',
        x: col2X,
        y: vw >= 720 ? calTop : calTop + cardH + 14,
        width: halfW,
        height: cardH,
        minWidth: 260,
        minHeight: 240,
        visible: true,
        minimized: false,
        maximized: false,
        zIndex: 11,
        config: { filter: 'all', categoryFilter: 'all' },
      },
      {
        id: 'widget-reminders',
        name: 'Reminders & Focus',
        type: 'reminders',
        x: pad,
        y: clamp(calTop + cardH + 14, 160, vh - 210),
        width: fullW,
        height: 136,
        minWidth: 240,
        minHeight: 120,
        visible: true,
        minimized: false,
        maximized: false,
        zIndex: 10,
        config: {},
      },
      {
        id: 'widget-notes-panel',
        name: 'Notes Index',
        type: 'notes-panel',
        x: pad,
        y: 80,
        width: Math.min(360, fullW),
        height: 360,
        minWidth: 240,
        minHeight: 220,
        visible: false,
        minimized: false,
        maximized: false,
        zIndex: 18,
        config: {},
      },
      {
        id: 'widget-kanban',
        name: 'Kanban Board',
        type: 'kanban',
        x: pad,
        y: 72,
        width: fullW,
        height: Math.max(360, vh - 170),
        minWidth: 320,
        minHeight: 300,
        visible: false,
        minimized: false,
        maximized: false,
        zIndex: 20,
        config: {},
      },
      {
        id: 'widget-whiteboard',
        name: 'Digital Whiteboard',
        type: 'whiteboard',
        x: pad,
        y: 72,
        width: fullW,
        height: Math.max(360, vh - 170),
        minWidth: 320,
        minHeight: 300,
        visible: false,
        minimized: false,
        maximized: false,
        zIndex: 21,
        config: {},
      },
      {
        id: 'widget-launcher',
        name: 'App Launcher',
        type: 'launcher',
        x: pad,
        y: 120,
        width: Math.min(420, fullW),
        height: 280,
        minWidth: 260,
        minHeight: 200,
        visible: false,
        minimized: false,
        maximized: false,
        zIndex: 19,
        config: {},
      },
      {
        id: 'widget-system-monitor',
        name: 'System Monitor',
        type: 'system-monitor',
        x: pad,
        y: 140,
        width: Math.min(380, fullW),
        height: 280,
        minWidth: 260,
        minHeight: 210,
        visible: false,
        minimized: false,
        maximized: false,
        zIndex: 19,
        config: {},
      },
    ];
  }

  const vh = Math.max(660, viewportHeight);
  const { vw, boardW, boardLeft, leftW, rightW, centerX, rightX, centerW } =
    getDesktopBoardFrame(viewportWidth);

  const dockSpace = 84;
  const headerH = 116;
  const headerW = Math.min(1160, Math.max(940, boardW - 120));
  const headerX = Math.round((vw - headerW) / 2);
  const headerY = 18;

  const contentTop = headerY + headerH + 20;
  const availableH = Math.max(420, vh - contentTop - dockSpace);

  // Proportional heights avoiding both cramped lists on 768p and dead empty boxes on 1080p/1440p
  const calendarH = clamp(availableH, 480, 620);
  const todoH = clamp(Math.round(availableH * 0.62), 320, 460);
  const remindersH = clamp(availableH - todoH - 16, 172, 290);

  return [
    {
      id: 'widget-clock',
      name: 'Clock & Greeting',
      type: 'clock',
      x: headerX,
      y: headerY,
      width: headerW,
      height: headerH,
      minWidth: 420,
      minHeight: 106,
      visible: true,
      minimized: false,
      maximized: false,
      zIndex: 12,
      config: {},
    },
    {
      id: 'widget-calendar',
      name: 'Calendar & Agenda',
      type: 'calendar',
      x: boardLeft,
      y: contentTop,
      width: leftW,
      height: calendarH,
      minWidth: 290,
      minHeight: 360,
      visible: true,
      minimized: false,
      maximized: false,
      zIndex: 11,
      config: { viewMode: 'month' },
    },
    {
      id: 'widget-todo',
      name: 'To-Do List',
      type: 'todo',
      x: rightX,
      y: contentTop,
      width: rightW,
      height: todoH,
      minWidth: 280,
      minHeight: 280,
      visible: true,
      minimized: false,
      maximized: false,
      zIndex: 11,
      config: { filter: 'all', categoryFilter: 'all' },
    },
    {
      id: 'widget-reminders',
      name: 'Reminders & Focus',
      type: 'reminders',
      x: rightX,
      y: contentTop + todoH + 16,
      width: rightW,
      height: remindersH,
      minWidth: 260,
      minHeight: 150,
      visible: true,
      minimized: false,
      maximized: false,
      zIndex: 10,
      config: {},
    },
    {
      id: 'widget-notes-panel',
      name: 'Notes Index',
      type: 'notes-panel',
      x: centerX + Math.max(0, Math.round((centerW - 340) / 2)),
      y: contentTop + 20,
      width: Math.min(360, centerW),
      height: 380,
      minWidth: 260,
      minHeight: 240,
      visible: false,
      minimized: false,
      maximized: false,
      zIndex: 18,
      config: {},
    },
    {
      id: 'widget-kanban',
      name: 'Kanban Board',
      type: 'kanban',
      x: Math.max(24, Math.round((vw - Math.min(1040, vw - 80)) / 2)),
      y: contentTop,
      width: Math.min(1040, vw - 80),
      height: Math.min(540, availableH),
      minWidth: 480,
      minHeight: 320,
      visible: false,
      minimized: false,
      maximized: false,
      zIndex: 22,
      config: {},
    },
    {
      id: 'widget-whiteboard',
      name: 'Digital Whiteboard',
      type: 'whiteboard',
      x: Math.max(24, Math.round((vw - Math.min(920, vw - 80)) / 2)),
      y: contentTop + 12,
      width: Math.min(920, vw - 80),
      height: Math.min(520, availableH - 12),
      minWidth: 420,
      minHeight: 320,
      visible: false,
      minimized: false,
      maximized: false,
      zIndex: 23,
      config: {},
    },
    {
      id: 'widget-launcher',
      name: 'App Launcher',
      type: 'launcher',
      x: centerX,
      y: contentTop + 24,
      width: Math.min(460, centerW),
      height: 320,
      minWidth: 280,
      minHeight: 220,
      visible: false,
      minimized: false,
      maximized: false,
      zIndex: 20,
      config: {},
    },
    {
      id: 'widget-system-monitor',
      name: 'System Monitor',
      type: 'system-monitor',
      x: centerX + 20,
      y: contentTop + 36,
      width: Math.min(400, centerW),
      height: 310,
      minWidth: 280,
      minHeight: 220,
      visible: false,
      minimized: false,
      maximized: false,
      zIndex: 20,
      config: {},
    },
  ];
}
