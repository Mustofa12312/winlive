import React, { useEffect } from 'react';
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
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
import { PixelPlusIcon, PixelTargetIcon } from '@/components/ui/PixelIcons';
import { BoardDecorations } from './BoardDecorations';
import { BoardDock } from './BoardDock';
import { BoardStickerItem } from './BoardStickerItem';
import { CommandPalette } from './CommandPalette';
import { ReminderToastLayer } from './ReminderToastLayer';
import { TacticalPet } from '@/modules/pet/TacticalPet';

export const DigitalBoard: React.FC = () => {
  const { t } = useTranslation();
  const widgets = useBoardStore((s) => s.widgets);
  const notes = useBoardStore((s) => s.notes);
  const stickers = useBoardStore((s) => s.stickers);
  const settings = useBoardStore((s) => s.settings);
  const moveWidget = useBoardStore((s) => s.moveWidget);
  const moveNote = useBoardStore((s) => s.moveNote);
  const moveSticker = useBoardStore((s) => s.moveSticker);
  const updatePet = useBoardStore((s) => s.updatePet);
  const addNote = useBoardStore((s) => s.addNote);
  const setCommandPaletteOpen = useBoardStore((s) => s.setCommandPaletteOpen);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!useBoardStore.getState().isCommandPaletteOpen);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setCommandPaletteOpen]);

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
      | { kind?: 'widget' | 'note' | 'sticker' | 'pet'; id?: string }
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
    } else if (data.kind === 'pet') {
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1920;
      const vh = typeof window !== 'undefined' ? window.innerHeight : 1080;
      const curY = settings.pet.y > 0 ? settings.pet.y : Math.max(120, vh - 134);
      updatePet({
        x: Math.max(16, Math.min(vw - 88, Math.round(settings.pet.x + delta.x))),
        y: Math.max(20, Math.min(vh - 110, Math.round(curY + delta.y))),
      });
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

  const uiStyleClass =
    settings.uiStyle === 'tactical-pixel' ? 'ui-style-pixel' : 'ui-style-cockpit';
  const lowPowerClass = settings.lowPowerMode ? 'ui-low-gpu' : '';
  const themeClass = `board-theme-${settings.boardTheme}`;
  const fontClass = `font-preset-${settings.fontPreset ?? 'tactical-cyber'}`;

  return (
    <main
      data-testid="digital-board-root"
      className={`relative w-screen h-screen overflow-hidden text-[#E2E6EC] ${uiStyleClass} ${lowPowerClass} ${themeClass} ${fontClass}`}
    >
      <BoardDecorations />
      <ReminderToastLayer />

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        {/* Interactive Draggable Pixel Stickers */}
        {stickers.map((sticker) => (
          <BoardStickerItem key={sticker.id} sticker={sticker} />
        ))}

        {/* Tactical Metal-Plate Sticky Notes */}
        {notes.map((note) => (
          <StickyNoteCard key={note.id} note={note} />
        ))}

        {/* Empty notes callout */}
        {notes.length === 0 && !settings.cleanWallpaperMode && (
          <div className="pixel-window absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] max-w-xs text-center p-5 border-2 border-black bg-[#252A33]">
            <PixelTargetIcon className="w-6 h-6 text-[#D9531E] mx-auto mb-2" />
            <p className="font-headline text-[14px] text-[#E09F3E]">{t.notes.emptyTitle}</p>
            <p className="font-body text-[13px] text-[#9BA3B0] mt-1 mb-3">
              {t.notes.emptyHint}
            </p>
            <button
              type="button"
              onClick={() => addNote()}
              className="pixel-bevel-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#D9531E] text-[#121417] font-label text-[10px] border-2 border-black"
            >
              <PixelPlusIcon className="w-3.5 h-3.5" />
              {t.notes.newNote}
            </button>
          </div>
        )}

        {/* Modular Draggable & Resizable Tactical Windows */}
        {widgets.map(renderWidget)}

        {/* Tactical 16-bit Desktop Companion Pet */}
        <TacticalPet />
      </DndContext>

      <BoardDock />
      <SettingsModal />
      <CommandPalette />
    </main>
  );
};
