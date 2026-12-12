import type { BoardThemeId, FontPresetId, Language, PetType, UiStyleId } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';

const UI_STYLE_ORDER: UiStyleId[] = ['sci-fi-cockpit', 'tactical-pixel'];

const BOARD_THEME_ORDER: BoardThemeId[] = [
  'tactical-charcoal',
  'olive-bunker',
  'steel-command',
  'amber-crt',
  'stealth-obsidian',
];

const FONT_PRESET_ORDER: FontPresetId[] = [
  'tactical-cyber',
  'modern-pixel',
  'sleek-terminal',
];

const PET_TYPE_ORDER: PetType[] = ['dog', 'drone', 'cat', 'mech'];

const LANGUAGE_ORDER: Language[] = ['id', 'en'];

declare global {
  interface Window {
    livelyPropertyListener?: (name: string, val: unknown) => void;
  }
}

export function applyLivelyProperty(name: string, val: unknown): void {
  const store = useBoardStore.getState();

  switch (name) {
    case 'uiStyle': {
      const index = typeof val === 'number' ? val : Number(val);
      const style = UI_STYLE_ORDER[index];
      if (style) {
        store.updateSettings({ uiStyle: style });
      }
      break;
    }
    case 'boardTheme': {
      const index = typeof val === 'number' ? val : Number(val);
      const theme = BOARD_THEME_ORDER[index];
      if (theme) {
        store.updateSettings({
          boardTheme: theme,
          darkMode: true,
        });
      }
      break;
    }
    case 'fontPreset': {
      const index = typeof val === 'number' ? val : Number(val);
      const preset = FONT_PRESET_ORDER[index];
      if (preset) {
        store.updateSettings({ fontPreset: preset });
      }
      break;
    }
    case 'showPet': {
      store.updatePet({ enabled: Boolean(val) });
      break;
    }
    case 'petType': {
      const index = typeof val === 'number' ? val : Number(val);
      const petType = PET_TYPE_ORDER[index];
      if (petType) {
        store.updatePet({ type: petType });
      }
      break;
    }
    case 'darkMode': {
      store.updateSettings({ darkMode: true });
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
    case 'lowPowerMode': {
      store.updateSettings({ lowPowerMode: Boolean(val) });
      break;
    }
    case 'widgetOpacity': {
      const num = typeof val === 'number' ? val : Number(val);
      if (!Number.isNaN(num)) {
        store.updateSettings({ widgetOpacity: Math.max(75, Math.min(100, num)) });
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
