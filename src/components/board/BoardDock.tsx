import React, { useState } from 'react';
import {
  BellRing,
  Calendar,
  Clock3,
  ExternalLink,
  FolderGit2,
  Globe,
  LayoutGrid,
  ListTodo,
  Music,
  Palette,
  Plus,
  RotateCcw,
  Search,
  StickyNote,
  Trash2,
} from 'lucide-react';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { createId } from '@/utils/id';
import { NOTE_COLORS } from '@/utils/colors';

function renderShortcutIcon(iconName: string) {
  switch (iconName) {
    case 'search':
      return <Search className="w-3.5 h-3.5" />;
    case 'calendar':
      return <Calendar className="w-3.5 h-3.5" />;
    case 'github':
      return <FolderGit2 className="w-3.5 h-3.5" />;
    case 'music':
      return <Music className="w-3.5 h-3.5" />;
    default:
      return <Globe className="w-3.5 h-3.5" />;
  }
}

export const BoardDock: React.FC = () => {
  const { t, language } = useTranslation();
  const widgets = useBoardStore((s) => s.widgets);
  const settings = useBoardStore((s) => s.settings);
  const addNote = useBoardStore((s) => s.addNote);
  const toggleWidgetVisibility = useBoardStore((s) => s.toggleWidgetVisibility);
  const setSettingsOpen = useBoardStore((s) => s.setSettingsOpen);
  const resetAllLayouts = useBoardStore((s) => s.resetAllLayouts);
  const updateSettings = useBoardStore((s) => s.updateSettings);

  const [showWidgetsMenu, setShowWidgetsMenu] = useState(false);
  const [showShortcutsMenu, setShowShortcutsMenu] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const getWidgetIcon = (type: string) => {
    switch (type) {
      case 'clock':
        return <Clock3 className="w-3.5 h-3.5" />;
      case 'calendar':
        return <Calendar className="w-3.5 h-3.5" />;
      case 'todo':
        return <ListTodo className="w-3.5 h-3.5" />;
      case 'reminders':
        return <BellRing className="w-3.5 h-3.5" />;
      case 'notes-panel':
        return <StickyNote className="w-3.5 h-3.5" />;
      default:
        return <LayoutGrid className="w-3.5 h-3.5" />;
    }
  };

  const getWidgetLabel = (type: string) => {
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

  const handleAddShortcut = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newLabel.trim();
    const rawUrl = newUrl.trim();
    if (!label || !rawUrl) return;
    const url = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    updateSettings({
      shortcuts: [
        ...settings.shortcuts,
        {
          id: createId('sc'),
          label,
          url,
          icon: 'globe',
          color: 'blue',
        },
      ],
    });
    setNewLabel('');
    setNewUrl('');
  };

  const handleRemoveShortcut = (id: string) => {
    updateSettings({
      shortcuts: settings.shortcuts.filter((s) => s.id !== id),
    });
  };

  return (
    <nav
      aria-label="Board Dock"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[150] max-w-[96vw]"
    >
      {/* Popover: Widget Manager */}
      {showWidgetsMenu && (
        <div className="mb-2 p-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]/95 backdrop-blur-md shadow-xl flex flex-wrap gap-1.5 justify-center">
          {widgets.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => toggleWidgetVisibility(w.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                w.visible
                  ? 'bg-[var(--cdb-green)] border-[var(--cdb-brown)]/30 text-[var(--cdb-brown-dark)]'
                  : 'bg-[var(--cdb-cream)] border-[var(--cdb-border)] text-[var(--cdb-brown-muted)] opacity-75'
              }`}
            >
              {getWidgetIcon(w.type)}
              <span>{getWidgetLabel(w.type)}</span>
            </button>
          ))}
        </div>
      )}

      {/* Popover: Add Shortcut */}
      {showShortcutsMenu && (
        <div className="mb-2 p-3 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]/95 backdrop-blur-md shadow-xl w-80 max-w-[90vw] mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold">{t.dock.shortcuts}</span>
          </div>
          <div className="space-y-1 max-h-32 overflow-y-auto cute-scroll mb-2">
            {settings.shortcuts.map((sc) => (
              <div
                key={sc.id}
                className="flex items-center justify-between gap-2 px-2 py-1 rounded-xl bg-[var(--cdb-cream)] text-xs"
              >
                <a
                  href={sc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold truncate hover:underline"
                >
                  {renderShortcutIcon(sc.icon)}
                  <span className="truncate">{sc.label}</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => handleRemoveShortcut(sc.id)}
                  className="p-1 rounded-lg hover:bg-rose-500/15 text-rose-600"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
          <form onSubmit={handleAddShortcut} className="flex flex-col gap-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="text"
                placeholder={t.dock.shortcutName}
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="px-2 py-1 rounded-lg border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs outline-none"
              />
              <input
                type="text"
                placeholder="https://..."
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                className="px-2 py-1 rounded-lg border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs outline-none"
              />
            </div>
            <button
              type="submit"
              className="py-1 rounded-lg bg-[var(--cdb-blue)] text-xs font-extrabold"
            >
              + {t.dock.addShortcut}
            </button>
          </form>
        </div>
      )}

      {/* Main Dock Bar */}
      <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-full border border-[var(--cdb-border)] bg-[var(--cdb-white)]/90 backdrop-blur-md shadow-lg overflow-x-auto cute-scroll">
        {/* New Sticky Note */}
        <button
          type="button"
          onClick={() => addNote()}
          data-testid="dock-add-note"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--cdb-pink)] hover:brightness-95 text-xs font-extrabold text-[var(--cdb-brown-dark)] border border-[var(--cdb-border)] shrink-0 transition-transform active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{t.dock.addStickyNote}</span>
        </button>

        {/* Widget Visibility Toggle Drawer */}
        <button
          type="button"
          onClick={() => {
            setShowWidgetsMenu((v) => !v);
            setShowShortcutsMenu(false);
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-[var(--cdb-border)] shrink-0 transition-colors ${
            showWidgetsMenu ? 'bg-[var(--cdb-green)]' : 'bg-[var(--cdb-cream)] hover:brightness-95'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.dock.manageWidgets}</span>
        </button>

        {/* Quick Web Shortcuts */}
        <div className="hidden md:flex items-center gap-1 pl-1 border-l border-[var(--cdb-border)]">
          {settings.shortcuts.slice(0, 4).map((sc) => {
            const palette = NOTE_COLORS[sc.color] ?? NOTE_COLORS.blue;
            return (
              <a
                key={sc.id}
                href={sc.url}
                target="_blank"
                rel="noopener noreferrer"
                title={sc.label}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold border border-[var(--cdb-border)] hover:scale-105 transition-transform shrink-0"
                style={{
                  backgroundColor: settings.darkMode ? palette.bgDark : palette.bg,
                }}
              >
                {renderShortcutIcon(sc.icon)}
                <span>{sc.label}</span>
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setShowShortcutsMenu((v) => !v);
            setShowWidgetsMenu(false);
          }}
          title={t.dock.shortcuts}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold border border-[var(--cdb-border)] shrink-0 transition-colors ${
            showShortcutsMenu ? 'bg-[var(--cdb-blue)]' : 'bg-[var(--cdb-cream)] hover:brightness-95'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
        </button>

        {/* Language Quick Toggle */}
        <button
          type="button"
          onClick={() => updateSettings({ language: language === 'id' ? 'en' : 'id' })}
          title={t.settings.language}
          className="px-2.5 py-1.5 rounded-full text-[11px] font-extrabold bg-[var(--cdb-cream)] border border-[var(--cdb-border)] hover:brightness-95 shrink-0"
        >
          {language.toUpperCase()}
        </button>

        {/* Reset Layout */}
        <button
          type="button"
          onClick={() => resetAllLayouts()}
          title={t.dock.resetLayout}
          aria-label={t.dock.resetLayout}
          className="p-1.5 rounded-full bg-[var(--cdb-cream)] border border-[var(--cdb-border)] hover:bg-[var(--cdb-blue)]/60 shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Theme & Customize */}
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          data-testid="dock-open-settings"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--cdb-yellow)] hover:brightness-95 text-xs font-extrabold text-[var(--cdb-brown-dark)] border border-[var(--cdb-border)] shrink-0"
        >
          <Palette className="w-3.5 h-3.5" />
          <span>{t.dock.customizeTheme}</span>
        </button>
      </div>
    </nav>
  );
};
