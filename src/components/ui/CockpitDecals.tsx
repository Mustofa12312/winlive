import React from 'react';
import type { StickerKind } from '@/types';

interface CockpitDecalProps {
  kind: StickerKind;
  className?: string;
}

export const CockpitDecal: React.FC<CockpitDecalProps> = ({
  kind,
  className = 'w-10 h-10',
}) => {
  const normalized =
    kind === 'cloud'
      ? 'radar'
      : kind === 'matcha'
        ? 'coffee'
        : kind === 'flower'
          ? 'shield'
          : kind === 'star'
            ? 'medal'
            : kind === 'cat'
              ? 'tank'
              : kind === 'heart'
                ? 'sword'
                : kind;

  switch (normalized) {
    case 'radar':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="12" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.85" />
          <circle cx="16" cy="16" r="7" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M16 2v5M16 25v5M2 16h5M25 16h5" stroke="#22D3EE" strokeWidth="1.5" />
          <path d="M16 16L23 9" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2" fill="#F59E0B" />
          <circle cx="22" cy="10" r="1.5" fill="#34D399" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 3L6 7.2v7.3c0 6.5 4.2 11.4 10 14.5 5.8-3.1 10-8 10-14.5V7.2L16 3Z"
            fill="rgba(14, 116, 144, 0.25)"
            stroke="#22D3EE"
            strokeWidth="1.6"
          />
          <path d="M16 7.5v16M10.5 14h11" stroke="#F59E0B" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="16" cy="14" r="2.2" fill="#22D3EE" />
        </svg>
      );
    case 'sword':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M25 4l3 3-13 13-3-3L25 4Z"
            fill="rgba(34, 211, 238, 0.22)"
            stroke="#22D3EE"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9 17l6 6M6 26l4.5-4.5" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="20" r="1.5" fill="#F59E0B" />
        </svg>
      );
    case 'medal':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M11 4h10l-2 7h-6L11 4Z" fill="rgba(14, 116, 144, 0.45)" stroke="#22D3EE" strokeWidth="1.4" />
          <circle cx="16" cy="19" r="8" fill="rgba(245, 158, 11, 0.16)" stroke="#F59E0B" strokeWidth="1.8" />
          <path d="M16 14l1.6 3.2 3.4.5-2.5 2.4.6 3.4-3.1-1.6-3.1 1.6.6-3.4-2.5-2.4 3.4-.5L16 14Z" stroke="#22D3EE" strokeWidth="1.3" />
        </svg>
      );
    case 'coffee':
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect
            x="6"
            y="10"
            width="15"
            height="16"
            rx="2"
            fill="rgba(14, 116, 144, 0.25)"
            stroke="#22D3EE"
            strokeWidth="1.6"
          />
          <path d="M21 13h3.5a2.5 2.5 0 0 1 0 5H21" stroke="#22D3EE" strokeWidth="1.6" />
          <rect x="9" y="14" width="9" height="3" fill="#F59E0B" fillOpacity="0.85" />
          <path d="M10 6.5c0-1.5 1.5-2 1.5-3.5M15 6.5c0-1.5 1.5-2 1.5-3.5" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'tank':
    default:
      return (
        <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M4 18l5-8h14l5 8-12 6-12-6Z"
            fill="rgba(14, 116, 144, 0.28)"
            stroke="#22D3EE"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16 6l6 10-6 3-6-3 6-10Z" stroke="#38BDF8" strokeWidth="1.3" />
          <circle cx="16" cy="14" r="2" fill="#F59E0B" />
          <path d="M4 18h24" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 2" />
        </svg>
      );
  }
};
