import React, { useEffect, useRef, useState } from 'react';
import type {
  BoardThemeId,
  DecorationStyle,
  FontPresetId,
  PetMode,
  PetType,
  StickyNoteColor,
  UiStyleId,
} from '@/types';
import { PetSprite } from '@/modules/pet/PetSprites';
import { useBoardStore, type BoardBackupPayload } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLOR_KEYS, getNoteColors } from '@/utils/colors';
import { formatISODate } from '@/utils/date';
import {
  buildGoogleOAuthPkceUrl,
  fetchCompanionMetrics,
  fetchGitHubSnapshot,
  parseIcsCalendar,
  pingCompanionBridge,
  resizeImageToDataUrl,
} from '@/services/sync/integrationService';
import {
  clearGoogleSessionToken,
  getGoogleSessionToken,
  setGoogleSessionToken,
  syncGoogleWorkspace,
} from '@/services/google/googleService';
import {
  PixelCloseIcon,
  PixelDownloadIcon,
  PixelEyeIcon,
  PixelEyeOffIcon,
  PixelImageIcon,
  PixelLockIcon,
  PixelPaletteIcon,
  PixelResetIcon,
  PixelShieldIcon,
  PixelTrashIcon,
  PixelUploadIcon,
} from '@/components/ui/PixelIcons';

const UI_STYLES: { id: UiStyleId; primary: string; secondary: string }[] = [
  { id: 'sci-fi-cockpit', primary: '#22D3EE', secondary: '#F59E0B' },
  { id: 'tactical-pixel', primary: '#D9531E', secondary: '#4A5D23' },
];

const BOARD_THEMES: { id: BoardThemeId; pixelSwatch: string; cockpitSwatch: string }[] = [
  { id: 'tactical-charcoal', pixelSwatch: '#121417', cockpitSwatch: '#06B6D4' },
  { id: 'olive-bunker', pixelSwatch: '#2D3A14', cockpitSwatch: '#10B981' },
  { id: 'steel-command', pixelSwatch: '#2B4C7E', cockpitSwatch: '#38BDF8' },
  { id: 'amber-crt', pixelSwatch: '#822700', cockpitSwatch: '#F59E0B' },
  { id: 'stealth-obsidian', pixelSwatch: '#0A0C0E', cockpitSwatch: '#334155' },
];

const FONT_PRESETS: { id: FontPresetId; sampleFont: string }[] = [
  { id: 'tactical-cyber', sampleFont: '"Chakra Petch", sans-serif' },
  { id: 'modern-pixel', sampleFont: '"Pixelify Sans", monospace' },
  { id: 'sleek-terminal', sampleFont: '"Oxanium", sans-serif' },
];

type SettingsTab = 'appearance' | 'widgets' | 'backup' | 'integrations';

