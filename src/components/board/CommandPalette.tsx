import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import {
  PixelCalendarIcon,
  PixelCloseIcon,
  PixelGlobeIcon,
  PixelKanbanIcon,
  PixelLockIcon,
  PixelNoteIcon,
  PixelPaletteIcon,
  PixelPlusIcon,
  PixelSearchIcon,
  PixelTaskListIcon,
} from '@/components/ui/PixelIcons';

interface CommandEntry {
  id: string;
  group: string;
  label: string;
  meta?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const { t } = useTranslation();
  const isOpen = useBoardStore((s) => s.isCommandPaletteOpen);
  const setOpen = useBoardStore((s) => s.setCommandPaletteOpen);
  const notes = useBoardStore((s) => s.notes);
  const todos = useBoardStore((s) => s.todos);
  const events = useBoardStore((s) => s.events);
  const settings = useBoardStore((s) => s.settings);

  const addNote = useBoardStore((s) => s.addNote);
  const bringNoteToFront = useBoardStore((s) => s.bringNoteToFront);
  const toggleTodoStatus = useBoardStore((s) => s.toggleTodoStatus);
  const setSelectedDate = useBoardStore((s) => s.setSelectedDate);
  const updateSettings = useBoardStore((s) => s.updateSettings);
  const setSettingsOpen = useBoardStore((s) => s.setSettingsOpen);
  const toggleWidgetVisibility = useBoardStore((s) => s.toggleWidgetVisibility);

  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIdx(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const allEntries = useMemo<CommandEntry[]>(() => {
    const entries: CommandEntry[] = [
      {
        id: 'cmd-new-note',
        group: t.commandPalette.quickActions,
        label: t.commandPalette.actionNewNote,
        icon: <PixelPlusIcon className="w-3.5 h-3.5 text-[#D9531E]" />,
        run: () => addNote(),
      },
      {
        id: 'cmd-toggle-style',
        group: t.commandPalette.quickActions,
        label: t.commandPalette.actionToggleStyle,
        meta:
          (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
            ? t.settings.uiStyles['tactical-pixel'].name
            : t.settings.uiStyles['sci-fi-cockpit'].name,
        icon: <PixelPaletteIcon className="w-3.5 h-3.5 text-[#E09F3E]" />,
        run: () =>
          updateSettings({
            uiStyle:
              (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
                ? 'tactical-pixel'
                : 'sci-fi-cockpit',
          }),
      },
      {
        id: 'cmd-toggle-lock',
        group: t.commandPalette.quickActions,
        label: t.commandPalette.actionToggleLock,
        meta: settings.boardLocked ? 'ON' : 'OFF',
        icon: <PixelLockIcon className="w-3.5 h-3.5 text-[#E09F3E]" />,
        run: () => updateSettings({ boardLocked: !settings.boardLocked }),
      },
      {
        id: 'cmd-open-kanban',
        group: t.commandPalette.quickActions,
        label: t.commandPalette.actionOpenKanban,
        icon: <PixelKanbanIcon className="w-3.5 h-3.5 text-[#22D3EE]" />,
        run: () => toggleWidgetVisibility('widget-kanban'),
      },
      {
        id: 'cmd-open-settings',
        group: t.commandPalette.quickActions,
        label: t.commandPalette.actionOpenSettings,
        icon: <PixelPaletteIcon className="w-3.5 h-3.5 text-[#E09F3E]" />,
        run: () => setSettingsOpen(true),
      },
    ];

    for (const n of notes) {
      entries.push({
        id: `note-${n.id}`,
        group: t.commandPalette.notesGroup,
        label: n.title || t.notes.titlePlaceholder,
        meta: n.content.slice(0, 32),
        icon: <PixelNoteIcon className="w-3.5 h-3.5 text-[#E09F3E]" />,
        run: () => bringNoteToFront(n.id),
      });
    }

    for (const td of todos) {
      entries.push({
        id: `todo-${td.id}`,
        group: t.commandPalette.todosGroup,
        label: td.title,
        meta: t.todo.statuses[td.status],
        icon: <PixelTaskListIcon className="w-3.5 h-3.5 text-[#6E9B3B]" />,
        run: () => toggleTodoStatus(td.id),
      });
    }

    for (const ev of events) {
      entries.push({
        id: `evt-${ev.id}`,
        group: t.commandPalette.eventsGroup,
        label: ev.title,
        meta: ev.startTime ? `${ev.date} ${ev.startTime}` : ev.date,
        icon: <PixelCalendarIcon className="w-3.5 h-3.5 text-[#22D3EE]" />,
        run: () => setSelectedDate(ev.date),
      });
    }

    for (const sc of settings.shortcuts) {
      entries.push({
        id: `sc-${sc.id}`,
        group: t.commandPalette.shortcutsGroup,
        label: sc.label,
        meta: sc.url,
        icon: <PixelGlobeIcon className="w-3.5 h-3.5 text-[#9BA3B0]" />,
        run: () => {
          if (/^https?:/i.test(sc.url)) {
            window.open(sc.url, '_blank', 'noopener,noreferrer');
          } else {
            window.location.assign(sc.url);
          }
        },
      });
    }

    return entries;
  }, [
    t,
    notes,
    todos,
    events,
    settings.uiStyle,
    settings.boardLocked,
    settings.shortcuts,
    addNote,
    updateSettings,
    toggleWidgetVisibility,
    setSettingsOpen,
    bringNoteToFront,
    toggleTodoStatus,
    setSelectedDate,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 12);
    return allEntries
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          (item.meta && item.meta.toLowerCase().includes(q))
      )
      .slice(0, 12);
  }, [allEntries, query]);

  if (!isOpen) return null;

  const executeEntry = (entry: CommandEntry) => {
    entry.run();
    setOpen(false);
  };

  return (
    <div
      data-testid="command-palette-overlay"
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-[210] flex items-start justify-center pt-[12vh] bg-black/75 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.commandPalette.title}
        onClick={(e) => e.stopPropagation()}
        className="pixel-window w-full max-w-xl border-2 border-black bg-[#252A33] text-[#E2E6EC] flex flex-col overflow-hidden"
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-[#1E2229] border-b-2 border-black">
          <PixelSearchIcon className="w-4 h-4 text-[#E09F3E] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setOpen(false);
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && filtered[selectedIdx]) {
                e.preventDefault();
                executeEntry(filtered[selectedIdx]);
              }
            }}
            placeholder={t.commandPalette.placeholder}
            className="flex-1 bg-transparent font-body text-[13.5px] text-[#E2E6EC] placeholder-[#9BA3B0] outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.settings.close}
            className="p-1 text-[#9BA3B0] hover:text-[#E04F44]"
          >
            <PixelCloseIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Matching Results */}
        <div className="max-h-[340px] overflow-y-auto pixel-scroll p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-6 text-center font-body text-[13px] text-[#9BA3B0]">
              {t.commandPalette.empty}
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => executeEntry(item)}
                  className={`w-full px-3 py-2 border-2 flex items-center justify-between gap-2 text-left ${
                    active
                      ? 'border-[#D9531E] bg-[#2F3642]'
                      : 'border-transparent bg-[#1E2229] hover:bg-[#2F3642]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.icon}
                    <div className="min-w-0">
                      <p className="font-body text-[13px] text-[#E2E6EC] truncate">
                        {item.label}
                      </p>
                      {item.meta && (
                        <p className="font-label text-[9px] text-[#9BA3B0] truncate">
                          {item.meta}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="font-label text-[9px] px-1.5 py-0.5 bg-[#121417] border border-black text-[#E09F3E] shrink-0">
                    {item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-3.5 py-1.5 bg-[#181B20] border-t-2 border-black flex items-center justify-between font-label text-[9px] text-[#9BA3B0]">
          <span>{t.commandPalette.title}</span>
          <span>{t.commandPalette.hintShortcut}</span>
        </div>
      </div>
    </div>
  );
};
