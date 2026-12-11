import React, { useRef, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  GripHorizontal,
  Palette,
  Paperclip,
  Pin,
  PinOff,
  Trash2,
} from 'lucide-react';
import type { StickyNote, StickyNoteColor, TapeStyle } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLORS, NOTE_COLOR_KEYS } from '@/utils/colors';

const TAPE_OPTIONS: TapeStyle[] = [
  'washi-pink',
  'washi-blue',
  'washi-mint',
  'washi-yellow',
  'pin',
  'none',
];

interface StickyNoteCardProps {
  note: StickyNote;
}

export const StickyNoteCard: React.FC<StickyNoteCardProps> = ({ note }) => {
  const { t } = useTranslation();
  const viewport = useBoardStore((s) => s.viewport);
  const settings = useBoardStore((s) => s.settings);
  const updateNote = useBoardStore((s) => s.updateNote);
  const deleteNote = useBoardStore((s) => s.deleteNote);
  const duplicateNote = useBoardStore((s) => s.duplicateNote);
  const resizeNote = useBoardStore((s) => s.resizeNote);
  const togglePinNote = useBoardStore((s) => s.togglePinNote);
  const bringNoteToFront = useBoardStore((s) => s.bringNoteToFront);

  const [showColorMenu, setShowColorMenu] = useState(false);
  const [showTapeMenu, setShowTapeMenu] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [resizeDraft, setResizeDraft] = useState<{ width: number; height: number } | null>(
    null
  );
  const resizingRef = useRef(false);
  const flashTimerRef = useRef<number | null>(null);

  const isLocked = settings.boardLocked;

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: note.id,
    disabled: isLocked,
    data: {
      kind: 'note',
      id: note.id,
    },
  });

  const palette = NOTE_COLORS[note.color] ?? NOTE_COLORS.pink;
  const width = resizeDraft?.width ?? note.width;
  const height = resizeDraft?.height ?? note.height;

  const baseTransform = CSS.Translate.toString(transform);
  const rotationDeg = isDragging ? 0 : note.rotation;
  const combinedTransform = baseTransform
    ? `${baseTransform} rotate(${rotationDeg}deg)`
    : `rotate(${rotationDeg}deg)`;

  const handleFieldChange = (patch: Partial<StickyNote>) => {
    updateNote(note.id, patch);
    setSavedFlash(true);
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setSavedFlash(false), 1400);
  };

  const handleResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isLocked) return;
    e.stopPropagation();
    e.preventDefault();
    bringNoteToFront(note.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = note.width;
    const startH = note.height;
    resizingRef.current = true;

    const maxW = Math.max(180, Math.min(480, viewport.width - note.x - 16));
    const maxH = Math.max(160, Math.min(480, viewport.height - note.y - 84));
    let latestW = startW;
    let latestH = startH;

    const onPointerMove = (moveEvent: PointerEvent) => {
      latestW = Math.max(180, Math.min(maxW, Math.round(startW + (moveEvent.clientX - startX))));
      latestH = Math.max(160, Math.min(maxH, Math.round(startH + (moveEvent.clientY - startY))));
      setResizeDraft({ width: latestW, height: latestH });
    };

    const onPointerUp = () => {
      resizingRef.current = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      setResizeDraft(null);
      resizeNote(note.id, latestW, latestH);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const showTape =
    settings.showDecorations &&
    settings.decorationStyle !== 'none' &&
    note.tapeStyle !== 'none';

  return (
    <motion.article
      ref={setNodeRef}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.18 }}
      data-testid={`sticky-note-${note.id}`}
      onPointerDown={() => bringNoteToFront(note.id)}
      style={{
        position: 'absolute',
        left: note.x,
        top: note.y,
        width,
        height,
        zIndex: isDragging ? note.zIndex + 100 : note.pinned ? note.zIndex + 3 : note.zIndex,
        transform: combinedTransform,
        backgroundColor: settings.darkMode ? palette.bgDark : palette.bg,
        borderColor: palette.border,
        boxShadow: isDragging
          ? '0 22px 38px -10px rgba(92, 74, 57, 0.34)'
          : 'var(--cdb-note-shadow)',
        transition:
          isDragging || resizingRef.current
            ? 'none'
            : 'transform 180ms ease, box-shadow 180ms ease',
      }}
      className="rounded-2xl border flex flex-col p-3 group hover:rotate-0 focus-within:rotate-0"
    >
      {/* Decorative pushpin or washi tape */}
      {showTape && note.tapeStyle === 'pin' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-rose-400 border-2 border-white shadow-md z-20 flex items-center justify-center"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
        </div>
      )}
      {showTape && note.tapeStyle !== 'pin' && (
        <div
          aria-hidden="true"
          className={`washi-tape ${note.tapeStyle} pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-16 rounded-sm rotate-1 z-20`}
        />
      )}

      {/* Note Top Action Bar */}
      <div className="flex items-center justify-between gap-1 mb-1">
        <div
          {...(isLocked ? {} : attributes)}
          {...(isLocked ? {} : listeners)}
          title={isLocked ? t.widgets.boardLockedHint : t.widgets.dragHint}
          className={`flex items-center gap-1 py-0.5 px-1 rounded-lg flex-1 min-w-0 ${
            isLocked ? 'cursor-default' : 'cursor-grab active:cursor-grabbing hover:bg-black/5'
          }`}
        >
          <GripHorizontal className="w-3.5 h-3.5 text-[var(--cdb-brown-muted)] shrink-0" />
          {note.pinned && (
            <span className="text-[10px] font-extrabold uppercase tracking-wide px-1.5 rounded-full bg-white/65 dark:bg-black/25 text-rose-700 dark:text-rose-300">
              {t.notes.pinnedBadge}
            </span>
          )}
          {savedFlash && (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              <Check className="w-2.5 h-2.5" />
              {t.notes.autoSaved}
            </span>
          )}
        </div>

        {!settings.cleanWallpaperMode && (
          <div className="flex items-center gap-0.5 relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePinNote(note.id);
              }}
              title={note.pinned ? t.notes.unpin : t.notes.pin}
              aria-label={note.pinned ? t.notes.unpin : t.notes.pin}
              className={`p-1 rounded-full transition-colors ${
                note.pinned
                  ? 'text-rose-600 dark:text-rose-300 bg-white/60 dark:bg-black/20'
                  : 'text-[var(--cdb-brown-muted)] opacity-0 group-hover:opacity-100 hover:bg-black/5'
              }`}
            >
              {note.pinned ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowTapeMenu((v) => !v);
                setShowColorMenu(false);
              }}
              title={t.notes.changeTape}
              aria-label={t.notes.changeTape}
              className="p-1 rounded-full text-[var(--cdb-brown-muted)] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-black/5 transition-colors"
            >
              <Paperclip className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowColorMenu((v) => !v);
                setShowTapeMenu(false);
              }}
              title={t.notes.changeColor}
              aria-label={t.notes.changeColor}
              className="p-1 rounded-full text-[var(--cdb-brown-muted)] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-black/5 transition-colors"
            >
              <Palette className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                duplicateNote(note.id);
              }}
              title={t.notes.duplicateNote}
              aria-label={t.notes.duplicateNote}
              className="p-1 rounded-full text-[var(--cdb-brown-muted)] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-black/5 transition-colors"
            >
              <Copy className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                deleteNote(note.id);
              }}
              title={t.notes.deleteNote}
              aria-label={t.notes.deleteNote}
              className="p-1 rounded-full text-[var(--cdb-brown-muted)] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-rose-600 hover:bg-rose-500/15 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>

            {showColorMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 top-7 z-30 flex items-center gap-1.5 p-1.5 rounded-2xl bg-[var(--cdb-white)] border border-[var(--cdb-border)] shadow-lg"
              >
                {NOTE_COLOR_KEYS.map((colorKey: StickyNoteColor) => (
                  <button
                    key={colorKey}
                    type="button"
                    onClick={() => {
                      handleFieldChange({ color: colorKey });
                      setShowColorMenu(false);
                    }}
                    title={t.notes.colorNames[colorKey]}
                    aria-label={t.notes.colorNames[colorKey]}
                    className={`w-4 h-4 rounded-full border transition-transform hover:scale-110 ${
                      note.color === colorKey
                        ? 'ring-2 ring-[var(--cdb-brown-dark)] border-white'
                        : 'border-black/15'
                    }`}
                    style={{ backgroundColor: NOTE_COLORS[colorKey].dot }}
                  />
                ))}
              </div>
            )}

            {showTapeMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 top-7 z-30 flex flex-col gap-1 p-1.5 rounded-2xl bg-[var(--cdb-white)] border border-[var(--cdb-border)] shadow-lg min-w-[115px]"
              >
                {TAPE_OPTIONS.map((tape) => (
                  <button
                    key={tape}
                    type="button"
                    onClick={() => {
                      handleFieldChange({ tapeStyle: tape });
                      setShowTapeMenu(false);
                    }}
                    className={`px-2 py-1 rounded-xl text-left text-[11px] font-bold hover:bg-[var(--cdb-cream)] ${
                      note.tapeStyle === tape ? 'bg-[var(--cdb-pink)]/60' : ''
                    }`}
                  >
                    {t.notes.tapeNames[tape]}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Editable Title */}
      <input
        type="text"
        value={note.title}
        onChange={(e) => handleFieldChange({ title: e.target.value })}
        placeholder={t.notes.titlePlaceholder}
        aria-label={t.notes.titlePlaceholder}
        className="w-full bg-transparent font-handwriting text-xl font-bold leading-tight text-[var(--cdb-brown-dark)] placeholder:text-[var(--cdb-brown-muted)]/60 outline-none border-b border-transparent focus:border-[var(--cdb-border)] pb-0.5 mb-1"
      />

      {/* Editable Content */}
      <textarea
        value={note.content}
        onChange={(e) => handleFieldChange({ content: e.target.value })}
        placeholder={t.notes.contentPlaceholder}
        aria-label={t.notes.contentPlaceholder}
        className="flex-1 w-full bg-transparent resize-none text-xs sm:text-[13px] leading-relaxed font-semibold text-[var(--cdb-brown-dark)]/90 placeholder:text-[var(--cdb-brown-muted)]/60 outline-none cute-scroll"
      />

      {/* Resize corner handle */}
      {!isLocked && (
        <div
          onPointerDown={handleResizePointerDown}
          title={t.widgets.resizeHint}
          data-testid={`resize-handle-note-${note.id}`}
          className="absolute bottom-1 right-1 w-4 h-4 cursor-nwse-resize flex items-end justify-end p-0.5 opacity-30 group-hover:opacity-80 transition-opacity"
        >
          <svg width="9" height="9" viewBox="0 0 10 10" className="text-[var(--cdb-brown)]" fill="none">
            <path d="M9 1L1 9M9 5L5 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </motion.article>
  );
};