export const SettingsModal: React.FC = () => {
  const { t } = useTranslation();
  const isOpen = useBoardStore((s) => s.isSettingsOpen);
  const setSettingsOpen = useBoardStore((s) => s.setSettingsOpen);
  const settings = useBoardStore((s) => s.settings);
  const widgets = useBoardStore((s) => s.widgets);
  const updateSettings = useBoardStore((s) => s.updateSettings);
  const updatePet = useBoardStore((s) => s.updatePet);
  const toggleWidgetVisibility = useBoardStore((s) => s.toggleWidgetVisibility);
  const resetAllLayouts = useBoardStore((s) => s.resetAllLayouts);
  const restoreSampleData = useBoardStore((s) => s.restoreSampleData);
  const exportBackup = useBoardStore((s) => s.exportBackup);
  const importBackup = useBoardStore((s) => s.importBackup);
  const importCalendarEvents = useBoardStore((s) => s.importCalendarEvents);
  const setCompanionConnected = useBoardStore((s) => s.setCompanionConnected);
  const setCompanionMetrics = useBoardStore((s) => s.setCompanionMetrics);
  const setGitHubTelemetry = useBoardStore((s) => s.setGitHubTelemetry);
  const googleWorkspace = useBoardStore((s) => s.googleWorkspace);
  const setGoogleWorkspace = useBoardStore((s) => s.setGoogleWorkspace);
  const disconnectGoogle = useBoardStore((s) => s.disconnectGoogle);

  const [activeTab, setActiveTab] = useState<SettingsTab>('appearance');
  const [confirmResetSample, setConfirmResetSample] = useState(false);
  const [backupMessage, setBackupMessage] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [integrationMessage, setIntegrationMessage] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [syncingIntegration, setSyncingIntegration] = useState(false);
  const [notifPerm, setNotifPerm] = useState<string>(() =>
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );
  const [googleClientDraft, setGoogleClientDraft] = useState(
    settings.integrations.googleClientId
  );
  const [googleTokenDraft, setGoogleTokenDraft] = useState(() => getGoogleSessionToken());
  const [githubDraft, setGithubDraft] = useState(settings.integrations.githubUsername);
  const [companionDraft, setCompanionDraft] = useState(
    settings.integrations.companionUrl
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const wallpaperInputRef = useRef<HTMLInputElement>(null);
  const icsInputRef = useRef<HTMLInputElement>(null);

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
    link.download = `tactical-pixel-hud-backup-${formatISODate(new Date())}.json`;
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

  const handleWallpaperUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      updateSettings({ customWallpaperDataUrl: dataUrl });
    } finally {
      e.target.value = '';
    }
  };

  const handleImportIcsFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseIcsCalendar(text);
      if (parsed.length === 0) {
        setBackupMessage({ type: 'err', text: t.settings.backupError });
      } else {
        const addedCount = importCalendarEvents(parsed);
        setBackupMessage({
          type: 'ok',
          text: t.settings.icsImportedCount.replace('{n}', String(addedCount)),
        });
      }
    } catch {
      setBackupMessage({ type: 'err', text: t.settings.backupError });
    } finally {
      e.target.value = '';
    }
  };

  const saveAndSyncIntegrations = async (runSyncTest: boolean) => {
    const cleanGoogle = googleClientDraft.trim();
    const cleanToken = googleTokenDraft.trim();
    const cleanGh = githubDraft.trim();
    const cleanCompanion = companionDraft.trim() || 'http://localhost:4820';

    if (cleanToken) setGoogleSessionToken(cleanToken);

    updateSettings({
      integrations: {
        ...settings.integrations,
        googleClientId: cleanGoogle,
        githubUsername: cleanGh,
        companionUrl: cleanCompanion,
      },
    });

    if (!runSyncTest) return;
    setSyncingIntegration(true);
    setIntegrationMessage(null);
    let anySuccess = false;

    if (cleanGh) {
      const snap = await fetchGitHubSnapshot(cleanGh, true);
      if (snap) {
        setGitHubTelemetry(snap);
        anySuccess = true;
      }
    }

    if (cleanToken) {
      try {
        const ws = await syncGoogleWorkspace(cleanToken);
        importCalendarEvents(ws.events);
        setGoogleWorkspace(ws.snapshot);
        updateSettings({
          integrations: {
            ...settings.integrations,
            googleClientId: cleanGoogle,
            googleConnected: true,
            googleAccountEmail: ws.snapshot.email,
            githubUsername: cleanGh,
            companionUrl: cleanCompanion,
          },
        });
        anySuccess = true;
      } catch {
        // Token expired or blocked
      }
    }

    const compOk = await pingCompanionBridge(cleanCompanion);
    setCompanionConnected(compOk);
    if (compOk) {
      const metrics = await fetchCompanionMetrics(cleanCompanion);
      setCompanionMetrics(metrics);
      anySuccess = true;
    } else {
      setCompanionMetrics(null);
    }

    setSyncingIntegration(false);
    setIntegrationMessage({
      type: anySuccess ? 'ok' : 'err',
      text: anySuccess ? t.settings.syncSuccess : t.settings.syncFailed,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-4"
      onClick={() => setSettingsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.settings.title}
        onClick={(e) => e.stopPropagation()}
        className="pixel-window w-full max-w-2xl max-h-[86vh] border-2 border-black bg-[#252A33] text-[#E2E6EC] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#2F3642] border-b-2 border-black">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#E09F3E] border-2 border-black flex items-center justify-center">
              <PixelPaletteIcon className="w-4 h-4 text-[#121417]" />
            </div>
            <div>
              <h2 className="font-headline text-[15px] text-[#E2E6EC]">
                {t.settings.title}
              </h2>
              <p className="font-body text-[13px] text-[#9BA3B0] leading-tight mt-0.5">
                {t.settings.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            aria-label={t.settings.close}
            className="pixel-bevel-btn p-1.5 bg-[#1E2229] border-2 border-black text-[#E2E6EC] hover:text-[#E04F44]"
          >
            <PixelCloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 px-4 pt-3 pb-2 border-b-2 border-black bg-[#1E2229] overflow-x-auto">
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
              className={`px-3 py-1.5 font-label text-[10px] border-2 ${
                activeTab === tab.id
                  ? 'pixel-shadow-sm bg-[#D9531E] text-[#121417] border-black'
                  : 'bg-[#252A33] text-[#9BA3B0] border-black hover:text-[#E2E6EC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pixel-scroll p-5 space-y-5">
          {activeTab === 'appearance' && (
            <>
              {/* HUD Visual Style Switcher */}
              <section>
                <h3 className="font-label text-[11px] text-[#E09F3E] mb-2">
                  {t.settings.uiStyle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {UI_STYLES.map((item) => {
                    const active = (settings.uiStyle ?? 'sci-fi-cockpit') === item.id;
                    const info = t.settings.uiStyles[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        data-testid={`ui-style-option-${item.id}`}
                        onClick={() => updateSettings({ uiStyle: item.id })}
                        className={`p-2.5 border-2 text-left flex items-center gap-3 ${
                          active
                            ? 'border-[#D9531E] bg-[#1E2229] pixel-shadow-sm'
                            : 'border-black bg-[#181B20] hover:bg-[#1E2229]'
                        }`}
                      >
                        <div className="flex flex-col gap-1 shrink-0">
                          <span
                            className="w-5 h-2.5 border border-black block"
                            style={{ backgroundColor: item.primary }}
                          />
                          <span
                            className="w-5 h-2.5 border border-black block"
                            style={{ backgroundColor: item.secondary }}
                          />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-headline text-[13px] text-[#E2E6EC] leading-tight">
                            {info.name}
                          </span>
                          <span className="block font-body text-[11.5px] text-[#9BA3B0] leading-snug mt-0.5">
                            {info.desc}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Board Themes */}
              <section>
                <h3 className="font-label text-[11px] text-[#E09F3E] mb-2">
                  {(settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
                    ? t.settings.boardThemeCockpit
                    : t.settings.boardTheme}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BOARD_THEMES.map((theme) => {
                    const active = settings.boardTheme === theme.id;
                    const swatchColor =
                      (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
                        ? theme.cockpitSwatch
                        : theme.pixelSwatch;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => updateSettings({ boardTheme: theme.id })}
                        className={`p-2.5 border-2 text-left flex items-center gap-2.5 ${
                          active
                            ? 'border-[#D9531E] bg-[#1E2229] pixel-shadow-sm'
                            : 'border-black bg-[#181B20] hover:bg-[#1E2229]'
                        }`}
                      >
                        <span
                          className="w-6 h-6 border-2 border-black shrink-0"
                          style={{ backgroundColor: swatchColor }}
                        />
                        <span className="font-label text-[10px] text-[#E2E6EC] leading-tight">
                          {t.settings.themes[theme.id]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Tactical Font Preset Selector */}
              <section>
                <h3 className="font-label text-[11px] text-[#E09F3E] mb-2">
                  {t.settings.fontPreset}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {FONT_PRESETS.map((preset) => {
                    const active = (settings.fontPreset ?? 'tactical-cyber') === preset.id;
                    const info = t.settings.fontPresets[preset.id];
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => updateSettings({ fontPreset: preset.id })}
                        className={`p-2.5 border-2 text-left flex flex-col gap-1 ${
                          active
                            ? 'border-[#D9531E] bg-[#1E2229] pixel-shadow-sm'
                            : 'border-black bg-[#181B20] hover:bg-[#1E2229]'
                        }`}
                      >
                        <span
                          style={{ fontFamily: preset.sampleFont }}
                          className="text-[14px] font-bold text-[#E2E6EC] leading-tight"
                        >
                          {info.name}
                        </span>
                        <span className="font-body text-[11.5px] text-[#9BA3B0] leading-snug">
                          {info.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* HUD Overlay Pattern */}
              <section>
                <h3 className="font-label text-[11px] text-[#E09F3E] mb-2">
                  {t.settings.customBackground}
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'none', label: t.settings.bgNone },
                      { id: 'tactical-scanlines', label: t.settings.bgScanlines },
                      { id: 'radar-grid', label: t.settings.bgRadar },
                    ] as const
                  ).map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => updateSettings({ customBackgroundId: bg.id })}
                      className={`py-2 px-2.5 border-2 font-label text-[10px] ${
                        (settings.customBackgroundId ?? 'none') === bg.id
                          ? 'bg-[#2B4C7E] text-[#EEF4FF] border-black pixel-shadow-sm'
                          : 'bg-[#1E2229] text-[#9BA3B0] border-black hover:text-[#E2E6EC]'
                      }`}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>
              </section>

              {/* Custom Background Wallpaper Image */}
              <section className="p-3 border-2 border-black bg-[#1E2229] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-label text-[11px] text-[#E09F3E]">
                      {t.settings.customWallpaper}
                    </h3>
                    <p className="font-body text-[12px] text-[#9BA3B0]">
                      {t.settings.wallpaperHint}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => wallpaperInputRef.current?.click()}
                      className="pixel-bevel-btn inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#2B4C7E] text-[#EEF4FF] border-2 border-black font-label text-[10px]"
                    >
                      <PixelImageIcon className="w-3.5 h-3.5" />
                      <span>{t.settings.uploadWallpaper}</span>
                    </button>
                    {settings.customWallpaperDataUrl && (
                      <button
                        type="button"
                        onClick={() => updateSettings({ customWallpaperDataUrl: undefined })}
                        className="pixel-bevel-btn inline-flex items-center gap-1 px-2 py-1.5 bg-[#2F3642] text-[#E04F44] border-2 border-black font-label text-[10px]"
                        title={t.settings.clearWallpaper}
                      >
                        <PixelTrashIcon className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <input
                      ref={wallpaperInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => void handleWallpaperUpload(e)}
                      className="hidden"
                    />
                  </div>
                </div>
                {settings.customWallpaperDataUrl && (
                  <div
                    className="h-16 w-full border border-black bg-cover bg-center"
                    style={{ backgroundImage: `url("${settings.customWallpaperDataUrl}")` }}
                  />
                )}
              </section>

              {/* Callsign, Weather & Language */}
              <section className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-label text-[10px] text-[#9BA3B0] mb-1.5">
                    {t.settings.userName}
                  </label>
                  <input
                    type="text"
                    value={settings.userName}
                    maxLength={24}
                    onChange={(e) => updateSettings({ userName: e.target.value })}
                    className="pixel-inset w-full px-2.5 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none focus:border-[#D9531E]"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] text-[#9BA3B0] mb-1.5">
                    {t.settings.weatherCity}
                  </label>
                  <input
                    type="text"
                    value={settings.weatherCity}
                    maxLength={40}
                    onChange={(e) => updateSettings({ weatherCity: e.target.value })}
                    className="pixel-inset w-full px-2.5 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none focus:border-[#D9531E]"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] text-[#9BA3B0] mb-1.5">
                    {t.settings.language}
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['id', 'en'] as const).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => updateSettings({ language: lang })}
                        className={`py-2 px-2 border-2 font-label text-[10px] ${
                          settings.language === lang
                            ? 'bg-[#2B4C7E] text-[#EEF4FF] border-black pixel-shadow-sm'
                            : 'bg-[#1E2229] text-[#9BA3B0] border-black'
                        }`}
                      >
                        {lang === 'id' ? 'Indonesia' : 'English'}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Toggles */}
              <section className="grid sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updateSettings({ weatherEnabled: !settings.weatherEnabled })}
                  className="flex items-center justify-between px-3 py-2 border-2 border-black bg-[#1E2229]"
                >
                  <span className="font-label text-[10px]">{t.settings.weatherEnabled}</span>
                  <span className="font-label text-[10px] text-[#E09F3E]">
                    {settings.weatherEnabled ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => updateSettings({ snapToGrid: !settings.snapToGrid })}
                  className="flex items-center justify-between px-3 py-2 border-2 border-black bg-[#1E2229]"
                >
                  <span className="font-label text-[10px]">
                    {(settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
                      ? t.settings.snapToGridCockpit
                      : t.settings.snapToGrid}
                  </span>
                  <span className="font-label text-[10px] text-[#E09F3E]">
                    {settings.snapToGrid ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => updateSettings({ boardLocked: !settings.boardLocked })}
                  className="flex items-center justify-between px-3 py-2 border-2 border-black bg-[#1E2229]"
                >
                  <span className="inline-flex items-center gap-1.5 font-label text-[10px]">
                    <PixelLockIcon className="w-3.5 h-3.5" />
                    {t.settings.boardLocked}
                  </span>
                  <span className="font-label text-[10px] text-[#E09F3E]">
                    {settings.boardLocked ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => updateSettings({ clock24h: !settings.clock24h })}
                  className="flex items-center justify-between px-3 py-2 border-2 border-black bg-[#1E2229]"
                >
                  <span className="font-label text-[10px]">{t.settings.clock24h}</span>
                  <span className="font-label text-[10px] text-[#E09F3E]">
                    {settings.clock24h ? '24H' : '12H'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => updateSettings({ showSeconds: !settings.showSeconds })}
                  className="flex items-center justify-between px-3 py-2 border-2 border-black bg-[#1E2229]"
                >
                  <span className="font-label text-[10px]">{t.settings.showSeconds}</span>
                  <span className="font-label text-[10px] text-[#E09F3E]">
                    {settings.showSeconds ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="toggle-low-power"
                  onClick={() => updateSettings({ lowPowerMode: !settings.lowPowerMode })}
                  title={t.settings.lowPowerHint}
                  className="flex items-center justify-between px-3 py-2 border-2 border-black bg-[#1E2229]"
                >
                  <span className="font-label text-[10px] text-left">
                    {t.settings.lowPowerMode}
                  </span>
                  <span className="font-label text-[10px] text-[#E09F3E] shrink-0">
                    {settings.lowPowerMode ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  data-testid="request-desktop-notif-btn"
                  onClick={() => {
                    if (typeof Notification === 'undefined') return;
                    void Notification.requestPermission().then((perm) => setNotifPerm(perm));
                  }}
                  className="flex items-center justify-between px-3 py-2 border-2 border-black bg-[#1E2229]"
                >
                  <span className="font-label text-[10px] text-left">
                    {t.settings.desktopNotifications}
                  </span>
                  <span className="font-label text-[10px] text-[#E09F3E] uppercase shrink-0">
                    {notifPerm === 'granted'
                      ? 'ON'
                      : notifPerm === 'denied'
                        ? 'BLOCKED'
                        : t.settings.enableAction}
                  </span>
                </button>
              </section>

              {/* Opacity & Decorations */}
              <section className="grid sm:grid-cols-2 gap-3">
                <div className="p-3 border-2 border-black bg-[#1E2229]">
                  <div className="flex justify-between font-label text-[10px] mb-2">
                    <span>{t.settings.widgetOpacity}</span>
                    <span className="text-[#E09F3E]">{settings.widgetOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min={75}
                    max={100}
                    step={1}
                    value={settings.widgetOpacity}
                    onChange={(e) => updateSettings({ widgetOpacity: Number(e.target.value) })}
                    className="w-full accent-[#D9531E]"
                  />
                </div>

                <div className="p-3 border-2 border-black bg-[#1E2229]">
                  <span className="block font-label text-[10px] mb-2">
                    {(settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
                      ? t.settings.decorationsCockpit
                      : t.settings.decorations}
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
                        className={`py-1 font-label text-[9px] border-2 ${
                          settings.decorationStyle === style
                            ? 'bg-[#D9531E] text-[#121417] border-black'
                            : 'bg-[#252A33] text-[#9BA3B0] border-black'
                        }`}
                      >
                        {t.settings.decorationStyle[style]}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Default Plate Variant */}
              <section>
                <h3 className="font-label text-[10px] text-[#9BA3B0] mb-2">
                  {t.settings.defaultNoteColor}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {NOTE_COLOR_KEYS.map((colorKey: StickyNoteColor) => (
                    <button
                      key={colorKey}
                      type="button"
                      onClick={() => updateSettings({ defaultNoteColor: colorKey })}
                      className={`inline-flex items-center gap-2 px-2.5 py-2 border-2 font-label text-[10px] ${
                        settings.defaultNoteColor === colorKey
                          ? 'border-[#D9531E] bg-[#1E2229]'
                          : 'border-black bg-[#181B20]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 border border-black"
                        style={{ backgroundColor: getNoteColors(settings.uiStyle)[colorKey].dot }}
                      />
                      {t.notes.colorNames[colorKey]}
                    </button>
                  ))}
                </div>
              </section>

              {/* Tactical Desktop Pet Configuration */}
              <section className="p-3.5 border-2 border-black bg-[#1E2229] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-label text-[11px] text-[#E09F3E]">
                    {t.pet.sectionTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() => updatePet({ enabled: !settings.pet.enabled })}
                    className={`pixel-bevel-btn px-2.5 py-1 border-2 border-black font-label text-[10px] ${
                      settings.pet.enabled
                        ? 'bg-[#4A5D23] text-[#F2F7E6]'
                        : 'bg-[#252A33] text-[#9BA3B0]'
                    }`}
                  >
                    {settings.pet.enabled ? 'ON' : 'OFF'}
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-label text-[10px] text-[#9BA3B0] mb-1">
                      {t.pet.petName}
                    </label>
                    <input
                      type="text"
                      maxLength={16}
                      value={settings.pet.name}
                      onChange={(e) => updatePet({ name: e.target.value })}
                      className="pixel-inset w-full px-2.5 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-label text-[10px] text-[#9BA3B0] mb-1">
                      {t.pet.petMode}
                    </label>
                    <div className="grid grid-cols-3 gap-1">
                      {(['roam', 'stay', 'sleep'] as PetMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => updatePet({ mode })}
                          className={`py-1.5 border-2 border-black font-label text-[10px] ${
                            settings.pet.mode === mode
                              ? 'bg-[#2B4C7E] text-[#EEF4FF]'
                              : 'bg-[#181B20] text-[#9BA3B0]'
                          }`}
                        >
                          {t.pet.modes[mode]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['dog', 'drone', 'cat', 'mech'] as PetType[]).map((petType) => (
                    <button
                      key={petType}
                      type="button"
                      onClick={() => updatePet({ type: petType, enabled: true })}
                      className={`p-2 border-2 flex flex-col items-center gap-1 ${
                        settings.pet.type === petType
                          ? 'border-[#D9531E] bg-[#252A33] pixel-shadow-sm'
                          : 'border-black bg-[#181B20] hover:bg-[#252A33]'
                      }`}
                    >
                      <PetSprite
                        type={petType}
                        pose="idle"
                        facingLeft={false}
                        className="w-10 h-10"
                      />
                      <span className="font-label text-[10px] text-[#E2E6EC] text-center">
                        {t.pet.types[petType]}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === 'widgets' && (
            <section className="space-y-4">
              <h3 className="font-label text-[11px] text-[#E09F3E]">
                {t.settings.widgetVisibility}
              </h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {widgets.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => toggleWidgetVisibility(w.id)}
                    className={`flex items-center justify-between px-3 py-2.5 border-2 border-black font-label text-[10px] ${
                      w.visible
                        ? 'bg-[#4A5D23] text-[#F2F7E6]'
                        : 'bg-[#1E2229] text-[#9BA3B0]'
                    }`}
                  >
                    <span>{widgetLabel(w.type)}</span>
                    {w.visible ? (
                      <PixelEyeIcon className="w-3.5 h-3.5" />
                    ) : (
                      <PixelEyeOffIcon className="w-3.5 h-3.5" />
                    )}
                  </button>
                ))}
              </div>
              <div className="pt-2 border-t-2 border-[#323844]">
                <button
                  type="button"
                  onClick={() => resetAllLayouts()}
                  className="pixel-bevel-btn inline-flex items-center gap-1.5 px-3 py-2 bg-[#2B4C7E] text-[#EEF4FF] border-2 border-black font-label text-[10px]"
                >
                  <PixelResetIcon className="w-3.5 h-3.5" />
                  {t.settings.resetAllLayout}
                </button>
              </div>
            </section>
          )}

          {activeTab === 'backup' && (
            <section className="space-y-4">
              <div className="p-4 border-2 border-black bg-[#1E2229] space-y-3">
                <p className="font-label text-[11px] text-[#E09F3E]">
                  LOCAL-FIRST INDEXEDDB BACKUP
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExport}
                    className="pixel-bevel-btn inline-flex items-center gap-1.5 px-3 py-2 bg-[#4A5D23] text-[#F2F7E6] border-2 border-black font-label text-[10px]"
                  >
                    <PixelDownloadIcon className="w-3.5 h-3.5" />
                    {t.settings.exportBackup}
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="pixel-bevel-btn inline-flex items-center gap-1.5 px-3 py-2 bg-[#2B4C7E] text-[#EEF4FF] border-2 border-black font-label text-[10px]"
                  >
                    <PixelUploadIcon className="w-3.5 h-3.5" />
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
                    onClick={() => icsInputRef.current?.click()}
                    className="pixel-bevel-btn inline-flex items-center gap-1.5 px-3 py-2 bg-[#2F3642] text-[#E2E6EC] border-2 border-black font-label text-[10px]"
                  >
                    <PixelUploadIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
                    {t.settings.importIcs}
                  </button>
                  <input
                    ref={icsInputRef}
                    type="file"
                    accept=".ics,text/calendar"
                    onChange={(e) => void handleImportIcsFile(e)}
                    className="hidden"
                  />

                  <button
                    type="button"
                    data-testid="backup-reset-sample-btn"
                    onClick={() => setConfirmResetSample(true)}
                    className="pixel-bevel-btn inline-flex items-center gap-1.5 px-3 py-2 bg-[#2F3642] text-[#E2E6EC] border-2 border-black font-label text-[10px]"
                  >
                    <PixelResetIcon className="w-3.5 h-3.5" />
                    {t.settings.resetSampleData}
                  </button>
                </div>

                {confirmResetSample && (
                  <div
                    data-testid="confirm-reset-sample-box"
                    className="p-3 bg-[#121417] border-2 border-[#D9531E] flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="font-body text-[13px] text-[#E2E6EC]">
                      {t.settings.confirmResetSample}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmResetSample(false)}
                        className="px-2.5 py-1 bg-[#2F3642] border border-black font-label text-[10px] text-[#E2E6EC]"
                      >
                        {t.settings.confirmCancel}
                      </button>
                      <button
                        type="button"
                        data-testid="confirm-reset-sample-yes"
                        onClick={() => {
                          void restoreSampleData();
                          setConfirmResetSample(false);
                        }}
                        className="pixel-bevel-btn px-2.5 py-1 bg-[#E04F44] border border-black font-label text-[10px] text-[#121417]"
                      >
                        {t.settings.confirmYes}
                      </button>
                    </div>
                  </div>
                )}
                {backupMessage && (
                  <p
                    className={`font-label text-[10px] ${
                      backupMessage.type === 'ok' ? 'text-[#6E9B3B]' : 'text-[#E04F44]'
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
              <div className="flex items-start gap-2 p-3 bg-[#822700] border-2 border-black font-body text-[13px] text-[#FFDBCF] leading-relaxed">
                <PixelShieldIcon className="w-4 h-4 shrink-0 mt-0.5 text-[#E09F3E]" />
                <p>{t.settings.integrationSecurityNote}</p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block font-label text-[10px] text-[#9BA3B0] mb-1">
                    {t.settings.googleClientId}
                  </label>
                  <input
                    type="text"
                    placeholder="1234567890-abc.apps.googleusercontent.com"
                    value={googleClientDraft}
                    onChange={(e) => setGoogleClientDraft(e.target.value)}
                    className="pixel-inset w-full px-3 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] text-[#9BA3B0] mb-1">
                    {t.settings.googleTokenLabel}
                  </label>
                  <input
                    type="password"
                    placeholder="ya29...."
                    value={googleTokenDraft}
                    onChange={(e) => setGoogleTokenDraft(e.target.value)}
                    className="pixel-inset w-full px-3 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] text-[#9BA3B0] mb-1">
                    {t.settings.githubUsername}
                  </label>
                  <input
                    type="text"
                    placeholder="octocat"
                    value={githubDraft}
                    onChange={(e) => setGithubDraft(e.target.value)}
                    className="pixel-inset w-full px-3 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] text-[#9BA3B0] mb-1">
                    {t.settings.companionUrl}
                  </label>
                  <input
                    type="text"
                    placeholder="http://localhost:4820"
                    value={companionDraft}
                    onChange={(e) => setCompanionDraft(e.target.value)}
                    className="pixel-inset w-full px-3 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void saveAndSyncIntegrations(false)}
                    className="pixel-bevel-btn px-4 py-2 bg-[#4A5D23] text-[#F2F7E6] border-2 border-black font-label text-[10px]"
                  >
                    {t.settings.connectDemo}
                  </button>

                  <button
                    type="button"
                    onClick={() => void saveAndSyncIntegrations(true)}
                    disabled={syncingIntegration}
                    className="pixel-bevel-btn px-4 py-2 bg-[#2B4C7E] text-[#EEF4FF] border-2 border-black font-label text-[10px]"
                  >
                    {syncingIntegration ? '...' : t.settings.syncNow}
                  </button>

                  {googleClientDraft.trim() && (
                    <a
                      href={buildGoogleOAuthPkceUrl(googleClientDraft)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pixel-bevel-btn px-4 py-2 bg-[#2F3642] text-[#E2E6EC] border-2 border-black font-label text-[10px]"
                    >
                      {t.settings.launchGoogleOAuth}
                    </a>
                  )}

                  {(settings.integrations.googleConnected || googleTokenDraft.trim()) && (
                    <button
                      type="button"
                      data-testid="disconnect-google-btn"
                      onClick={() => {
                        clearGoogleSessionToken();
                        setGoogleTokenDraft('');
                        disconnectGoogle();
                      }}
                      className="pixel-bevel-btn px-4 py-2 bg-[#2F3642] text-[#E04F44] border-2 border-black font-label text-[10px]"
                    >
                      {t.settings.disconnect}
                    </button>
                  )}
                </div>

                {googleWorkspace && (
                  <div className="p-3 bg-[#1E2229] border-2 border-black space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[10px] text-[#6E9B3B]">
                        {t.settings.googleConnectedAs}
                        {googleWorkspace.email ? ` · ${googleWorkspace.email}` : ''}
                      </span>
                    </div>
                    <p className="font-body text-[12px] text-[#9BA3B0]">
                      {t.settings.googleWorkspaceSummary
                        .replace('{cal}', String(googleWorkspace.syncedCalendarCount))
                        .replace('{mail}', String(googleWorkspace.unreadEmails))
                        .replace('{files}', String(googleWorkspace.recentDriveFiles.length))}
                    </p>
                    {googleWorkspace.recentDriveFiles.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {googleWorkspace.recentDriveFiles.map((f) => (
                          <a
                            key={f.id}
                            href={f.webViewLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-label text-[9px] px-2 py-0.5 bg-[#121417] border border-black text-[#E2E6EC] hover:border-[#22D3EE]"
                          >
                            {f.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {integrationMessage && (
                  <p
                    className={`font-label text-[10px] ${
                      integrationMessage.type === 'ok' ? 'text-[#6E9B3B]' : 'text-[#E04F44]'
                    }`}
                  >
                    {integrationMessage.text}
                  </p>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
