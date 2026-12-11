import React, { useMemo, useState } from 'react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { getNoteColors } from '@/utils/colors';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelNoteIcon,
  PixelPinIcon,
  PixelPlusIcon,
  PixelSearchIcon,
  PixelTrashIcon,
} from '@/components/ui/PixelIcons';

interface NotesPanelWidgetProps {
  widget: WidgetConfig;
}

export const NotesPanelWidget: React.FC<NotesPanelWidgetProps> = ({ widget }) => {
  const { t } = useTranslation();
  const notes = useBoardStore((s) => s.notes);
  const uiStyle = useBoardStore((s) => s.settings.uiStyle);
  const noteColors = getNoteColors(uiStyle);
  const addNote = useBoardStore((s) => s.addNote);
  const deleteNote = useBoardStore((s) => s.deleteNote);
  const togglePinNote = useBoardStore((s) => s.togglePinNote);
  const bringNoteToFront = useBoardStore((s) => s.bringNoteToFront);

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
      headerBgClass="bg-[#822700]"
      headerTextClass="text-[#FFDBCF]"
      ditherTone="orange"
      icon={<PixelNoteIcon className="w-4 h-4 text-[#E09F3E]" />}
      headerActions={
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addNote();
          }}
          className="pixel-bevel-btn inline-flex items-center gap-1 px-2 py-0.5 bg-[#D9531E] text-[#121417] border-2 border-black font-label text-[10px]"
        >
          <PixelPlusIcon className="w-3 h-3" />
          <span>{t.notes.newNote}</span>
        </button>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2">
        <div className="relative">
          <PixelSearchIcon className="w-3.5 h-3.5 text-[#9BA3B0] absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.notes.searchNotes}
            className="pixel-inset w-full pl-8 pr-3 py-1.5 bg-[#121417] border-2 border-black font-body text-[13px] text-[#E2E6EC] outline-none focus:border-[#D9531E]"
          />
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto pixel-scroll space-y-2 pr-1">
          {filteredNotes.length === 0 ? (
            <div className="p-4 text-center bg-[#1E2229] border-2 border-dashed border-[#4E5766]">
              <p className="font-title text-[12px] text-[#E2E6EC]">{t.notes.emptyTitle}</p>
              <p className="font-body text-[13px] text-[#9BA3B0] mt-1">
                {t.notes.emptyHint}
              </p>
            </div>
          ) : (
            filteredNotes.map((n) => {
              const palette = noteColors[n.color] ?? noteColors.pink;
              return (
                <div
                  key={n.id}
                  onClick={() => bringNoteToFront(n.id)}
                  className="p-2.5 border-2 border-black pixel-shadow-sm cursor-pointer flex items-start justify-between gap-2 hover:border-[#D9531E]"
                  style={{ backgroundColor: palette.cardBg, color: palette.textColor }}
                >
                  <div className="min-w-0 flex-1">
                    <p
                      className="font-headline text-[13px] truncate"
                      style={{ color: palette.headlineColor }}
                    >
                      {n.title || t.notes.titlePlaceholder}
                    </p>
                    <p className="font-body text-[13px] line-clamp-2 mt-0.5 leading-snug opacity-90">
                      {n.content || t.notes.contentPlaceholder}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePinNote(n.id);
                      }}
                      title={n.pinned ? t.notes.unpin : t.notes.pin}
                      className={`p-1 ${n.pinned ? 'text-[#D9531E]' : 'text-[#9BA3B0]'}`}
                    >
                      <PixelPinIcon className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNote(n.id);
                      }}
                      title={t.notes.deleteNote}
                      className="p-1 text-[#9BA3B0] hover:text-[#E04F44]"
                    >
                      <PixelTrashIcon className="w-3.5 h-3.5" />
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
