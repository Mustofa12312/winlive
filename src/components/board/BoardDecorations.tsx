import React from 'react';
import { useBoardStore } from '@/stores/useBoardStore';

export const BoardDecorations: React.FC = () => {
  const settings = useBoardStore((s) => s.settings);

  const bgOverlayUrl =
    settings.customBackgroundId &&
    (settings.customBackgroundId === 'tactical-scanlines' ||
      settings.customBackgroundId === 'radar-grid')
      ? `./backgrounds/${settings.customBackgroundId}.svg`
      : null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-[1]">
      {bgOverlayUrl && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("${bgOverlayUrl}")`,
            backgroundRepeat: 'repeat',
            opacity: 0.45,
          }}
        />
      )}

      {settings.snapToGrid && !settings.boardLocked && (
        <div className="absolute inset-0 snap-grid-overlay opacity-75" />
      )}
    </div>
  );
};
