import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  BellRing,
  Calendar,
  Clock3,
  ExternalLink,
  Eye,
  EyeOff,
  FolderGit2,
  Globe,
  Kanban,
  LayoutGrid,
  ListTodo,
  Lock,
  Music,
  Palette,
  PenTool,
  Plus,
  Rocket,
  RotateCcw,
  Search,
  Sparkles,
  StickyNote,
  Trash2,
  Unlock,
} from 'lucide-react';
import type { StickerKind } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { createId } from '@/utils/id';
import { NOTE_COLORS } from '@/utils/colors';

const STICKER_KINDS: StickerKind[] = [
  'cloud',
  'matcha',
  'flower',
  'star',
  'cat',
  'heart',
];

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
  const addSticker = useBoardStore((s) => s.addSticker);
  const toggleWidgetVisibility = useBoardStore((s) => s.toggleWidgetVisibility);
  const setSettingsOpen = useBoardStore((s) => s.setSettingsOpen);
  const resetAllLayouts = useBoardStore((s) => s.resetAllLayouts);
  const updateSettings = useBoardStore((s) => s.updateSettings);

  const [openMenu, setOpenMenu] = useState<'widgets' | 'stickers' | 'shortcuts' | null>(null);
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (settings.cleanWallpaperMode) {
    return (
      <button
        type="button"
        onClick={() => updateSettings({ cleanWallpaperMode: false })}
        title={t.dock.exitCleanMode}
        aria-label={t.dock.exitCleanMode}
        className="fixed bottom-3 right-3 z-[150] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--cdb-border)] bg-[var(--cdb-white)]/80 backdrop-blur-md shadow-md text-xs font-bold opacity-70 hover:opacity-100 transition-opacity"
      >
        <Eye className="w-3.5 h-3.5" />
        <span>{t.dock.exitCleanMode}</span>
      </button>
    );
  }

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
      case 'kanban':
        return <Kanban className="w-3.5 h-3.5" />;
      case 'whiteboard':
        return <PenTool className="w-3.5 h-3.5" />;
      case 'launcher':
        return <Rocket className="w-3.5 h-3.5" />;
      case 'system-monitor':
        return <Activity className="w-3.5 h-3.5" />;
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
      case 'kanban':
        return t.widgets.kanban;
      case 'whiteboard':
        return t.widgets.whiteboard;
      case 'launcher':
        return t.widgets.launcher;
      case 'system-monitor':
        return t.widgets.systemMonitor;
      default:
        return type;
    }
  };

  const handleAddShortcut = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newLabel.trim();
    const rawUrl = newUrl.trim();
    if (!label || !rawUrl) return;
    const url = /^[a-z][a-z0-9+.-]*:/i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    updateSettings({
      shortcuts: [
        ...settings.shortcuts,
        {
          id: createId('sc'),
          label,
          url,
          icon: 'globe',
          color: 'blue',
          kind: url.startsWith('http') ? 'web' : 'protocol',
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
      ref={navRef}
      aria-label="Board Dock"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[150] max-w-[96vw]"
    >
      <AnimatePresence>
        {openMenu === 'widgets' && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="mb-2 p-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]/95 backdrop-blur-md shadow-xl flex flex-wrap gap-1.5 justify-center max-w-xl"
          >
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
          </motion.div>
        )}

        {openMenu === 'stickers' && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="mb-2 p-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]/95 backdrop-blur-md shadow-xl flex flex-wrap gap-2 justify-center"
          >
            {STICKER_KINDS.map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => {
                  addSticker(kind);
                  setOpenMenu(null);
                }}
                className="flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[var(--cdb-cream)] hover:bg-[var(--cdb-pink)]/60 border border-[var(--cdb-border)] transition-colors"
              >
                <img
                  src={`./stickers/${kind}.svg`}
                  alt={t.stickers.names[kind]}
                  className="w-8 h-8 object-contain"
                />
                <span className="text-[10px] font-bold">{t.stickers.names[kind]}</span>
              </button>
            ))}
          </motion.div>
        )}

        {openMenu === 'shortcuts' && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="mb-2 p-3 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]/95 backdrop-blur-md shadow-xl w-80 max-w-[90vw] mx-auto"
          >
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
                    target={sc.url.startsWith('http') ? '_blank' : undefined}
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Dock Bar */}
      <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-full border border-[var(--cdb-border)] bg-[var(--cdb-white)]/92 backdrop-blur-md shadow-lg overflow-x-auto cute-scroll">
        <button
          type="button"
          onClick={() => addNote()}
          data-testid="dock-add-note"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--cdb-pink)] hover:brightness-95 text-xs font-extrabold text-[var(--cdb-brown-dark)] border border-[var(--cdb-border)] shrink-0 transition-transform active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{t.dock.addStickyNote}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpenMenu((m) => (m === 'widgets' ? null : 'widgets'))}
          data-testid="dock-manage-widgets"
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-[var(--cdb-border)] shrink-0 transition-colors ${
            openMenu === 'widgets'
              ? 'bg-[var(--cdb-green)]'
              : 'bg-[var(--cdb-cream)] hover:brightness-95'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.dock.manageWidgets}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpenMenu((m) => (m === 'stickers' ? null : 'stickers'))}
          title={t.dock.addStickers}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold border border-[var(--cdb-border)] shrink-0 transition-colors ${
            openMenu === 'stickers'
              ? 'bg-[var(--cdb-pink)]'
              : 'bg-[var(--cdb-cream)] hover:brightness-95'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">{t.dock.addStickers}</span>
        </button>

        {/* Quick Web Shortcuts */}
        <div className="hidden xl:flex items-center gap-1 pl-1 border-l border-[var(--cdb-border)]">
          {settings.shortcuts.slice(0, 3).map((sc) => {
            const palette = NOTE_COLORS[sc.color] ?? NOTE_COLORS.blue;
            return (
              <a
                key={sc.id}
                href={sc.url}
                target={sc.url.startsWith('http') ? '_blank' : undefined}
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
          onClick={() => setOpenMenu((m) => (m === 'shortcuts' ? null : 'shortcuts'))}
          title={t.dock.shortcuts}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold border border-[var(--cdb-border)] shrink-0 transition-colors ${
            openMenu === 'shortcuts'
              ? 'bg-[var(--cdb-blue)]'
              : 'bg-[var(--cdb-cream)] hover:brightness-95'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
        </button>

        {/* Lock / Unlock Board */}
        <button
          type="button"
          onClick={() => updateSettings({ boardLocked: !settings.boardLocked })}
          data-testid="dock-lock-board"
          title={settings.boardLocked ? t.dock.unlockBoard : t.dock.lockBoard}
          aria-label={settings.boardLocked ? t.dock.unlockBoard : t.dock.lockBoard}
          className={`p-1.5 rounded-full border border-[var(--cdb-border)] shrink-0 transition-colors ${
            settings.boardLocked
              ? 'bg-amber-200 text-amber-950'
              : 'bg-[var(--cdb-cream)] hover:brightness-95'
          }`}
        >
          {settings.boardLocked ? (
            <Lock className="w-3.5 h-3.5" />
          ) : (
            <Unlock className="w-3.5 h-3.5" />
          )}
        </button>

        {/* Clean Wallpaper Mode */}
        <button
          type="button"
          onClick={() => updateSettings({ cleanWallpaperMode: true })}
          title={t.dock.cleanMode}
          aria-label={t.dock.cleanMode}
          className="p-1.5 rounded-full bg-[var(--cdb-cream)] border border-[var(--cdb-border)] hover:brightness-95 shrink-0"
        >
          <EyeOff className="w-3.5 h-3.5" />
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
