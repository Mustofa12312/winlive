import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { X } from 'lucide-react';
import type { BoardSticker } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';

interface BoardStickerItemProps {
  sticker: BoardSticker;
}

export const BoardStickerItem: React.FC<BoardStickerItemProps> = ({ sticker }) => {
  const { t } = useTranslation();
  const settings = useBoardStore((s) => s.settings);
  const deleteSticker = useBoardStore((s) => s.deleteSticker);

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: sticker.id,
    disabled: settings.boardLocked,
    data: {
      kind: 'sticker',
      id: sticker.id,
    },
  });

  if (!settings.showDecorations || settings.decorationStyle === 'none') {
    return null;
  }

  const baseTranslate = CSS.Translate.toString(transform);
  const combinedTransform = baseTranslate
    ? `${baseTranslate} rotate(${sticker.rotation}deg) scale(${sticker.scale})`
    : `rotate(${sticker.rotation}deg) scale(${sticker.scale})`;

  return (
    <div
      ref={setNodeRef}
      style={{
        position: 'absolute',
        left: sticker.x,
        top: sticker.y,
        zIndex: isDragging ? 95 : sticker.zIndex,
        transform: combinedTransform,
        transition: isDragging ? 'none' : 'transform 160ms ease',
      }}
      className={`group select-none ${
        settings.boardLocked ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'
      }`}
    >
      <div
        {...(settings.boardLocked ? {} : attributes)}
        {...(settings.boardLocked ? {} : listeners)}
        title={t.stickers.names[sticker.stickerId]}
        className="relative w-16 h-16 flex items-center justify-center drop-shadow-sm"
      >
        <img
          src={`./stickers/${sticker.stickerId}.svg`}
          alt={t.stickers.names[sticker.stickerId]}
          draggable={false}
          className="w-16 h-16 object-contain pointer-events-none"
        />
      </div>

      {!settings.boardLocked && !settings.cleanWallpaperMode && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            deleteSticker(sticker.id);
          }}
          title={t.stickers.removeSticker}
          aria-label={t.stickers.removeSticker}
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--cdb-white)] border border-[var(--cdb-border)] shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 hover:text-rose-600 transition-opacity"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};
