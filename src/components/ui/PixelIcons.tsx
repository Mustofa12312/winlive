import React from 'react';

interface IconProps {
  className?: string;
}

export const PixelGripIcon: React.FC<IconProps> = ({ className = 'w-3 h-3' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
    <rect x="2" y="2" width="2" height="2" />
    <rect x="6" y="2" width="2" height="2" />
    <rect x="2" y="5" width="2" height="2" />
    <rect x="6" y="5" width="2" height="2" />
    <rect x="2" y="8" width="2" height="2" />
    <rect x="6" y="8" width="2" height="2" />
  </svg>
);

export const PixelClockIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="4" y="1" width="8" height="2" />
    <rect x="4" y="13" width="8" height="2" />
    <rect x="1" y="4" width="2" height="8" />
    <rect x="13" y="4" width="2" height="8" />
    <rect x="2" y="2" width="2" height="2" />
    <rect x="12" y="2" width="2" height="2" />
    <rect x="2" y="12" width="2" height="2" />
    <rect x="12" y="12" width="2" height="2" />
    <rect x="7" y="4" width="2" height="5" />
    <rect x="7" y="7" width="4" height="2" />
  </svg>
);

export const PixelTargetIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="7" y="1" width="2" height="4" />
    <rect x="7" y="11" width="2" height="4" />
    <rect x="1" y="7" width="4" height="2" />
    <rect x="11" y="7" width="4" height="2" />
    <rect x="5" y="5" width="6" height="6" />
    <rect x="7" y="7" width="2" height="2" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelMoonIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="6" y="2" width="4" height="2" />
    <rect x="4" y="4" width="4" height="2" />
    <rect x="3" y="6" width="3" height="4" />
    <rect x="4" y="10" width="4" height="2" />
    <rect x="6" y="12" width="5" height="2" />
    <rect x="11" y="11" width="2" height="2" />
    <rect x="11" y="3" width="1" height="2" />
    <rect x="12" y="5" width="1" height="1" />
  </svg>
);

export const PixelSunIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="7" y="1" width="2" height="2" />
    <rect x="7" y="13" width="2" height="2" />
    <rect x="1" y="7" width="2" height="2" />
    <rect x="13" y="7" width="2" height="2" />
    <rect x="3" y="3" width="2" height="2" />
    <rect x="11" y="3" width="2" height="2" />
    <rect x="3" y="11" width="2" height="2" />
    <rect x="11" y="11" width="2" height="2" />
    <rect x="5" y="5" width="6" height="6" />
  </svg>
);

export const PixelCloudIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="6" y="4" width="5" height="2" />
    <rect x="4" y="6" width="9" height="2" />
    <rect x="2" y="8" width="12" height="4" />
  </svg>
);

export const PixelRainIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="5" y="2" width="6" height="2" />
    <rect x="3" y="4" width="10" height="4" />
    <rect x="4" y="10" width="2" height="2" />
    <rect x="7" y="12" width="2" height="2" />
    <rect x="10" y="10" width="2" height="2" />
  </svg>
);

export const PixelMinimizeIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="10" width="10" height="2" />
  </svg>
);

export const PixelMaximizeIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="3" width="10" height="2" />
    <rect x="3" y="3" width="2" height="10" />
    <rect x="11" y="3" width="2" height="10" />
    <rect x="3" y="11" width="10" height="2" />
  </svg>
);

export const PixelRestoreIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="5" y="2" width="9" height="2" />
    <rect x="12" y="2" width="2" height="9" />
    <rect x="2" y="5" width="8" height="2" />
    <rect x="2" y="5" width="2" height="9" />
    <rect x="8" y="5" width="2" height="9" />
    <rect x="2" y="12" width="8" height="2" />
  </svg>
);

