import type { StickyNoteColor, TapeStyle } from '@/types';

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
