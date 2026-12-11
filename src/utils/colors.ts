import type { StickyNoteColor } from '@/types';

export interface NoteColorStyle {
  bg: string;
  bgDark: string;
  accent: string;
  border: string;
  dot: string;
}

export const NOTE_COLORS: Record<StickyNoteColor, NoteColorStyle> = {
  pink: {
    bg: '#F6DDE9',
    bgDark: '#523945',
    accent: '#E8A5C4',
    border: 'rgba(180, 110, 145, 0.35)',
    dot: '#F0B6D2',
  },
  yellow: {
    bg: '#F8EDC9',
    bgDark: '#524831',
    accent: '#E5CA78',
    border: 'rgba(184, 152, 74, 0.35)',
    dot: '#F2D888',
  },
  green: {
    bg: '#E4EFD9',
    bgDark: '#384637',
    accent: '#AAC993',
    border: 'rgba(116, 152, 92, 0.35)',
    dot: '#BFE0A7',
  },
  blue: {
    bg: '#DFE9FA',
    bgDark: '#364357',
    accent: '#9EC0EC',
    border: 'rgba(104, 142, 196, 0.35)',
    dot: '#B2CCF2',
  },
  cream: {
    bg: '#FFF8EC',
    bgDark: '#443A32',
    accent: '#DFC7A7',
    border: 'rgba(156, 128, 96, 0.32)',
    dot: '#F5E4C8',
  },
  lavender: {
    bg: '#EAE3FA',
    bgDark: '#443B57',
    accent: '#B9A7EA',
    border: 'rgba(136, 114, 186, 0.35)',
    dot: '#C9B8F2',
  },
};

export const NOTE_COLOR_KEYS: StickyNoteColor[] = [
  'pink',
  'yellow',
  'green',
  'blue',
  'cream',
  'lavender',
];