export const PixelEyeIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="6" width="12" height="2" />
    <rect x="5" y="4" width="6" height="2" />
    <rect x="5" y="8" width="6" height="2" />
    <rect x="7" y="6" width="2" height="2" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelEyeOffIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="6" width="12" height="2" />
    <rect x="5" y="4" width="6" height="2" />
    <rect x="5" y="8" width="6" height="2" />
    <rect x="2" y="12" width="2" height="2" />
    <rect x="4" y="10" width="2" height="2" />
    <rect x="10" y="4" width="2" height="2" />
    <rect x="12" y="2" width="2" height="2" />
  </svg>
);

export const PixelPlusIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="7" y="2" width="2" height="12" />
    <rect x="2" y="7" width="12" height="2" />
  </svg>
);

export const PixelCloseIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="3" width="2" height="2" />
    <rect x="11" y="3" width="2" height="2" />
    <rect x="5" y="5" width="2" height="2" />
    <rect x="9" y="5" width="2" height="2" />
    <rect x="7" y="7" width="2" height="2" />
    <rect x="5" y="9" width="2" height="2" />
    <rect x="9" y="9" width="2" height="2" />
    <rect x="3" y="11" width="2" height="2" />
    <rect x="11" y="11" width="2" height="2" />
  </svg>
);

export const PixelCheckIcon: React.FC<IconProps> = ({ className = 'w-3 h-3' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
    <rect x="2" y="6" width="2" height="2" />
    <rect x="4" y="8" width="2" height="2" />
    <rect x="6" y="6" width="2" height="2" />
    <rect x="8" y="4" width="2" height="2" />
  </svg>
);

export const PixelPencilIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="10" y="2" width="4" height="2" />
    <rect x="8" y="4" width="4" height="2" />
    <rect x="6" y="6" width="4" height="2" />
    <rect x="4" y="8" width="4" height="2" />
    <rect x="2" y="10" width="4" height="2" />
    <rect x="2" y="12" width="2" height="2" />
  </svg>
);

export const PixelTrashIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="4" y="2" width="8" height="2" />
    <rect x="2" y="4" width="12" height="2" />
    <rect x="3" y="6" width="10" height="8" />
    <rect x="6" y="7" width="1" height="5" fill="var(--tph-icon-cutout, #121417)" />
    <rect x="9" y="7" width="1" height="5" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelCopyIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="5" y="2" width="9" height="2" />
    <rect x="12" y="4" width="2" height="8" />
    <rect x="2" y="5" width="9" height="9" />
    <rect x="4" y="7" width="5" height="5" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelPinIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="6" y="2" width="4" height="2" />
    <rect x="5" y="4" width="6" height="4" />
    <rect x="3" y="8" width="10" height="2" />
    <rect x="7" y="10" width="2" height="4" />
  </svg>
);

export const PixelCalendarIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="3" width="12" height="11" />
    <rect x="4" y="1" width="2" height="2" />
    <rect x="10" y="1" width="2" height="2" />
    <rect x="4" y="6" width="8" height="6" fill="var(--tph-icon-cutout, #121417)" />
    <rect x="5" y="8" width="2" height="2" />
    <rect x="9" y="8" width="2" height="2" />
  </svg>
);

export const PixelTaskListIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="3" width="3" height="3" />
    <rect x="7" y="4" width="7" height="2" />
    <rect x="2" y="7" width="3" height="3" />
    <rect x="7" y="8" width="7" height="2" />
    <rect x="2" y="11" width="3" height="3" />
    <rect x="7" y="12" width="7" height="2" />
  </svg>
);

export const PixelNoteIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="2" width="10" height="12" />
    <rect x="5" y="5" width="6" height="2" fill="var(--tph-icon-cutout, #121417)" />
    <rect x="5" y="8" width="4" height="2" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelBellIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="6" y="2" width="4" height="2" />
    <rect x="4" y="4" width="8" height="6" />
    <rect x="2" y="10" width="12" height="2" />
    <rect x="7" y="13" width="2" height="2" />
  </svg>
);

