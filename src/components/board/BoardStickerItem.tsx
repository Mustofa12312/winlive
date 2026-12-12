import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import type { BoardSticker, StickerKind } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { PixelCloseIcon } from '@/components/ui/PixelIcons';
import { CockpitDecal } from '@/components/ui/CockpitDecals';

const STICKER_FILE_MAP: Record<StickerKind, string> = {
  tank: 'tank',
  coffee: 'coffee',
  radar: 'radar',
  shield: 'shield',
  sword: 'sword',
  medal: 'medal',
  cloud: 'radar',
  matcha: 'coffee',
  flower: 'shield',
  star: 'medal',
  cat: 'tank',
  heart: 'sword',
};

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

  const fileSlug = STICKER_FILE_MAP[sticker.stickerId] ?? 'tank';
  const isCockpit = (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit';
  const baseTranslate = CSS.Translate.toString(transform);

  return (
    <div
      ref={setNodeRef}
      style={{
        position: 'absolute',
        left: sticker.x,
        top: sticker.y,
        zIndex: isDragging ? 95 : sticker.zIndex,
        transform: baseTranslate || undefined,
      }}
      className={`group select-none ${
        settings.boardLocked ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'
      }`}
    >
      <div
        {...(settings.boardLocked ? {} : attributes)}
        {...(settings.boardLocked ? {} : listeners)}
        title={t.stickers.names[sticker.stickerId]}
        className="relative w-12 h-12 flex items-center justify-center opacity-80 hover:opacity-100"
      >
        {isCockpit ? (
          <CockpitDecal
            kind={sticker.stickerId}
            className="w-10 h-10 drop-shadow-[0_0_8px_rgba(34,211,238,0.45)] pointer-events-none"
          />
        ) : (
          <img
            src={`./stickers/${fileSlug}.svg`}
            alt={t.stickers.names[sticker.stickerId]}
            draggable={false}
            style={{ imageRendering: 'pixelated' }}
            className="w-10 h-10 object-contain pointer-events-none"
          />
        )}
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
          className="absolute -top-1 -right-1 w-5 h-5 bg-[#252A33] border-2 border-black pixel-shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 hover:text-[#E04F44]"
        >
          <PixelCloseIcon className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};
