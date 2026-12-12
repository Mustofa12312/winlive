import React, { useState } from 'react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { createId } from '@/utils/id';
import {
  launchCompanionApp,
  type CompanionAppId,
} from '@/services/sync/integrationService';
import {
  fetchGoogleDriveFiles,
  getGoogleSessionToken,
} from '@/services/google/googleService';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelCalendarIcon,
  PixelCodeIcon,
  PixelGithubIcon,
  PixelGlobeIcon,
  PixelMusicIcon,
  PixelPlusIcon,
  PixelRocketIcon,
  PixelSearchIcon,
  PixelTrashIcon,
} from '@/components/ui/PixelIcons';

const PROTOCOL_PRESETS = [
  { label: 'VS Code', url: 'vscode://', icon: 'code', color: 'blue' as const },
  { label: 'Win Settings', url: 'ms-settings:', icon: 'settings', color: 'cream' as const },
  { label: 'Gmail', url: 'https://mail.google.com', icon: 'globe', color: 'pink' as const },
  { label: 'G-Drive', url: 'https://drive.google.com', icon: 'globe', color: 'green' as const },
];

const COMPANION_APPS: { id: CompanionAppId; label: string }[] = [
  { id: 'explorer', label: 'Explorer' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'vscode', label: 'VS Code' },
  { id: 'notepad', label: 'Notepad' },
  { id: 'calc', label: 'Calc' },
];

function renderIcon(name: string) {
  switch (name) {
    case 'search':
      return <PixelSearchIcon className="w-4 h-4" />;
    case 'calendar':
      return <PixelCalendarIcon className="w-4 h-4" />;
    case 'github':
      return <PixelGithubIcon className="w-4 h-4" />;
    case 'music':
      return <PixelMusicIcon className="w-4 h-4 text-[#D9531E]" />;
    case 'code':
      return <PixelCodeIcon className="w-4 h-4 text-[#D6E3FF]" />;
    default:
      return <PixelGlobeIcon className="w-4 h-4" />;
  }
}

