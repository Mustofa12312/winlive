import React from 'react';
import {
  Eye,
  EyeOff,
  Globe,
  Moon,
  Palette,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import type { BoardThemeId, DecorationStyle, StickyNoteColor } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLORS, NOTE_COLOR_KEYS } from '@/utils/colors';

const BOARD_THEMES: { id: BoardThemeId; swatch: string; dark?: boolean }[] = [
  { id: 'cream-cork', swatch: '#FFF8EC' },
  { id: 'pastel-scrapbook', swatch: '#FCE5EE' },
  { id: 'notebook-grid', swatch: '#FFFDF7' },
  { id: 'matcha-desk', swatch: '#E9F2DE' },
  { id: 'cozy-night', swatch: '#2B231E', dark: true },
];

export const SettingsModal: React.FC = () => {
  const { t } = useTranslation();
  const isOpen = useBoardStore((s) => s.isSettingsOpen);
  const setSettingsOpen = useBoardStore((s) => s.setSettingsOpen);
  const settings = useBoardStore((s) => s.settings);
  const widgets = useBoardStore((s) => s.widgets);
  const updateSettings = useBoardStore((s) => s.updateSettings);
  const toggleWidgetVisibility = useBoardStore((s) => s.toggleWidgetVisibility);
  const resetAllLayouts = useBoardStore((s) => s.resetAllLayouts);
  const restoreSampleData = useBoardStore((s) => s.restoreSampleData);

  if (!isOpen) return null;

  const widgetLabel = (type: string) => {
    switch (type) {
      case 'clock':
        return t.widgets.clock;
      case 'calendar':
        return t.widgets.calendar;
      case 'todo':
        return t.widgets.todo;
      case 'reminders':
        return t.widgets.reminders;
      case 'notes-panel':
        return t.widgets.notesPanel;
      default:
        return type;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/35 backdrop-blur-xs p-4"
      onClick={() => setSettingsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.settings.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[86vh] rounded-3xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] text-[var(--cdb-brown-dark)] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[var(--cdb-cream)] border-b border-[var(--cdb-border)]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[var(--cdb-pink)] flex items-center justify-center border border-[var(--cdb-border)]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold leading-tight">
                {t.settings.title}
              </h2>
              <p className="text-xs text-[var(--cdb-brown-muted)]">{t.settings.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            aria-label={t.settings.close}
            className="p-2 rounded-full hover:bg-black/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto cute-scroll p-6 space-y-6 text-sm">
          {/* Board Themes */}
          <section>
            <h3 className="font-display font-semibold mb-2.5 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              {t.settings.boardTheme}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {BOARD_THEMES.map((theme) => {
                const active = settings.boardTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() =>
                      updateSettings({
                        boardTheme: theme.id,
                        darkMode: theme.id === 'cozy-night' ? true : false,
                      })
                    }
                    className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                      active
                        ? 'border-[var(--cdb-brown-dark)] ring-2 ring-[var(--cdb-pink)] bg-[var(--cdb-cream)]'
                        : 'border-[var(--cdb-border)] hover:bg-[var(--cdb-cream)]/60'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-xl border border-black/15 shrink-0"
                      style={{ backgroundColor: theme.swatch }}
                    />
                    <span className="text-xs font-bold leading-tight">
                      {t.settings.themes[theme.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Language & Profile */}
          <section className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-xs mb-1.5">{t.settings.userName}</label>
              <input
                type="text"
                value={settings.userName}
                maxLength={24}
                onChange={(e) => updateSettings({ userName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-sm font-semibold outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-xs mb-1.5 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                {t.settings.language}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['id', 'en'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => updateSettings({ language: lang })}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-colors ${
                      settings.language === lang
                        ? 'bg-[var(--cdb-blue)] border-[var(--cdb-brown-dark)]/40'
                        : 'bg-[var(--cdb-cream)] border-[var(--cdb-border)]'
                    }`}
                  >
                    {lang === 'id' ? 'Bahasa Indonesia' : 'English'}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Appearance Toggles */}
          <section className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
              className="flex items-center justify-between px-4 py-3 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
            >
              <span className="flex items-center gap-2 text-xs font-bold">
                {settings.darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                {t.settings.darkMode}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                  settings.darkMode
                    ? 'bg-indigo-500 text-white'
                    : 'bg-[var(--cdb-white)] border border-[var(--cdb-border)]'
                }`}
              >
                {settings.darkMode ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => updateSettings({ snapToGrid: !settings.snapToGrid })}
              className="flex items-center justify-between px-4 py-3 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
            >
              <span className="text-xs font-bold">{t.settings.snapToGrid}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                  settings.snapToGrid
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[var(--cdb-white)] border border-[var(--cdb-border)]'
                }`}
              >
                {settings.snapToGrid ? 'ON' : 'OFF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => updateSettings({ clock24h: !settings.clock24h })}
              className="flex items-center justify-between px-4 py-3 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
            >
              <span className="text-xs font-bold">{t.settings.clock24h}</span>
              <span className="text-xs font-extrabold">{settings.clock24h ? '24h' : '12h'}</span>
            </button>

            <button
              type="button"
              onClick={() => updateSettings({ showSeconds: !settings.showSeconds })}
              className="flex items-center justify-between px-4 py-3 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
            >
              <span className="text-xs font-bold">{t.settings.showSeconds}</span>
              <span className="text-xs font-extrabold">{settings.showSeconds ? 'ON' : 'OFF'}</span>
            </button>
          </section>

          {/* Opacity Slider & Decoration Style */}
          <section className="grid sm:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span>{t.settings.widgetOpacity}</span>
                <span>{settings.widgetOpacity}%</span>
              </div>
              <input
                type="range"
                min={65}
                max={100}
                step={1}
                value={settings.widgetOpacity}
                onChange={(e) => updateSettings({ widgetOpacity: Number(e.target.value) })}
                className="w-full accent-[var(--cdb-brown-dark)]"
              />
            </div>

            <div className="p-3.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]">
              <span className="block text-xs font-bold mb-2">{t.settings.decorations}</span>
              <div className="grid grid-cols-3 gap-1.5">
                {(['full', 'minimal', 'none'] as DecorationStyle[]).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() =>
                      updateSettings({
                        decorationStyle: style,
                        showDecorations: style !== 'none',
                      })
                    }
                    className={`py-1.5 rounded-xl text-[11px] font-bold border ${
                      settings.decorationStyle === style
                        ? 'bg-[var(--cdb-pink)] border-[var(--cdb-brown-dark)]/40'
                        : 'bg-[var(--cdb-white)] border-[var(--cdb-border)]'
                    }`}
                  >
                    {t.settings.decorationStyle[style]}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Default Sticky Note Color */}
          <section>
            <h3 className="text-xs font-bold mb-2">{t.settings.defaultNoteColor}</h3>
            <div className="flex flex-wrap gap-2">
              {NOTE_COLOR_KEYS.map((colorKey: StickyNoteColor) => (
                <button
                  key={colorKey}
                  type="button"
                  onClick={() => updateSettings({ defaultNoteColor: colorKey })}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${
                    settings.defaultNoteColor === colorKey
                      ? 'border-[var(--cdb-brown-dark)] ring-2 ring-[var(--cdb-pink)]'
                      : 'border-[var(--cdb-border)]'
                  }`}
                  style={{
                    backgroundColor: settings.darkMode
                      ? NOTE_COLORS[colorKey].bgDark
                      : NOTE_COLORS[colorKey].bg,
                  }}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/15"
                    style={{ backgroundColor: NOTE_COLORS[colorKey].dot }}
                  />
                  {t.notes.colorNames[colorKey]}
                </button>
              ))}
            </div>
          </section>

          {/* Widget Visibility */}
          <section>
            <h3 className="text-xs font-bold mb-2">{t.settings.widgetVisibility}</h3>
            <div className="grid sm:grid-cols-2 gap-2">
              {widgets.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => toggleWidgetVisibility(w.id)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition-colors ${
                    w.visible
                      ? 'bg-[var(--cdb-green)]/70 border-[var(--cdb-border)]'
                      : 'bg-[var(--cdb-cream)]/60 border-[var(--cdb-border)] opacity-70'
                  }`}
                >
                  <span>{widgetLabel(w.type)}</span>
                  {w.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </section>

          {/* Reset Actions */}
          <section className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--cdb-border)]">
            <button
              type="button"
              onClick={() => resetAllLayouts()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--cdb-blue)] hover:brightness-95 text-xs font-extrabold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.settings.resetAllLayout}
            </button>
            <button
              type="button"
              onClick={() => void restoreSampleData()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)] hover:bg-[var(--cdb-pink)]/60 text-xs font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {t.settings.resetSampleData}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
