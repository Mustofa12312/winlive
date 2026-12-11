import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CloudSun,
  Download,
  Eye,
  EyeOff,
  Globe,
  HardDriveDownload,
  Lock,
  Moon,
  Palette,
  Plug,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import type { BoardThemeId, DecorationStyle, StickyNoteColor } from '@/types';
import { useBoardStore, type BoardBackupPayload } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLORS, NOTE_COLOR_KEYS } from '@/utils/colors';
import { formatISODate } from '@/utils/date';

const BOARD_THEMES: { id: BoardThemeId; swatch: string }[] = [
  { id: 'cream-cork', swatch: '#FFF8EC' },
  { id: 'pastel-scrapbook', swatch: '#FCE5EE' },
  { id: 'notebook-grid', swatch: '#FFFDF7' },
  { id: 'matcha-desk', swatch: '#E9F2DE' },
  { id: 'cozy-night', swatch: '#2B231E' },
];

type SettingsTab = 'appearance' | 'widgets' | 'backup' | 'integrations';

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
  const exportBackup = useBoardStore((s) => s.exportBackup);
  const importBackup = useBoardStore((s) => s.importBackup);

  const [activeTab, setActiveTab] = useState<SettingsTab>('appearance');
  const [backupMessage, setBackupMessage] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [googleClientDraft, setGoogleClientDraft] = useState(
    settings.integrations.googleClientId
  );
  const [githubDraft, setGithubDraft] = useState(settings.integrations.githubUsername);
  const [companionDraft, setCompanionDraft] = useState(
    settings.integrations.companionUrl
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setGoogleClientDraft(settings.integrations.googleClientId);
    setGithubDraft(settings.integrations.githubUsername);
    setCompanionDraft(settings.integrations.companionUrl);
  }, [settings.integrations]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, setSettingsOpen]);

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

  const handleExport = () => {
    const payload = exportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cute-digital-board-backup-${formatISODate(new Date())}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as BoardBackupPayload;
      await importBackup(parsed);
      setBackupMessage({ type: 'ok', text: t.settings.backupSuccess });
    } catch {
      setBackupMessage({ type: 'err', text: t.settings.backupError });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/35 backdrop-blur-xs p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.18 }}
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

            {/* Tabs */}
            <div className="flex items-center gap-1.5 px-6 pt-3 pb-2 border-b border-[var(--cdb-border)] bg-[var(--cdb-cream)]/50 overflow-x-auto">
              {(
                [
                  { id: 'appearance', label: t.settings.tabAppearance },
                  { id: 'widgets', label: t.settings.tabWidgets },
                  { id: 'backup', label: t.settings.tabBackup },
                  { id: 'integrations', label: t.settings.tabIntegrations },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors border ${
                    activeTab === tab.id
                      ? 'bg-[var(--cdb-pink)] border-[var(--cdb-brown-dark)]/30 text-[var(--cdb-brown-dark)]'
                      : 'bg-[var(--cdb-white)] border-[var(--cdb-border)] text-[var(--cdb-brown-muted)] hover:text-[var(--cdb-brown-dark)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto cute-scroll p-6 space-y-5 text-sm">
              {activeTab === 'appearance' && (
                <>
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
                                darkMode: theme.id === 'cozy-night' ? true : settings.darkMode,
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

                  {/* Custom Background Overlay */}
                  <section>
                    <h3 className="text-xs font-bold mb-2">{t.settings.customBackground}</h3>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'none', label: t.settings.bgNone },
                          { id: 'pastel-waves', label: t.settings.bgWaves },
                          { id: 'gingham-cream', label: t.settings.bgGingham },
                        ] as const
                      ).map((bg) => (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => updateSettings({ customBackgroundId: bg.id })}
                          className={`py-2 px-3 rounded-xl border text-xs font-bold ${
                            (settings.customBackgroundId ?? 'none') === bg.id
                              ? 'bg-[var(--cdb-blue)] border-[var(--cdb-brown-dark)]/40'
                              : 'bg-[var(--cdb-cream)] border-[var(--cdb-border)]'
                          }`}
                        >
                          {bg.label}
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Name, Language & Weather City */}
                  <section className="grid sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold text-xs mb-1.5">
                        {t.settings.userName}
                      </label>
                      <input
                        type="text"
                        value={settings.userName}
                        maxLength={24}
                        onChange={(e) => updateSettings({ userName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs font-semibold outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-xs mb-1.5 flex items-center gap-1">
                        <CloudSun className="w-3.5 h-3.5" />
                        {t.settings.weatherCity}
                      </label>
                      <input
                        type="text"
                        value={settings.weatherCity}
                        maxLength={40}
                        onChange={(e) => updateSettings({ weatherCity: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs font-semibold outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-xs mb-1.5 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5" />
                        {t.settings.language}
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(['id', 'en'] as const).map((lang) => (
                          <button
                            key={lang}
                            type="button"
                            onClick={() => updateSettings({ language: lang })}
                            className={`py-2 px-2 rounded-xl border text-xs font-bold transition-colors ${
                              settings.language === lang
                                ? 'bg-[var(--cdb-blue)] border-[var(--cdb-brown-dark)]/40'
                                : 'bg-[var(--cdb-cream)] border-[var(--cdb-border)]'
                            }`}
                          >
                            {lang === 'id' ? 'Indonesia' : 'English'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Appearance Toggles */}
                  <section className="grid sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => updateSettings({ darkMode: !settings.darkMode })}
                      className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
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
                      onClick={() => updateSettings({ weatherEnabled: !settings.weatherEnabled })}
                      className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
                    >
                      <span className="text-xs font-bold">{t.settings.weatherEnabled}</span>
                      <span className="text-xs font-extrabold">
                        {settings.weatherEnabled ? 'ON' : 'OFF'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateSettings({ snapToGrid: !settings.snapToGrid })}
                      className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
                    >
                      <span className="text-xs font-bold">{t.settings.snapToGrid}</span>
                      <span className="text-xs font-extrabold">
                        {settings.snapToGrid ? 'ON' : 'OFF'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateSettings({ boardLocked: !settings.boardLocked })}
                      className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
                    >
                      <span className="flex items-center gap-1.5 text-xs font-bold">
                        <Lock className="w-3.5 h-3.5" />
                        {t.settings.boardLocked}
                      </span>
                      <span className="text-xs font-extrabold">
                        {settings.boardLocked ? 'ON' : 'OFF'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateSettings({ clock24h: !settings.clock24h })}
                      className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
                    >
                      <span className="text-xs font-bold">{t.settings.clock24h}</span>
                      <span className="text-xs font-extrabold">
                        {settings.clock24h ? '24h' : '12h'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateSettings({ showSeconds: !settings.showSeconds })}
                      className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]"
                    >
                      <span className="text-xs font-bold">{t.settings.showSeconds}</span>
                      <span className="text-xs font-extrabold">
                        {settings.showSeconds ? 'ON' : 'OFF'}
                      </span>
                    </button>
                  </section>

                  {/* Opacity & Decorations */}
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
                      <span className="block text-xs font-bold mb-2">
                        {t.settings.decorations}
                      </span>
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
                </>
              )}

              {activeTab === 'widgets' && (
                <section className="space-y-4">
                  <h3 className="text-xs font-bold">{t.settings.widgetVisibility}</h3>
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
                  <div className="pt-2 border-t border-[var(--cdb-border)]">
                    <button
                      type="button"
                      onClick={() => resetAllLayouts()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--cdb-blue)] hover:brightness-95 text-xs font-extrabold"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {t.settings.resetAllLayout}
                    </button>
                  </div>
                </section>
              )}

              {activeTab === 'backup' && (
                <section className="space-y-4">
                  <div className="p-4 rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] space-y-3">
                    <div className="flex items-center gap-2 font-bold text-xs">
                      <HardDriveDownload className="w-4 h-4" />
                      <span>Local-First IndexedDB Backup</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleExport}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--cdb-green)] hover:brightness-95 text-xs font-extrabold border border-[var(--cdb-border)]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {t.settings.exportBackup}
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--cdb-blue)] hover:brightness-95 text-xs font-extrabold border border-[var(--cdb-border)]"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        {t.settings.importBackup}
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="application/json,.json"
                        onChange={(e) => void handleImportFile(e)}
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => void restoreSampleData()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--cdb-white)] border border-[var(--cdb-border)] hover:bg-[var(--cdb-pink)]/60 text-xs font-bold"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        {t.settings.resetSampleData}
                      </button>
                    </div>
                    {backupMessage && (
                      <p
                        className={`text-xs font-bold ${
                          backupMessage.type === 'ok' ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {backupMessage.text}
                      </p>
                    )}
                  </div>
                </section>
              )}

              {activeTab === 'integrations' && (
                <section className="space-y-4">
                  <div className="flex items-start gap-2 p-3 rounded-2xl bg-[var(--cdb-yellow)]/65 border border-[var(--cdb-border)] text-xs">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{t.settings.integrationSecurityNote}</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {t.settings.googleClientId}
                      </label>
                      <input
                        type="text"
                        placeholder="1234567890-abc.apps.googleusercontent.com"
                        value={googleClientDraft}
                        onChange={(e) => setGoogleClientDraft(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {t.settings.githubUsername}
                      </label>
                      <input
                        type="text"
                        placeholder="octocat"
                        value={githubDraft}
                        onChange={(e) => setGithubDraft(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {t.settings.companionUrl}
                      </label>
                      <input
                        type="text"
                        placeholder="http://localhost:4820"
                        value={companionDraft}
                        onChange={(e) => setCompanionDraft(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateSettings({
                          integrations: {
                            ...settings.integrations,
                            googleClientId: googleClientDraft.trim(),
                            githubUsername: githubDraft.trim(),
                            companionUrl: companionDraft.trim() || 'http://localhost:4820',
                          },
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--cdb-green)] border border-[var(--cdb-border)] text-xs font-extrabold"
                    >
                      <Plug className="w-3.5 h-3.5" />
                      {t.settings.connectDemo}
                    </button>
                  </div>
                </section>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
