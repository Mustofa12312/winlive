import React, { useState } from 'react';
import {
  Calendar,
  Code2,
  ExternalLink,
  FolderGit2,
  Globe,
  Info,
  Music,
  Plus,
  Rocket,
  Search,
  Settings,
  Trash2,
} from 'lucide-react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLORS } from '@/utils/colors';
import { createId } from '@/utils/id';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

const PROTOCOL_PRESETS = [
  { label: 'VS Code', url: 'vscode://', icon: 'code', color: 'blue' as const },
  { label: 'Win Settings', url: 'ms-settings:', icon: 'settings', color: 'cream' as const },
  { label: 'Gmail', url: 'https://mail.google.com', icon: 'globe', color: 'pink' as const },
  { label: 'G-Drive', url: 'https://drive.google.com', icon: 'globe', color: 'green' as const },
];

function renderIcon(name: string) {
  switch (name) {
    case 'search':
      return <Search className="w-4 h-4" />;
    case 'calendar':
      return <Calendar className="w-4 h-4" />;
    case 'github':
      return <FolderGit2 className="w-4 h-4" />;
    case 'music':
      return <Music className="w-4 h-4" />;
    case 'code':
      return <Code2 className="w-4 h-4" />;
    case 'settings':
      return <Settings className="w-4 h-4" />;
    default:
      return <Globe className="w-4 h-4" />;
  }
}

export const LauncherWidget: React.FC<{ widget: WidgetConfig }> = ({ widget }) => {
  const { t } = useTranslation();
  const settings = useBoardStore((s) => s.settings);
  const updateSettings = useBoardStore((s) => s.updateSettings);

  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');

  const addShortcut = (
    customLabel: string,
    customUrl: string,
    icon = 'globe',
    color: 'blue' | 'pink' | 'green' | 'cream' = 'blue'
  ) => {
    const trimmedLabel = customLabel.trim();
    const trimmedUrl = customUrl.trim();
    if (!trimmedLabel || !trimmedUrl) return;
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
      headerBgClass="bg-[var(--cdb-pink)]"
      tapeTone="pink"
      icon={<Rocket className="w-4 h-4 text-[var(--cdb-brown-dark)]" />}
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-y-auto cute-scroll">
        <div className="grid grid-cols-2 gap-2">
          {settings.shortcuts.map((sc) => {
            const palette = NOTE_COLORS[sc.color] ?? NOTE_COLORS.blue;
            return (
              <div
                key={sc.id}
                className="group/sc flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-2xl border border-[var(--cdb-border)]"
                style={{
                  backgroundColor: settings.darkMode ? palette.bgDark : palette.bg,
                }}
              >
                <a
                  href={sc.url}
                  target={sc.url.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 min-w-0 flex-1 text-xs font-extrabold hover:underline"
                >
                  {renderIcon(sc.icon)}
                  <span className="truncate">{sc.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-50 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    updateSettings({
                      shortcuts: settings.shortcuts.filter((s) => s.id !== sc.id),
                    })
                  }
                  className="p-1 rounded-lg opacity-0 group-hover/sc:opacity-100 hover:bg-rose-500/20 text-rose-700"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Presets */}
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--cdb-brown-muted)] mb-1">
            {t.launcher.protocolPresets}
          </p>
          <div className="flex flex-wrap gap-1">
            {PROTOCOL_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() =>
                  addShortcut(preset.label, preset.url, preset.icon, preset.color)
                }
                className="px-2 py-1 rounded-full bg-[var(--cdb-cream)] border border-[var(--cdb-border)] text-[11px] font-bold hover:brightness-95"
              >
                + {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Add form */}
        <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
          <input
            type="text"
            placeholder={t.dock.shortcutName}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-24 px-2 py-1 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs outline-none"
          />
          <input
            type="text"
            placeholder="https://... / vscode://"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 min-w-0 px-2 py-1 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-xs outline-none"
          />
          <button
            type="submit"
            className="p-1.5 rounded-xl bg-[var(--cdb-blue)] border border-[var(--cdb-border)]"
            title={t.launcher.addShortcut}
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="flex items-start gap-1.5 p-2 rounded-xl bg-[var(--cdb-cream)]/80 border border-[var(--cdb-border)] text-[10px] text-[var(--cdb-brown-muted)]">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{t.launcher.companionNote}</span>
        </div>
      </div>
    </WidgetContainer>
  );
};
