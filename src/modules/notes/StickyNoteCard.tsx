import React, { useEffect, useRef, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import type { StickyNote, StickyNoteColor, TapeStyle } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLOR_KEYS, getNoteColors, resolveDitherClass } from '@/utils/colors';
import {
  PixelCheckIcon,
  PixelCopyIcon,
  PixelGridIcon,
  PixelGripIcon,
  PixelPaletteIcon,
  PixelPencilIcon,
  PixelPinIcon,
  PixelTaskListIcon,
  PixelTrashIcon,
} from '@/components/ui/PixelIcons';

const TAPE_OPTIONS: TapeStyle[] = [
  'dither-orange',
  'dither-blue',
  'dither-olive',
  'dither-steel',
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
  const [checklistMode, setChecklistMode] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [resizeDraft, setResizeDraft] = useState<{ width: number; height: number } | null>(
    null
  );
  const resizingRef = useRef(false);
  const flashTimerRef = useRef<number | null>(null);
  const resizeCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
      resizeCleanupRef.current?.();
    };
  }, []);

  const isLocked = settings.boardLocked;

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: note.id,
    disabled: isLocked,
    data: {
      kind: 'note',
      id: note.id,
    },
  });

  const isCockpit = (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit';
  const noteColors = getNoteColors(settings.uiStyle);
  const palette = noteColors[note.color] ?? noteColors.pink;
  const width = resizeDraft?.width ?? note.width;
  const height = resizeDraft?.height ?? note.height;

  const baseTransform = CSS.Translate.toString(transform);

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

    const cleanup = () => {
      resizingRef.current = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      resizeCleanupRef.current = null;
    };

    const onPointerUp = () => {
      cleanup();
      setResizeDraft(null);
      resizeNote(note.id, latestW, latestH);
    };

    resizeCleanupRef.current?.();
    resizeCleanupRef.current = cleanup;
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const toggleChecklistLine = (lineIdx: number) => {
    const lines = note.content.split('\n');
    const line = lines[lineIdx];
    if (line === undefined) return;
    if (/^\s*-\s*\[\s\]\s*/.test(line)) {
      lines[lineIdx] = line.replace(/^(\s*-\s*)\[\s\]/, '$1[x]');
    } else if (/^\s*-\s*\[[xX]\]\s*/.test(line)) {
      lines[lineIdx] = line.replace(/^(\s*-\s*)\[[xX]\]/, '$1[ ]');
    } else {
      return;
    }
    handleFieldChange({ content: lines.join('\n') });
  };

  const renderLineWithLinks = (text: string) => {
    const parts = text.split(/(https?:\/\/[^\s]+)/g);
    return parts.map((part, idx) =>
      /^https?:\/\//.test(part) ? (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="underline text-[#22D3EE] hover:text-[#E09F3E] break-all"
        >
          {part}
        </a>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  const appendChecklistLine = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prefix = note.content.trim().length > 0 ? '\n- [ ] ' : '- [ ] ';
    handleFieldChange({ content: `${note.content}${prefix}` });
    setChecklistMode(false);
  };

  const showStrip =
    settings.showDecorations &&
    settings.decorationStyle !== 'none' &&
    note.tapeStyle !== 'none';
  const ditherClass = resolveDitherClass(note.tapeStyle, palette.ditherClass);

  return (
    <article
      ref={setNodeRef}
      data-testid={`sticky-note-${note.id}`}
      onPointerDown={() => bringNoteToFront(note.id)}
      style={{
        position: 'absolute',
        left: note.x,
        top: note.y,
        width,
        height,
        zIndex: isDragging ? note.zIndex + 100 : note.pinned ? note.zIndex + 3 : note.zIndex,
        transform: baseTransform || undefined,
        backgroundColor: palette.cardBg,
        color: palette.textColor,
      }}
      className="pixel-card-shadow border-2 border-black flex flex-col group overflow-visible"
    >
      {/* Cockpit Vector Corner Reticles */}
      {isCockpit && settings.showDecorations && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-2 border-t-[2px] border-l-[2px] border-[#22D3EE]/80 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[1px] -right-[1px] w-2 h-2 border-t-[2px] border-r-[2px] border-[#22D3EE]/80 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2 h-2 border-b-[2px] border-l-[2px] border-[#22D3EE]/80 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b-[2px] border-r-[2px] border-[#22D3EE]/80 z-20"
          />
        </>
      )}

      {/* Top Strip: Telemetry LED Bar (Cockpit) or Pixel Dither Strip */}
      {showStrip && (
        <div
          className={
            isCockpit
              ? `h-2 w-full ${ditherClass} border-b border-black flex items-center ${
                  note.tapeStyle === 'pin' ? 'justify-center' : 'justify-between px-2.5'
                } shrink-0`
              : `h-3.5 w-full ${ditherClass} border-b-2 border-black flex items-center ${
                  note.tapeStyle === 'pin' ? 'justify-center' : 'justify-between px-2'
                } shrink-0`
          }
        >
          {note.tapeStyle === 'pin' ? (
            <span
              className={
                isCockpit
                  ? 'w-2 h-2 bg-[#22D3EE] shadow-[0_0_8px_#22D3EE] block'
                  : 'w-3 h-3 bg-[#D9531E] border-2 border-black -mt-2 block'
              }
            />
          ) : (
            <>
              <span
                className={
                  isCockpit
                    ? 'w-1.5 h-1.5 bg-[#22D3EE]/80 block'
                    : 'w-1.5 h-1.5 bg-black block'
                }
              />
              <span
                className={
                  isCockpit
                    ? 'w-1.5 h-1.5 bg-[#F59E0B]/80 block'
                    : 'w-1.5 h-1.5 bg-black block'
                }
              />
            </>
          )}
        </div>
      )}

      {/* Card Inner Content */}
      <div className="flex-1 min-h-0 flex flex-col p-3.5 gap-2">
        {/* Top Action Row */}
        <div className="flex items-center justify-between gap-1.5">
          <div
            {...(isLocked ? {} : attributes)}
            {...(isLocked ? {} : listeners)}
            title={isLocked ? t.widgets.boardLockedHint : t.widgets.dragHint}
            className={`flex items-center gap-1.5 flex-1 min-w-0 ${
              isLocked ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
            }`}
          >
            <PixelGripIcon className="w-3 h-3 text-[#9BA3B0] shrink-0" />
            {note.pinned ? (
              <span className="h-5 inline-flex items-center font-label text-[10px] bg-[#D9531E] text-[#121417] border-2 border-black px-1.5 leading-none">
                {t.notes.pinnedBadge}
              </span>
            ) : (
              <span className="h-5 inline-flex items-center font-label text-[10px] text-[#9BA3B0] truncate leading-none">
                {palette.badgeText}
              </span>
            )}
            {savedFlash && (
              <span className="inline-flex items-center gap-0.5 font-label text-[9px] text-[#6E9B3B]">
                <PixelCheckIcon className="w-2.5 h-2.5" />
                {t.notes.autoSaved}
              </span>
            )}
          </div>

          {!settings.cleanWallpaperMode && (
            <div className="flex items-center gap-1 relative shrink-0">
              <button
                type="button"
                onClick={appendChecklistLine}
                title={t.notes.insertChecklistItem}
                aria-label={t.notes.insertChecklistItem}
                className="px-1 font-label text-[9px] text-[#9BA3B0] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#E09F3E]"
              >
                +[ ]
              </button>

              <button
                type="button"
                data-testid={`toggle-checklist-${note.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setChecklistMode((v) => !v);
                }}
                title={checklistMode ? t.notes.toggleEditView : t.notes.toggleChecklistView}
                aria-label={checklistMode ? t.notes.toggleEditView : t.notes.toggleChecklistView}
                className={`p-0.5 ${
                  checklistMode
                    ? 'text-[#22D3EE] opacity-100'
                    : 'text-[#9BA3B0] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#E09F3E]'
                }`}
              >
                {checklistMode ? (
                  <PixelPencilIcon className="w-3.5 h-3.5" />
                ) : (
                  <PixelTaskListIcon className="w-3.5 h-3.5" />
                )}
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
                className="p-0.5 text-[#9BA3B0] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#E09F3E]"
              >
                <PixelGridIcon className="w-3.5 h-3.5" />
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
                className="p-0.5 text-[#9BA3B0] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#E09F3E]"
              >
                <PixelPaletteIcon className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  duplicateNote(note.id);
                }}
                title={t.notes.duplicateNote}
                aria-label={t.notes.duplicateNote}
                className="p-0.5 text-[#9BA3B0] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#E2E6EC]"
              >
                <PixelCopyIcon className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNote(note.id);
                }}
                title={t.notes.deleteNote}
                aria-label={t.notes.deleteNote}
                className="p-0.5 text-[#9BA3B0] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#E04F44]"
              >
                <PixelTrashIcon className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePinNote(note.id);
                }}
                title={note.pinned ? t.notes.unpin : t.notes.pin}
                aria-label={note.pinned ? t.notes.unpin : t.notes.pin}
                className={`p-0.5 transition-colors ${
                  note.pinned
                    ? 'text-[#D9531E] opacity-100'
                    : 'text-[#9BA3B0] opacity-0 group-hover:opacity-100 hover:text-[#E2E6EC]'
                }`}
              >
                <PixelPinIcon className="w-4 h-4" />
              </button>

              {showColorMenu && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 top-6 z-30 flex items-center gap-1.5 p-1.5 bg-[#181B20] border-2 border-black pixel-shadow-sm"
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
                      className={`w-4 h-4 border-2 ${
                        note.color === colorKey ? 'border-[#E09F3E] scale-110' : 'border-black'
                      }`}
                      style={{ backgroundColor: noteColors[colorKey].dot }}
                    />
                  ))}
                </div>
              )}

              {showTapeMenu && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-0 top-6 z-30 flex flex-col gap-1 p-1.5 bg-[#181B20] border-2 border-black pixel-shadow-sm min-w-[120px]"
                >
                  {TAPE_OPTIONS.map((tape) => (
                    <button
                      key={tape}
                      type="button"
                      onClick={() => {
                        handleFieldChange({ tapeStyle: tape });
                        setShowTapeMenu(false);
                      }}
                      className={`px-2 py-1 text-left font-label text-[10px] hover:bg-[#2F3642] ${
                        note.tapeStyle === tape ? 'bg-[#D9531E] text-[#121417]' : 'text-[#E2E6EC]'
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

        {/* Editable Tactical Headline */}
        <input
          type="text"
          value={note.title}
          onChange={(e) => handleFieldChange({ title: e.target.value })}
          placeholder={t.notes.titlePlaceholder}
          aria-label={t.notes.titlePlaceholder}
          style={{ color: palette.headlineColor }}
          className="w-full bg-transparent font-headline text-[15px] leading-snug placeholder:text-[#9BA3B0]/50 outline-none border-b border-transparent focus:border-[#4E5766] pb-1"
        />

        {/* Editable Terminal Body OR Interactive Checklist/Links View */}
        {checklistMode ? (
          <div className="flex-1 w-full overflow-y-auto pixel-scroll space-y-1 font-body text-[13.5px] leading-relaxed">
            {note.content.trim().length === 0 ? (
              <p
                onClick={() => setChecklistMode(false)}
                className="text-[#9BA3B0]/60 cursor-text"
              >
                {t.notes.contentPlaceholder}
              </p>
            ) : (
              note.content.split('\n').map((line, idx) => {
                const unchecked = /^\s*-\s*\[\s\]\s*(.*)$/.exec(line);
                const checked = /^\s*-\s*\[[xX]\]\s*(.*)$/.exec(line);
                if (unchecked || checked) {
                  const isChecked = Boolean(checked);
                  const label = (checked ? checked[1] : unchecked?.[1]) ?? '';
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleChecklistLine(idx)}
                      className="w-full text-left flex items-start gap-2 py-0.5 hover:opacity-90"
                    >
                      <span
                        className={`mt-1 w-3.5 h-3.5 shrink-0 border border-black flex items-center justify-center ${
                          isChecked ? 'bg-[#4A5D23] text-[#F2F7E6]' : 'bg-[#121417]'
                        }`}
                      >
                        {isChecked && <PixelCheckIcon className="w-2.5 h-2.5" />}
                      </span>
                      <span className={isChecked ? 'line-through text-[#9BA3B0]' : ''}>
                        {renderLineWithLinks(label)}
                      </span>
                    </button>
                  );
                }
                return (
                  <p key={idx} className="whitespace-pre-wrap break-words">
                    {renderLineWithLinks(line || '\u00A0')}
                  </p>
                );
              })
            )}
          </div>
        ) : (
          <textarea
            value={note.content}
            onChange={(e) => handleFieldChange({ content: e.target.value })}
            placeholder={t.notes.contentPlaceholder}
            aria-label={t.notes.contentPlaceholder}
            className="flex-1 w-full bg-transparent resize-none font-body text-[13.5px] leading-relaxed placeholder:text-[#9BA3B0]/50 outline-none pixel-scroll"
          />
        )}
      </div>

      {/* Pixel Resize Corner */}
      {!isLocked && (
        <div
          onPointerDown={handleResizePointerDown}
          title={t.widgets.resizeHint}
          data-testid={`resize-handle-note-${note.id}`}
          className="absolute bottom-1 right-1 w-4 h-4 cursor-nwse-resize flex items-end justify-end p-0.5 opacity-40 group-hover:opacity-95"
        >
          <svg className="pixel-icon w-2.5 h-2.5 text-[#E09F3E]" viewBox="0 0 8 8" fill="currentColor">
            <rect x="6" y="0" width="2" height="2" />
            <rect x="3" y="3" width="2" height="2" />
            <rect x="6" y="3" width="2" height="2" />
            <rect x="0" y="6" width="2" height="2" />
            <rect x="3" y="6" width="2" height="2" />
            <rect x="6" y="6" width="2" height="2" />
          </svg>
        </div>
      )}
    </article>
  );
};
