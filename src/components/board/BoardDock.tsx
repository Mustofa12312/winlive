import React, { useEffect, useRef, useState } from 'react';
import type { AmbientTrackId, PetMode, PetType, StickerKind } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { createId } from '@/utils/id';
import { ambientAudioEngine } from '@/services/audio/ambientAudioService';
import { PetSprite } from '@/modules/pet/PetSprites';
import { CockpitDecal } from '@/components/ui/CockpitDecals';
import {
  PixelActivityIcon,
  PixelBellIcon,
  PixelCalendarIcon,
  PixelClockIcon,
  PixelEyeIcon,
  PixelEyeOffIcon,
  PixelGithubIcon,
  PixelGlobeIcon,
  PixelGridIcon,
  PixelKanbanIcon,
  PixelLockIcon,
  PixelMusicIcon,
  PixelNoteIcon,
  PixelPaletteIcon,
  PixelPenToolIcon,
  PixelPlusIcon,
  PixelResetIcon,
  PixelRocketIcon,
  PixelSearchIcon,
  PixelStarIcon,
  PixelTaskListIcon,
  PixelTrashIcon,
  PixelUnlockIcon,
} from '@/components/ui/PixelIcons';

const STICKER_KINDS: StickerKind[] = [
  'tank',
  'coffee',
  'radar',
  'shield',
  'sword',
  'medal',
];

const PET_TYPES: PetType[] = ['dog', 'drone', 'cat', 'mech'];
const PET_MODES: PetMode[] = ['roam', 'stay', 'sleep'];
const AUDIO_TRACKS: AmbientTrackId[] = ['off', 'rain', 'cockpit-hum', 'brown-noise'];

