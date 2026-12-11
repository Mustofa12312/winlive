import React, { useMemo, useState } from 'react';
import { Pin, Plus, Search, StickyNote as StickyNoteIcon, Trash2 } from 'lucide-react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLORS } from '@/utils/colors';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

interface NotesPanelWidgetProps {
  widget: WidgetConfig;
}

export const NotesPanelWidget: React.FC<NotesPanelWidgetProps> = ({ widget }) => {
  const { t } = useTranslation();
  const notes = useBoardStore((s) => s.notes);
  const addNote = useBoardStore((s) => s.addNote);
  const deleteNote = useBoardStore((s) => s.deleteNote);
  const togglePinNote = useBoardStore((s) => s.togglePinNote);
  const bringNoteToFront = useBoardStore((s) => s.bringNoteToFront);
  const darkMode = useBoardStore((s) => s.settings.darkMode);

  const [query, setQuery] = useState('');

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...notes].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.updatedAt.localeCompare(a.updatedAt);
    });
    if (!q) return sorted;
    return sorted.filter(
      (n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
  }, [notes, query]);

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.notesPanel}
      headerBgClass="bg-[var(--cdb-pink)]"
      tapeTone="pink"
      icon={<StickyNoteIcon className="w-4 h-4 text-[var(--cdb-brown-dark)]" />}
      headerActions={
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addNote();
          }}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/75 dark:bg-black/25 hover:bg-white text-[11px] font-bold text-[var(--cdb-brown-dark)]"
        >
          <Plus className="w-3 h-3" />
          <span>{t.notes.newNote}</span>
        </button>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[var(--cdb-brown-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.notes.searchNotes}
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)] text-xs outline-none"
          />
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto cute-scroll space-y-1.5 pr-1">
          {filteredNotes.length === 0 ? (
            <div className="p-4 text-center rounded-2xl bg-[var(--cdb-cream)]/60 border border-dashed border-[var(--cdb-border)]">
              <p className="text-xs font-bold">{t.notes.emptyTitle}</p>
              <p className="text-[11px] text-[var(--cdb-brown-muted)] mt-0.5">
                {t.notes.emptyHint}
              </p>
            </div>
          ) : (
            filteredNotes.map((n) => {
              const palette = NOTE_COLORS[n.color] ?? NOTE_COLORS.pink;
              return (
                <div
                  key={n.id}
                  onClick={() => bringNoteToFront(n.id)}
                  className="p-2.5 rounded-2xl border border-[var(--cdb-border)] cursor-pointer flex items-start justify-between gap-2 hover:brightness-98 transition-all"
                  style={{ backgroundColor: darkMode ? palette.bgDark : palette.bg }}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold truncate text-[var(--cdb-brown-dark)]">
                      {n.title || t.notes.titlePlaceholder}
                    </p>
                    <p className="text-[11px] text-[var(--cdb-brown)] line-clamp-2 mt-0.5">
                      {n.content || t.notes.contentPlaceholder}
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePinNote(n.id);
                      }}
                      title={n.pinned ? t.notes.unpin : t.notes.pin}
                      className={`p-1 rounded-lg hover:bg-black/10 ${
                        n.pinned ? 'text-rose-600 dark:text-rose-300' : 'text-[var(--cdb-brown-muted)]'
                      }`}
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNote(n.id);
                      }}
                      title={t.notes.deleteNote}
                      className="p-1 rounded-lg hover:bg-rose-500/20 text-rose-700 dark:text-rose-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </WidgetContainer>
  );
};
