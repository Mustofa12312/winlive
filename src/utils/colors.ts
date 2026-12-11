import type { StickyNoteColor, TapeStyle, UiStyleId } from '@/types';

export interface TacticalPlateStyle {
  cardBg: string;
  textColor: string;
  headlineColor: string;
  ditherClass: string;
  badgeText: string;
  dot: string;
  accentBg: string;
  accentText: string;
}

export const NOTE_COLORS: Record<StickyNoteColor, TacticalPlateStyle> = {
  pink: {
    cardBg: '#252A33',
    textColor: '#E2E6EC',
    headlineColor: '#E09F3E',
    ditherClass: 'dither-orange',
    badgeText: '[OPS-01]',
    dot: '#D9531E',
    accentBg: '#822700',
    accentText: '#FFDBCF',
  },
  blue: {
    cardBg: '#1E2229',
    textColor: '#E2E6EC',
    headlineColor: '#EEF4FF',
    ditherClass: 'dither-blue',
    badgeText: '[CLIPBOARD]',
    dot: '#2B4C7E',
    accentBg: '#1B3154',
    accentText: '#D6E3FF',
  },
  green: {
    cardBg: '#2D3A14',
    textColor: '#D4ECA2',
    headlineColor: '#F2F7E6',
    ditherClass: 'dither-olive',
    badgeText: '[QUEST LOG]',
    dot: '#4A5D23',
    accentBg: '#2D3A14',
    accentText: '#D4ECA2',
  },
  yellow: {
    cardBg: '#252A33',
    textColor: '#E2E6EC',
    headlineColor: '#E09F3E',
    ditherClass: 'dither-steel',
    badgeText: '[INTEL]',
    dot: '#E09F3E',
    accentBg: '#2F3642',
    accentText: '#E09F3E',
  },
  cream: {
    cardBg: '#1E2229',
    textColor: '#E2E6EC',
    headlineColor: '#E2E6EC',
    ditherClass: 'dither-steel',
    badgeText: '[METAL PLATE]',
    dot: '#4E5766',
    accentBg: '#2F3642',
    accentText: '#E2E6EC',
  },
  lavender: {
    cardBg: '#1B3154',
    textColor: '#D6E3FF',
    headlineColor: '#EEF4FF',
    ditherClass: 'dither-blue',
    badgeText: '[NIGHT OPS]',
    dot: '#2B4C7E',
    accentBg: '#1B3154',
    accentText: '#D6E3FF',
  },
};

export const NOTE_COLOR_KEYS: StickyNoteColor[] = [
  'pink',
  'blue',
  'green',
  'yellow',
  'cream',
  'lavender',
];

export const COCKPIT_NOTE_COLORS: Record<StickyNoteColor, TacticalPlateStyle> = {
  pink: {
    cardBg: 'rgba(18, 17, 26, 0.88)',
    textColor: '#E2E8F0',
    headlineColor: '#FBBF24',
    ditherClass: 'dither-orange',
    badgeText: '[CORE-01]',
    dot: '#F59E0B',
    accentBg: 'rgba(245, 158, 11, 0.16)',
    accentText: '#FDE68A',
  },
  blue: {
    cardBg: 'rgba(9, 20, 36, 0.88)',
    textColor: '#E0F2FE',
    headlineColor: '#38BDF8',
    ditherClass: 'dither-blue',
    badgeText: '[NAV-LOG]',
    dot: '#22D3EE',
    accentBg: 'rgba(6, 182, 212, 0.16)',
    accentText: '#A5F3FC',
  },
  green: {
    cardBg: 'rgba(8, 26, 26, 0.88)',
    textColor: '#D1FAE5',
    headlineColor: '#34D399',
    ditherClass: 'dither-olive',
    badgeText: '[SYS-LOG]',
    dot: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.16)',
    accentText: '#A7F3D0',
  },
  yellow: {
    cardBg: 'rgba(21, 20, 16, 0.88)',
    textColor: '#FEF3C7',
    headlineColor: '#FBBF24',
    ditherClass: 'dither-steel',
    badgeText: '[RECON]',
    dot: '#FBBF24',
    accentBg: 'rgba(245, 158, 11, 0.14)',
    accentText: '#FDE68A',
  },
  cream: {
    cardBg: 'rgba(12, 19, 31, 0.88)',
    textColor: '#E2E8F0',
    headlineColor: '#F1F5F9',
    ditherClass: 'dither-steel',
    badgeText: '[TITANIUM]',
    dot: '#94A3B8',
    accentBg: 'rgba(56, 189, 248, 0.12)',
    accentText: '#E2E8F0',
  },
  lavender: {
    cardBg: 'rgba(12, 18, 42, 0.88)',
    textColor: '#E0F2FE',
    headlineColor: '#7DD3FC',
    ditherClass: 'dither-blue',
    badgeText: '[DEEP-LINK]',
    dot: '#38BDF8',
    accentBg: 'rgba(14, 116, 144, 0.25)',
    accentText: '#BAE6FD',
  },
};

export function getNoteColors(
  uiStyle: UiStyleId = 'sci-fi-cockpit'
): Record<StickyNoteColor, TacticalPlateStyle> {
  return uiStyle === 'tactical-pixel' ? NOTE_COLORS : COCKPIT_NOTE_COLORS;
}

export function resolveDitherClass(tapeStyle: TapeStyle, fallback: string): string {
  switch (tapeStyle) {
    case 'dither-orange':
    case 'washi-pink':
      return 'dither-orange';
    case 'dither-blue':
    case 'washi-blue':
      return 'dither-blue';
    case 'dither-olive':
    case 'washi-mint':
      return 'dither-olive';
    case 'dither-steel':
    case 'washi-yellow':
      return 'dither-steel';
    default:
      return fallback;
  }
}