export const PixelChevronLeftIcon: React.FC<IconProps> = ({ className = 'w-3 h-3' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="9" y="3" width="2" height="2" />
    <rect x="7" y="5" width="2" height="2" />
    <rect x="5" y="7" width="2" height="2" />
    <rect x="7" y="9" width="2" height="2" />
    <rect x="9" y="11" width="2" height="2" />
  </svg>
);

export const PixelChevronRightIcon: React.FC<IconProps> = ({ className = 'w-3 h-3' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="5" y="3" width="2" height="2" />
    <rect x="7" y="5" width="2" height="2" />
    <rect x="9" y="7" width="2" height="2" />
    <rect x="7" y="9" width="2" height="2" />
    <rect x="5" y="11" width="2" height="2" />
  </svg>
);

export const PixelArrowLeftIcon: React.FC<IconProps> = ({ className = 'w-3 h-3' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="4" y="7" width="9" height="2" />
    <rect x="6" y="5" width="2" height="2" />
    <rect x="6" y="9" width="2" height="2" />
    <rect x="4" y="7" width="2" height="2" />
  </svg>
);

export const PixelArrowRightIcon: React.FC<IconProps> = ({ className = 'w-3 h-3' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="7" width="9" height="2" />
    <rect x="8" y="5" width="2" height="2" />
    <rect x="8" y="9" width="2" height="2" />
  </svg>
);

export const PixelResetIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="4" y="2" width="7" height="2" />
    <rect x="2" y="4" width="2" height="7" />
    <rect x="4" y="12" width="8" height="2" />
    <rect x="11" y="2" width="2" height="4" />
    <rect x="9" y="4" width="4" height="2" />
  </svg>
);

export const PixelGridIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="2" width="5" height="5" />
    <rect x="9" y="2" width="5" height="5" />
    <rect x="2" y="9" width="5" height="5" />
    <rect x="9" y="9" width="5" height="5" />
  </svg>
);

export const PixelPaletteIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="3" width="10" height="8" />
    <rect x="5" y="11" width="6" height="2" />
    <rect x="5" y="5" width="2" height="2" fill="var(--tph-icon-cutout, #121417)" />
    <rect x="9" y="5" width="2" height="2" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelLockIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="5" y="2" width="6" height="2" />
    <rect x="4" y="4" width="2" height="3" />
    <rect x="10" y="4" width="2" height="3" />
    <rect x="3" y="7" width="10" height="7" />
    <rect x="7" y="9" width="2" height="3" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelUnlockIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="5" y="2" width="6" height="2" />
    <rect x="4" y="4" width="2" height="3" />
    <rect x="3" y="7" width="10" height="7" />
    <rect x="7" y="9" width="2" height="3" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelSearchIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="4" y="2" width="5" height="2" />
    <rect x="2" y="4" width="2" height="5" />
    <rect x="9" y="4" width="2" height="5" />
    <rect x="4" y="9" width="5" height="2" />
    <rect x="10" y="10" width="4" height="4" />
  </svg>
);

export const PixelGithubIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="3" width="12" height="10" />
    <rect x="4" y="5" width="8" height="6" fill="var(--tph-icon-cutout, #121417)" />
    <rect x="5" y="7" width="2" height="2" />
    <rect x="9" y="7" width="2" height="2" />
  </svg>
);

export const PixelMusicIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="6" y="2" width="7" height="2" />
    <rect x="6" y="2" width="2" height="9" />
    <rect x="11" y="2" width="2" height="8" />
    <rect x="3" y="10" width="4" height="3" />
    <rect x="9" y="9" width="4" height="3" />
  </svg>
);

export const PixelGlobeIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="4" y="2" width="8" height="2" />
    <rect x="2" y="4" width="12" height="8" />
    <rect x="4" y="12" width="8" height="2" />
    <rect x="7" y="4" width="2" height="8" fill="var(--tph-icon-cutout, #121417)" />
    <rect x="2" y="7" width="12" height="2" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelStarIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="7" y="1" width="2" height="4" />
    <rect x="2" y="6" width="12" height="2" />
    <rect x="4" y="8" width="8" height="3" />
    <rect x="3" y="11" width="3" height="3" />
    <rect x="10" y="11" width="3" height="3" />
  </svg>
);

