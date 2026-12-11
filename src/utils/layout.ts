import type { StickyNote, WidgetConfig } from '@/types';

export const GRID_SIZE = 16;

export function snapValue(val: number, snap: boolean, grid = GRID_SIZE): number {
  if (!snap) return Math.round(val);
  return Math.round(val / grid) * grid;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(val, max));
}

export function clampWidgetToViewport(
  widget: WidgetConfig,
  viewportWidth: number,
  viewportHeight: number
): WidgetConfig {
  const safeVw = Math.max(360, viewportWidth);
  const safeVh = Math.max(480, viewportHeight);
  const margin = 12;
  const dockReserve = 80;

  const width = clamp(widget.width, Math.min(widget.minWidth, safeVw - margin * 2), safeVw - margin * 2);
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

  const width = clamp(note.width, 180, Math.min(460, safeVw - margin * 2));
  const height = clamp(note.height, 160, Math.min(460, safeVh - margin - dockReserve));
  const x = clamp(note.x, margin, Math.max(margin, safeVw - width - margin));
  const y = clamp(note.y, margin, Math.max(margin, safeVh - height - dockReserve));

  return { ...note, x, y, width, height };
}

export function computeDefaultWidgets(viewportWidth: number, viewportHeight: number): WidgetConfig[] {
  const vw = Math.max(1024, viewportWidth);
  const vh = Math.max(660, viewportHeight);
  const pad = 24;
  const dockSpace = 88;

  const headerH = clamp(Math.round(vh * 0.135), 112, 146);
  const headerW = Math.min(920, vw - pad * 2);
  const headerX = Math.round((vw - headerW) / 2);
  const headerY = 18;

  const contentTop = headerY + headerH + 18;
  const availableH = Math.max(420, vh - contentTop - dockSpace);

  const leftW = clamp(Math.round(vw * 0.245), 310, 410);
  const rightW = clamp(Math.round(vw * 0.245), 310, 410);
  const rightX = vw - pad - rightW;

  const todoH = Math.round(availableH * 0.64);
  const remindersH = Math.max(150, availableH - todoH - 16);

  const centerX = pad + leftW + 24;
  const centerW = Math.max(320, rightX - 24 - centerX);

  return [
    {
      id: 'widget-clock',
      name: 'Clock & Greeting',
      type: 'clock',
      x: headerX,
      y: headerY,
      width: headerW,
      height: headerH,
      minWidth: 360,
      minHeight: 104,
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
      y: contentTop,
      width: leftW,
      height: availableH,
      minWidth: 290,
      minHeight: 340,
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
      minHeight: 260,
      visible: true,
      minimized: false,
      maximized: false,
      zIndex: 11,
      config: { filter: 'all' },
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
      minHeight: 140,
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
  ];
}
