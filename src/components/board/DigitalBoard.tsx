import React from 'react';
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { Plus, Sparkles } from 'lucide-react';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { ClockWidget } from '@/modules/clock/ClockWidget';
import { CalendarWidget } from '@/modules/calendar/CalendarWidget';
import { TodoWidget } from '@/modules/tasks/TodoWidget';
import { RemindersWidget } from '@/modules/reminders/RemindersWidget';
import { NotesPanelWidget } from '@/modules/notes/NotesPanelWidget';
import { KanbanWidget } from '@/modules/kanban/KanbanWidget';
import { WhiteboardWidget } from '@/modules/whiteboard/WhiteboardWidget';
import { LauncherWidget } from '@/modules/launcher/LauncherWidget';
import { SystemMonitorWidget } from '@/modules/system-monitor/SystemMonitorWidget';
import { StickyNoteCard } from '@/modules/notes/StickyNoteCard';
import { SettingsModal } from '@/modules/settings/SettingsModal';
import { BoardDecorations } from './BoardDecorations';
import { BoardDock } from './BoardDock';
import { BoardStickerItem } from './BoardStickerItem';
import { ReminderToastLayer } from './ReminderToastLayer';

export const DigitalBoard: React.FC = () => {
  const { t } = useTranslation();
  const widgets = useBoardStore((s) => s.widgets);
  const notes = useBoardStore((s) => s.notes);
  const stickers = useBoardStore((s) => s.stickers);
  const settings = useBoardStore((s) => s.settings);
  const moveWidget = useBoardStore((s) => s.moveWidget);
  const moveNote = useBoardStore((s) => s.moveNote);
  const moveSticker = useBoardStore((s) => s.moveSticker);
  const addNote = useBoardStore((s) => s.addNote);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 4,
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    if (!delta || (delta.x === 0 && delta.y === 0)) return;

    const data = active.data.current as
      | { kind?: 'widget' | 'note' | 'sticker'; id?: string }
      | undefined;
    if (!data?.id) return;

    if (data.kind === 'widget') {
      const target = widgets.find((w) => w.id === data.id);
      if (target) moveWidget(target.id, target.x + delta.x, target.y + delta.y);
    } else if (data.kind === 'note') {
      const target = notes.find((n) => n.id === data.id);
      if (target) moveNote(target.id, target.x + delta.x, target.y + delta.y);
    } else if (data.kind === 'sticker') {
      const target = stickers.find((s) => s.id === data.id);
      if (target) moveSticker(target.id, target.x + delta.x, target.y + delta.y);
    }
  };

  const renderWidget = (widget: (typeof widgets)[number]) => {
    switch (widget.type) {
      case 'clock':
        return <ClockWidget key={widget.id} widget={widget} />;
      case 'calendar':
        return <CalendarWidget key={widget.id} widget={widget} />;
      case 'todo':
        return <TodoWidget key={widget.id} widget={widget} />;
      case 'reminders':
        return <RemindersWidget key={widget.id} widget={widget} />;
      case 'notes-panel':
        return <NotesPanelWidget key={widget.id} widget={widget} />;
      case 'kanban':
        return <KanbanWidget key={widget.id} widget={widget} />;
      case 'whiteboard':
        return <WhiteboardWidget key={widget.id} widget={widget} />;
      case 'launcher':
        return <LauncherWidget key={widget.id} widget={widget} />;
      case 'system-monitor':
        return <SystemMonitorWidget key={widget.id} widget={widget} />;
      default:
        return null;
    }
  };

  const themeClass = `board-theme-${settings.boardTheme}`;
  const darkClass = settings.darkMode ? 'dark-board' : '';

  return (
    <main
      data-testid="digital-board-root"
      className={`relative w-screen h-screen overflow-hidden transition-colors duration-300 ${themeClass} ${darkClass}`}
    >
      <BoardDecorations />
      <ReminderToastLayer />

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        {/* Interactive Draggable Stickers */}
        {stickers.map((sticker) => (
          <BoardStickerItem key={sticker.id} sticker={sticker} />
        ))}

        {/* Free-floating Digital Sticky Notes */}
        {notes.map((note) => (
          <StickyNoteCard key={note.id} note={note} />
        ))}

        {/* Empty notes callout */}
        {notes.length === 0 && !settings.cleanWallpaperMode && (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] max-w-xs text-center p-5 rounded-3xl border-2 border-dashed border-[var(--cdb-border)] bg-[var(--cdb-white)]/75 backdrop-blur-xs">
            <Sparkles className="w-6 h-6 text-amber-500 mx-auto mb-1.5" />
            <p className="font-display text-sm font-semibold">{t.notes.emptyTitle}</p>
            <p className="text-xs text-[var(--cdb-brown-muted)] mt-1 mb-3">
              {t.notes.emptyHint}
            </p>
            <button
              type="button"
              onClick={() => addNote()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--cdb-pink)] text-xs font-extrabold border border-[var(--cdb-border)]"
            >
              <Plus className="w-3.5 h-3.5" />
              {t.notes.newNote}
            </button>
          </div>
        )}

        {/* Modular Draggable & Resizable Widgets */}
        {widgets.map(renderWidget)}
      </DndContext>

      <BoardDock />
      <SettingsModal />
    </main>
  );
};