export const LauncherWidget: React.FC<{ widget: WidgetConfig }> = ({ widget }) => {
  const { t } = useTranslation();
  const settings = useBoardStore((s) => s.settings);
  const updateSettings = useBoardStore((s) => s.updateSettings);
  const googleWorkspace = useBoardStore((s) => s.googleWorkspace);
  const language = useBoardStore((s) => s.settings.language);

  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [companionMsg, setCompanionMsg] = useState<string | null>(null);
  const [driveQuery, setDriveQuery] = useState('');
  const [driveResults, setDriveResults] = useState<
    { id: string; name: string; webViewLink: string }[] | null
  >(null);

  const handleDriveSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = getGoogleSessionToken();
    if (!token) return;
    const files = await fetchGoogleDriveFiles(token, driveQuery);
    setDriveResults(files);
  };

  const handleLaunchCompanion = async (app: CompanionAppId, appLabel: string) => {
    const ok = await launchCompanionApp(settings.integrations.companionUrl, app);
    setCompanionMsg(
      ok
        ? language === 'id'
          ? `Meluncurkan ${appLabel}...`
          : `Launched ${appLabel}`
        : language === 'id'
          ? 'Companion belum aktif (jalankan node companion/hud-companion.mjs)'
          : 'Companion offline (start node companion/hud-companion.mjs)'
    );
  };

  const addShortcut = (
    customLabel: string,
    customUrl: string,
    icon = 'globe',
    color: 'blue' | 'pink' | 'green' | 'cream' = 'blue'
  ) => {
    const trimmedLabel = customLabel.trim();
    const trimmedUrl = customUrl.trim();
    if (!trimmedLabel || !trimmedUrl || /^(javascript|data|vbscript):/i.test(trimmedUrl)) return;
    const normalized = /^[a-z][a-z0-9+.-]*:/i.test(trimmedUrl)
      ? trimmedUrl
      : `https://${trimmedUrl}`;
    updateSettings({
      shortcuts: [
        ...settings.shortcuts,
        {
          id: createId('sc'),
          label: trimmedLabel,
          url: normalized,
          icon,
          color,
          kind: normalized.startsWith('http') ? 'web' : 'protocol',
        },
      ],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addShortcut(label, url);
    setLabel('');
    setUrl('');
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.launcher.title}
      headerBgClass="bg-[#822700]"
      headerTextClass="text-[#FFDBCF]"
      ditherTone="orange"
      icon={<PixelRocketIcon className="w-4 h-4 text-[#E09F3E]" />}
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-y-auto pixel-scroll">
        <div className="grid grid-cols-2 gap-2">
          {settings.shortcuts.map((sc) => (
            <div
              key={sc.id}
              className="group/sc flex items-center justify-between gap-1.5 px-2.5 py-2 border-2 border-black bg-[#1E2229] pixel-shadow-sm"
            >
              <a
                href={sc.url}
                target={sc.url.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-2 min-w-0 flex-1 font-label text-[10px] text-[#E2E6EC] hover:text-[#E09F3E]"
              >
                {renderIcon(sc.icon)}
                <span className="truncate">{sc.label}</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  updateSettings({
                    shortcuts: settings.shortcuts.filter((s) => s.id !== sc.id),
                  })
                }
                className="p-0.5 opacity-0 group-hover/sc:opacity-100 hover:text-[#E04F44]"
              >
                <PixelTrashIcon className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        <div>
          <p className="font-label text-[9px] text-[#9BA3B0] uppercase mb-1">
            {t.launcher.protocolPresets}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PROTOCOL_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() =>
                  addShortcut(preset.label, preset.url, preset.icon, preset.color)
                }
                className="pixel-bevel-btn px-2 py-1 bg-[#2F3642] border-2 border-black font-label text-[9px] text-[#E2E6EC]"
              >
                + {preset.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
          <input
            type="text"
            placeholder={t.dock.shortcutName}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="pixel-inset w-24 px-2 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
          />
          <input
            type="text"
            placeholder="https://... / vscode://"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="pixel-inset flex-1 min-w-0 px-2 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
          />
          <button
            type="submit"
            className="pixel-bevel-btn p-1.5 bg-[#D9531E] text-[#121417] border-2 border-black"
            title={t.launcher.addShortcut}
          >
            <PixelPlusIcon className="w-3.5 h-3.5" />
          </button>
        </form>

        {googleWorkspace && (
          <div className="p-2.5 bg-[#1E2229] border-2 border-black space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[9px] text-[#22D3EE] uppercase">
                Google Workspace
              </span>
              <a
                href="https://mail.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[9px] px-1.5 py-0.5 bg-[#822700] text-[#FFDBCF] border border-black"
              >
                Gmail: {googleWorkspace.unreadEmails}
              </a>
            </div>
            <form onSubmit={(e) => void handleDriveSearch(e)} className="flex gap-1">
              <input
                type="text"
                value={driveQuery}
                onChange={(e) => setDriveQuery(e.target.value)}
                placeholder={t.launcher.driveSearchPlaceholder}
                className="pixel-inset flex-1 min-w-0 px-2 py-1 bg-[#121417] border border-black font-body text-[12px] text-[#E2E6EC] outline-none"
              />
              <button
                type="submit"
                className="px-2 py-1 bg-[#2F3642] border border-black font-label text-[9px] text-[#E2E6EC]"
              >
                <PixelSearchIcon className="w-3 h-3" />
              </button>
            </form>
            <div className="flex flex-wrap gap-1">
              {(driveResults ?? googleWorkspace.recentDriveFiles).slice(0, 4).map((f) => (
                <a
                  key={f.id}
                  href={f.webViewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-[9px] px-1.5 py-0.5 bg-[#121417] border border-black text-[#E2E6EC] hover:border-[#22D3EE] truncate max-w-[140px]"
                >
                  {f.name}
                </a>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="font-label text-[9px] text-[#9BA3B0] uppercase mb-1">
            Windows Companion Apps
          </p>
          <div className="flex flex-wrap gap-1.5">
            {COMPANION_APPS.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => void handleLaunchCompanion(app.id, app.label)}
                className="pixel-bevel-btn px-2 py-1 bg-[#2B4C7E] text-[#EEF4FF] border-2 border-black font-label text-[9px]"
              >
                {app.label}
              </button>
            ))}
          </div>
          {companionMsg && (
            <p className="font-body text-[11px] text-[#E09F3E] mt-1">{companionMsg}</p>
          )}
        </div>

        <div className="p-2.5 bg-[#1E2229] border-2 border-black font-body text-[12px] text-[#9BA3B0] leading-snug">
          {t.launcher.companionNote}
        </div>
      </div>
    </WidgetContainer>
  );
};