function renderShortcutIcon(iconName: string) {
  switch (iconName) {
    case 'search':
      return <PixelSearchIcon className="w-3.5 h-3.5" />;
    case 'calendar':
      return <PixelCalendarIcon className="w-3.5 h-3.5" />;
    case 'github':
      return <PixelGithubIcon className="w-3.5 h-3.5" />;
    case 'music':
      return <PixelMusicIcon className="w-3.5 h-3.5 text-[#D9531E]" />;
    default:
      return <PixelGlobeIcon className="w-3.5 h-3.5" />;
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
  const setCommandPaletteOpen = useBoardStore((s) => s.setCommandPaletteOpen);
  const resetAllLayouts = useBoardStore((s) => s.resetAllLayouts);
  const updateSettings = useBoardStore((s) => s.updateSettings);
  const updatePet = useBoardStore((s) => s.updatePet);
  const ambientTrack = useBoardStore((s) => s.ambientTrack);
  const setAmbientTrack = useBoardStore((s) => s.setAmbientTrack);
  const ambientVolume = useBoardStore((s) => s.ambientVolume);
  const setAmbientVolume = useBoardStore((s) => s.setAmbientVolume);

  const [openMenu, setOpenMenu] = useState<
    'widgets' | 'stickers' | 'shortcuts' | 'pet' | 'audio' | null
  >(null);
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
        className="pixel-bevel-btn fixed bottom-3 right-3 z-[150] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2F3642] border-2 border-black text-[#E2E6EC] font-label text-[10px]"
      >
        <PixelEyeIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
        <span>{t.dock.exitCleanMode}</span>
      </button>
    );
  }

  const getWidgetIcon = (type: string) => {
    switch (type) {
      case 'clock':
        return <PixelClockIcon className="w-3.5 h-3.5" />;
      case 'calendar':
        return <PixelCalendarIcon className="w-3.5 h-3.5" />;
      case 'todo':
        return <PixelTaskListIcon className="w-3.5 h-3.5" />;
      case 'reminders':
        return <PixelBellIcon className="w-3.5 h-3.5" />;
      case 'notes-panel':
        return <PixelNoteIcon className="w-3.5 h-3.5" />;
      case 'kanban':
        return <PixelKanbanIcon className="w-3.5 h-3.5" />;
      case 'whiteboard':
        return <PixelPenToolIcon className="w-3.5 h-3.5" />;
      case 'launcher':
        return <PixelRocketIcon className="w-3.5 h-3.5" />;
      case 'system-monitor':
        return <PixelActivityIcon className="w-3.5 h-3.5" />;
      default:
        return <PixelGridIcon className="w-3.5 h-3.5" />;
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
    if (!label || !rawUrl || /^(javascript|data|vbscript):/i.test(rawUrl)) return;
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

  const isCockpit = (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit';

  const shortcutBtnClass = (scId: string) => {
    if (isCockpit) {
      return 'bg-[#2F3642] text-[#E2E6EC] hover:bg-[#3A4250]';
    }
    if (scId === 'sc-google') return 'bg-[#2B4C7E] text-[#EEF4FF]';
    if (scId === 'sc-calendar') return 'bg-[#4A5D23] text-[#F2F7E6]';
    return 'bg-[#2F3642] text-[#E2E6EC] hover:bg-[#3A4250]';
  };

  return (
    <nav
      ref={navRef}
      aria-label="Dock Navigasi Taktis"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[150] max-w-[96vw]"
    >
      {/* Widgets Popover (also houses quick Clean Mode & Sticker Trigger) */}
      {openMenu === 'widgets' && (
        <div className="pixel-window mb-2 p-2.5 border-2 border-black bg-[#252A33] space-y-2 max-w-2xl">
          <div className="flex flex-wrap gap-1.5 justify-center">
            {widgets.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => toggleWidgetVisibility(w.id)}
                className={`pixel-bevel-btn inline-flex items-center gap-1.5 px-2.5 py-1.5 border-2 border-black font-label text-[10px] ${
                  w.visible
                    ? 'bg-[#4A5D23] text-[#F2F7E6]'
                    : 'bg-[#1E2229] text-[#9BA3B0] hover:text-[#E2E6EC]'
                }`}
              >
                {getWidgetIcon(w.type)}
                <span>{getWidgetLabel(w.type)}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-[#323844]">
            <button
              type="button"
              data-testid="dock-toggle-ui-style"
              onClick={() =>
                updateSettings({
                  uiStyle:
                    (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
                      ? 'tactical-pixel'
                      : 'sci-fi-cockpit',
                })
              }
              className="pixel-bevel-btn inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2B4C7E] text-[#EEF4FF] border-2 border-black font-label text-[10px]"
            >
              <PixelPaletteIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
              <span>
                {(settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
                  ? t.settings.uiStyles['sci-fi-cockpit'].name
                  : t.settings.uiStyles['tactical-pixel'].name}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setOpenMenu('stickers')}
              className="pixel-bevel-btn inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2F3642] text-[#E2E6EC] border-2 border-black font-label text-[10px]"
            >
              <PixelStarIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
              <span>{t.dock.addStickers}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                updateSettings({ cleanWallpaperMode: true });
              }}
              className="pixel-bevel-btn inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#2F3642] text-[#E2E6EC] border-2 border-black font-label text-[10px]"
            >
              <PixelEyeOffIcon className="w-3.5 h-3.5 text-[#9BA3B0]" />
              <span>{t.dock.cleanMode}</span>
            </button>
          </div>
        </div>
      )}

      {/* Pixel Stickers Popover */}
      {openMenu === 'stickers' && (
        <div className="pixel-window mb-2 p-2.5 border-2 border-black bg-[#252A33] flex flex-wrap gap-2 justify-center">
          {STICKER_KINDS.map((kind) => (
            <button
              key={kind}
              type="button"
              onClick={() => {
                addSticker(kind);
                setOpenMenu(null);
              }}
              className="pixel-bevel-btn flex flex-col items-center gap-1 px-2.5 py-1.5 bg-[#1E2229] hover:bg-[#2F3642] border-2 border-black"
            >
              {isCockpit ? (
                <CockpitDecal kind={kind} className="w-7 h-7" />
              ) : (
                <img
                  src={`./stickers/${kind}.svg`}
                  alt={t.stickers.names[kind]}
                  style={{ imageRendering: 'pixelated' }}
                  className="w-7 h-7 object-contain"
                />
              )}
              <span className="font-label text-[10px] text-[#E2E6EC]">
                {t.stickers.names[kind]}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Ambient Focus Audio Popover */}
      {openMenu === 'audio' && (
        <div
          data-testid="dock-audio-popover"
          className="pixel-window mb-2 p-3 border-2 border-black bg-[#252A33] w-80 max-w-[92vw] mx-auto space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[11px] text-[#E09F3E]">{t.audio.title}</span>
            <span className="font-label text-[10px] text-[#9BA3B0]">
              {Math.round(ambientVolume * 100)}%
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {AUDIO_TRACKS.map((trackId) => (
              <button
                key={trackId}
                type="button"
                onClick={() => {
                  ambientAudioEngine.setVolume(ambientVolume);
                  ambientAudioEngine.setTrack(trackId);
                  setAmbientTrack(trackId);
                }}
                className={`py-1.5 px-2 border-2 border-black font-label text-[10px] ${
                  ambientTrack === trackId
                    ? 'bg-[#2B4C7E] text-[#EEF4FF]'
                    : 'bg-[#1E2229] text-[#9BA3B0] hover:text-[#E2E6EC]'
                }`}
              >
                {t.audio.tracks[trackId]}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-label text-[9px] text-[#9BA3B0] shrink-0">
              {t.audio.volume}
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={ambientVolume}
              onChange={(e) => {
                const v = Number(e.target.value);
                ambientAudioEngine.setVolume(v);
                setAmbientVolume(v);
              }}
              className="w-full accent-[#D9531E]"
            />
          </div>
        </div>
      )}

      {/* Pet Companion Popover */}
      {openMenu === 'pet' && (
        <div className="pixel-window mb-2 p-3 border-2 border-black bg-[#252A33] w-80 max-w-[92vw] mx-auto space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[11px] text-[#E09F3E]">
              {settings.pet.name} · {t.pet.levelLabel} {settings.pet.level}
            </span>
            <button
              type="button"
              onClick={() => updatePet({ enabled: !settings.pet.enabled })}
              className={`pixel-bevel-btn px-2 py-0.5 border-2 border-black font-label text-[10px] ${
                settings.pet.enabled
                  ? 'bg-[#4A5D23] text-[#F2F7E6]'
                  : 'bg-[#1E2229] text-[#9BA3B0]'
              }`}
            >
              {settings.pet.enabled ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {PET_TYPES.map((petType) => (
              <button
                key={petType}
                type="button"
                onClick={() => updatePet({ type: petType, enabled: true })}
                className={`pixel-bevel-btn p-1.5 border-2 flex flex-col items-center gap-1 ${
                  settings.pet.type === petType
                    ? 'bg-[#1E2229] border-[#D9531E]'
                    : 'bg-[#181B20] border-black hover:bg-[#1E2229]'
                }`}
              >
                <PetSprite
                  type={petType}
                  pose="idle"
                  facingLeft={false}
                  className="w-8 h-8"
                />
                <span className="font-label text-[9px] text-[#E2E6EC] truncate w-full text-center">
                  {t.pet.types[petType].split(' ')[0]}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {PET_MODES.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => updatePet({ mode, enabled: true })}
                className={`py-1 border-2 border-black font-label text-[10px] ${
                  settings.pet.mode === mode
                    ? 'bg-[#2B4C7E] text-[#EEF4FF]'
                    : 'bg-[#1E2229] text-[#9BA3B0] hover:text-[#E2E6EC]'
                }`}
              >
                {t.pet.modes[mode]}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Shortcuts Popover */}
      {openMenu === 'shortcuts' && (
        <div className="pixel-window mb-2 p-3 border-2 border-black bg-[#252A33] w-80 max-w-[92vw] mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="font-label text-[11px] text-[#E09F3E]">{t.dock.shortcuts}</span>
          </div>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pixel-scroll mb-2">
            {settings.shortcuts.map((sc) => (
              <div
                key={sc.id}
                className="flex items-center justify-between gap-2 px-2 py-1 bg-[#1E2229] border-2 border-black"
              >
                <a
                  href={sc.url}
                  target={sc.url.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-[10px] text-[#E2E6EC] truncate hover:text-[#E09F3E]"
                >
                  {renderShortcutIcon(sc.icon)}
                  <span className="truncate">{sc.label}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleRemoveShortcut(sc.id)}
                  className="p-1 hover:text-[#E04F44]"
                >
                  <PixelTrashIcon className="w-3 h-3" />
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
                className="pixel-inset px-2 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none focus:border-[#D9531E]"
              />
              <input
                type="text"
                placeholder="https://..."
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                className="pixel-inset px-2 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none focus:border-[#D9531E]"
              />
            </div>
            <button
              type="submit"
              className="pixel-bevel-btn py-1 bg-[#D9531E] text-[#121417] border-2 border-black font-label text-[10px]"
            >
              + {t.dock.addShortcut}
            </button>
          </form>
        </div>
      )}

      {/* Main Dock Bar */}
      <div className="pixel-window bg-[#252A33] border-2 border-black px-2.5 py-2 flex items-center gap-2 overflow-x-auto pixel-scroll">
        <button
          type="button"
          onClick={() => addNote()}
          data-testid="dock-add-note"
          className="pixel-bevel-btn h-8 bg-[#D9531E] text-[#121417] border-2 border-black px-3 font-label text-[10px] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <PixelPlusIcon className="w-3.5 h-3.5" />
          <span>{t.dock.addStickyNote}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpenMenu((m) => (m === 'widgets' ? null : 'widgets'))}
          data-testid="dock-manage-widgets"
          className={`pixel-bevel-btn h-8 border-2 border-black px-3 font-label text-[10px] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
            openMenu === 'widgets'
              ? 'bg-[#4A5D23] text-[#F2F7E6]'
              : 'bg-[#2F3642] text-[#E2E6EC] hover:bg-[#3A4250]'
          }`}
        >
          <PixelGridIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
          <span>{t.dock.manageWidgets}</span>
        </button>

        <button
          type="button"
          onClick={() => setOpenMenu((m) => (m === 'pet' ? null : 'pet'))}
          data-testid="dock-pet-menu"
          title={t.pet.sectionTitle}
          className={`pixel-bevel-btn h-8 border-2 border-black px-2.5 font-label text-[10px] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
            openMenu === 'pet'
              ? 'bg-[#4A5D23] text-[#F2F7E6]'
              : 'bg-[#2F3642] text-[#E2E6EC] hover:bg-[#3A4250]'
          }`}
        >
          <PetSprite
            type={settings.pet.type}
            pose="idle"
            facingLeft={false}
            className="w-4 h-4"
          />
          <span>{t.pet.dockLabel}</span>
        </button>

        {/* Ambient Focus Audio Toggle */}
        <button
          type="button"
          onClick={() => setOpenMenu((m) => (m === 'audio' ? null : 'audio'))}
          data-testid="dock-audio-menu"
          title={t.audio.title}
          className={`pixel-bevel-btn h-8 border-2 border-black px-2.5 font-label text-[10px] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap ${
            ambientTrack !== 'off'
              ? 'bg-[#2B4C7E] text-[#EEF4FF]'
              : openMenu === 'audio'
                ? 'bg-[#4A5D23] text-[#F2F7E6]'
                : 'bg-[#2F3642] text-[#E2E6EC] hover:bg-[#3A4250]'
          }`}
        >
          <PixelMusicIcon
            className={`w-3.5 h-3.5 ${ambientTrack !== 'off' ? 'text-[#22D3EE]' : 'text-[#E09F3E]'}`}
          />
          <span className="hidden sm:inline">{t.dock.ambientAudio}</span>
        </button>

        {/* Quick Shortcuts */}
        <div className="hidden xl:flex items-center gap-2">
          {settings.shortcuts.slice(0, 3).map((sc) => (
            <a
              key={sc.id}
              href={sc.url}
              target={sc.url.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`pixel-bevel-btn h-8 border-2 border-black px-3 font-label text-[10px] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap ${shortcutBtnClass(
                sc.id
              )}`}
            >
              {renderShortcutIcon(sc.icon)}
              <span>{sc.label}</span>
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpenMenu((m) => (m === 'shortcuts' ? null : 'shortcuts'))}
          title={t.dock.shortcuts}
          className="pixel-bevel-btn h-8 w-8 bg-[#2F3642] text-[#E2E6EC] border-2 border-black inline-flex items-center justify-center shrink-0 hover:bg-[#3A4250]"
        >
          <PixelGlobeIcon className="w-3.5 h-3.5" />
        </button>

        {/* Quick Command Palette Trigger (Ctrl+K) */}
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          data-testid="dock-command-palette"
          title={t.dock.commandPalette}
          aria-label={t.dock.commandPalette}
          className="pixel-bevel-btn h-8 w-8 bg-[#2F3642] text-[#E2E6EC] border-2 border-black inline-flex items-center justify-center shrink-0 hover:bg-[#3A4250]"
        >
          <PixelSearchIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
        </button>

        {/* Language Quick Switch */}
        <button
          type="button"
          onClick={() => updateSettings({ language: language === 'id' ? 'en' : 'id' })}
          title={t.settings.language}
          className="pixel-bevel-btn h-8 bg-[#2F3642] text-[#E2E6EC] border-2 border-black px-2.5 font-label text-[10px] inline-flex items-center justify-center shrink-0 hover:bg-[#3A4250]"
        >
          <span>{language.toUpperCase()}</span>
        </button>

        {/* Lock / Unlock HUD */}
        <button
          type="button"
          onClick={() => updateSettings({ boardLocked: !settings.boardLocked })}
          data-testid="dock-lock-board"
          title={settings.boardLocked ? t.dock.unlockBoard : t.dock.lockBoard}
          aria-label={settings.boardLocked ? t.dock.unlockBoard : t.dock.lockBoard}
          className={`pixel-bevel-btn h-8 w-8 border-2 border-black inline-flex items-center justify-center shrink-0 ${
            settings.boardLocked
              ? 'bg-[#E09F3E] text-[#121417]'
              : 'bg-[#2F3642] text-[#E2E6EC] hover:bg-[#3A4250]'
          }`}
        >
          {settings.boardLocked ? (
            <PixelLockIcon className="w-3.5 h-3.5" />
          ) : (
            <PixelUnlockIcon className="w-3.5 h-3.5" />
          )}
        </button>

        {/* Reset Layout */}
        <button
          type="button"
          onClick={() => resetAllLayouts()}
          title={t.dock.resetLayout}
          aria-label={t.dock.resetLayout}
          className="pixel-bevel-btn h-8 w-8 bg-[#2F3642] text-[#E2E6EC] border-2 border-black inline-flex items-center justify-center shrink-0 hover:bg-[#3A4250]"
        >
          <PixelResetIcon className="w-3.5 h-3.5" />
        </button>

        {/* Theme & Settings */}
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          data-testid="dock-open-settings"
          className="pixel-bevel-btn h-8 bg-[#E09F3E] text-[#121417] border-2 border-black px-3 font-label text-[10px] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <PixelPaletteIcon className="w-3.5 h-3.5" />
          <span>{t.dock.customizeTheme}</span>
        </button>
      </div>
    </nav>
  );
};
