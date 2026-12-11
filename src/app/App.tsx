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
    const themeClass = `board-theme-${cached?.boardTheme ?? 'cream-cork'}`;
    const darkClass = cached?.darkMode ? 'dark-board' : '';
    return (
      <div
        className={`w-screen h-screen flex items-center justify-center ${themeClass} ${darkClass}`}
      >
        <div className="px-6 py-3 rounded-full bg-[var(--cdb-white)]/90 border border-[var(--cdb-border)] shadow-md text-sm font-bold text-[var(--cdb-brown-dark)]">
          Cute Digital Board...
        </div>
      </div>
    );
  }

  return <DigitalBoard />;
};

export default App;
