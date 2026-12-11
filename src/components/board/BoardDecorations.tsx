import React from 'react';
import { useBoardStore } from '@/stores/useBoardStore';

export const BoardDecorations: React.FC = () => {
  const settings = useBoardStore((s) => s.settings);

  const bgOverlayUrl =
    settings.customBackgroundId && settings.customBackgroundId !== 'none'
      ? `./backgrounds/${settings.customBackgroundId}.svg`
      : null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-[1]">
      {bgOverlayUrl && (
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            backgroundImage: `url("${bgOverlayUrl}")`,
            backgroundRepeat:
              settings.customBackgroundId === 'gingham-cream' ? 'repeat' : 'no-repeat',
            backgroundSize:
              settings.customBackgroundId === 'gingham-cream' ? '80px 80px' : 'cover',
            opacity: settings.darkMode ? 0.14 : 0.55,
          }}
        />
      )}

      {settings.snapToGrid && !settings.boardLocked && (
        <div className="absolute inset-0 snap-grid-overlay opacity-60" />
      )}

      {settings.showDecorations &&
        settings.decorationStyle !== 'none' &&
        settings.boardTheme === 'cream-cork' && (
          <div
            className={`absolute inset-2 rounded-[28px] border-4 ${
              settings.darkMode
                ? 'border-[#7C634E]/35 shadow-[inset_0_0_40px_rgba(0,0,0,0.3)]'
                : 'border-[#DFC7A7]/45 shadow-[inset_0_0_40px_rgba(128,107,87,0.08)]'
            }`}
          />
        )}
    </div>
  );
};