export const PixelKanbanIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="2" width="3" height="12" />
    <rect x="6" y="2" width="4" height="8" />
    <rect x="11" y="2" width="3" height="10" />
  </svg>
);

export const PixelPenToolIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" />
    <rect x="5" y="5" width="2" height="2" />
    <rect x="9" y="5" width="2" height="2" />
    <rect x="7" y="9" width="2" height="2" />
  </svg>
);

export const PixelRocketIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="7" y="1" width="2" height="3" />
    <rect x="5" y="4" width="6" height="6" />
    <rect x="3" y="8" width="2" height="4" />
    <rect x="11" y="8" width="2" height="4" />
    <rect x="6" y="11" width="4" height="3" />
  </svg>
);

export const PixelActivityIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="1" y="8" width="3" height="2" />
    <rect x="4" y="4" width="2" height="6" />
    <rect x="6" y="3" width="2" height="10" />
    <rect x="8" y="8" width="2" height="5" />
    <rect x="10" y="6" width="2" height="4" />
    <rect x="12" y="8" width="3" height="2" />
  </svg>
);

export const PixelCodeIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="4" y="5" width="2" height="2" />
    <rect x="2" y="7" width="2" height="2" />
    <rect x="4" y="9" width="2" height="2" />
    <rect x="10" y="5" width="2" height="2" />
    <rect x="12" y="7" width="2" height="2" />
    <rect x="10" y="9" width="2" height="2" />
    <rect x="7" y="4" width="2" height="8" />
  </svg>
);

export const PixelChipIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="4" y="4" width="8" height="8" />
    <rect x="6" y="6" width="4" height="4" fill="var(--tph-icon-cutout, #121417)" />
    <rect x="6" y="1" width="1" height="3" />
    <rect x="9" y="1" width="1" height="3" />
    <rect x="6" y="12" width="1" height="3" />
    <rect x="9" y="12" width="1" height="3" />
    <rect x="1" y="6" width="3" height="1" />
    <rect x="1" y="9" width="3" height="1" />
    <rect x="12" y="6" width="3" height="1" />
    <rect x="12" y="9" width="3" height="1" />
  </svg>
);

export const PixelDownloadIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="7" y="2" width="2" height="7" />
    <rect x="5" y="7" width="6" height="2" />
    <rect x="3" y="12" width="10" height="2" />
  </svg>
);

export const PixelUploadIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="7" y="5" width="2" height="7" />
    <rect x="5" y="3" width="6" height="2" />
    <rect x="3" y="12" width="10" height="2" />
  </svg>
);

export const PixelShieldIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="2" width="10" height="6" />
    <rect x="4" y="8" width="8" height="3" />
    <rect x="6" y="11" width="4" height="3" />
    <rect x="7" y="4" width="2" height="5" fill="var(--tph-icon-cutout, #121417)" />
  </svg>
);

export const PixelLinkIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="6" width="5" height="4" />
    <rect x="9" y="6" width="5" height="4" />
    <rect x="5" y="7" width="6" height="2" />
  </svg>
);

export const PixelZoomInIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="3" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" />
    <rect x="6" y="5" width="2" height="4" />
    <rect x="5" y="6" width="4" height="2" />
    <rect x="11" y="11" width="3" height="3" />
  </svg>
);

export const PixelZoomOutIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="3" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" />
    <rect x="5" y="6" width="4" height="2" />
    <rect x="11" y="11" width="3" height="3" />
  </svg>
);

export const PixelWifiOffIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={`pixel-icon ${className}`} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="3" y="4" width="10" height="2" />
    <rect x="5" y="7" width="6" height="2" />
    <rect x="7" y="10" width="2" height="2" />
    <rect x="2" y="12" width="2" height="2" fill="#E04F44" />
    <rect x="12" y="2" width="2" height="2" fill="#E04F44" />
  </svg>
);
