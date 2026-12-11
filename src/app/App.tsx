import React, { useEffect } from 'react';
import { useBoardStore } from '@/stores/useBoardStore';
import { useViewportSync } from '@/hooks/useWindowSize';
import { registerLivelyBridge } from '@/services/lively/livelyBridge';
import { readCachedThemeFromLocalStorage } from '@/services/storage/db';
import { DigitalBoard } from '@/components/board/DigitalBoard';

export const App: React.FC = () => {
  const hydrated = useBoardStore((s) => s.hydrated);
  const hydrate = useBoardStore((s) => s.hydrate);

  useViewportSync();

  useEffect(() => {
    void hydrate(window.innerWidth, window.innerHeight);
    const cleanupLively = registerLivelyBridge();
    return () => {
      cleanupLively();
    };
  }, [hydrate]);

  if (!hydrated) {
    const cached = readCachedThemeFromLocalStorage();
    const themeClass = `board-theme-${cached?.boardTheme ?? 'tactical-charcoal'}`;
    const fontClass = `font-preset-${cached?.fontPreset ?? 'tactical-cyber'}`;
    return (
      <div className={`w-screen h-screen flex items-center justify-center ${themeClass} ${fontClass}`}>
        <div className="pixel-window px-6 py-3 bg-[#252A33] border-2 border-black font-label text-[12px] text-[#E09F3E]">
          BOOTING TACTICAL PIXEL HUD...
        </div>
      </div>
    );
  }

  return <DigitalBoard />;
};

export default App;
