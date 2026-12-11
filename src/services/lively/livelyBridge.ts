import type { BoardThemeId, Language } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';

const BOARD_THEME_ORDER: BoardThemeId[] = [
  'cream-cork',
  'pastel-scrapbook',
  'notebook-grid',
  'matcha-desk',
  'cozy-night',
];

const LANGUAGE_ORDER: Language[] = ['id', 'en'];

declare global {
  interface Window {
    livelyPropertyListener?: (name: string, val: unknown) => void;
  }
}

export function applyLivelyProperty(name: string, val: unknown): void {
  const store = useBoardStore.getState();

  switch (name) {
    case 'boardTheme': {
      const index = typeof val === 'number' ? val : Number(val);
      const theme = BOARD_THEME_ORDER[index];
      if (theme) {
        store.updateSettings({
          boardTheme: theme,
          darkMode: theme === 'cozy-night' ? true : store.settings.darkMode,
        });
      }
      break;
    }
    case 'darkMode': {
      store.updateSettings({ darkMode: Boolean(val) });
      break;
    }
    case 'userName': {
      if (typeof val === 'string' && val.trim().length > 0) {
        store.updateSettings({ userName: val.trim() });
      }
      break;
    }
    case 'weatherCity': {
      if (typeof val === 'string' && val.trim().length > 0) {
        store.updateSettings({ weatherCity: val.trim() });
      }
      break;
    }
    case 'clock24h': {
      store.updateSettings({ clock24h: Boolean(val) });
      break;
    }
    case 'showDecorations': {
      store.updateSettings({ showDecorations: Boolean(val) });
      break;
    }
    case 'boardLocked': {
      store.updateSettings({ boardLocked: Boolean(val) });
      break;
    }
    case 'widgetOpacity': {
      const num = typeof val === 'number' ? val : Number(val);
      if (!Number.isNaN(num)) {
        store.updateSettings({ widgetOpacity: Math.max(65, Math.min(100, num)) });
      }
      break;
    }
    case 'language': {
      const idx = typeof val === 'number' ? val : Number(val);
      const lang = LANGUAGE_ORDER[idx];
      if (lang) {
        store.updateSettings({ language: lang });
      }
      break;
    }
    case 'resetLayout': {
      store.resetAllLayouts();
      break;
    }
    default:
      break;
  }
}

export function registerLivelyBridge(): () => void {
  window.livelyPropertyListener = (name: string, val: unknown) => {
    applyLivelyProperty(name, val);
  };

  return () => {
    if (window.livelyPropertyListener) {
      delete window.livelyPropertyListener;
    }
  };
}
