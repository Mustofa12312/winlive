import React from 'react';
import { useBoardStore } from '@/stores/useBoardStore';

interface IconProps {
  className?: string;
}

const CUTOUT = 'var(--tph-icon-cutout, #121417)';

function createDualIcon(
  defaultClassName: string,
  renderVector: () => React.ReactNode,
  renderPixel: () => React.ReactNode,
  pixelViewBox = '0 0 16 16',
  vectorViewBox = '0 0 16 16'
): React.FC<IconProps> {
  const DualIcon: React.FC<IconProps> = ({ className = defaultClassName }) => {
    const isCockpit = useBoardStore(
      (s) => (s.settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
    );

    if (isCockpit) {
      return (
        <svg
          className={`cockpit-icon ${className}`}
          viewBox={vectorViewBox}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
        >
          {renderVector()}
        </svg>
      );
    }

    return (
      <svg
        className={`pixel-icon ${className}`}
        viewBox={pixelViewBox}
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {renderPixel()}
      </svg>
    );
  };

  return DualIcon;
}

export const PixelGripIcon = createDualIcon(
  'w-3 h-3',
  () => (
    <>
      <circle cx="4.5" cy="3" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="7.5" cy="3" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="6" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="7.5" cy="6" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="9" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="7.5" cy="9" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="2" width="2" height="2" />
      <rect x="6" y="2" width="2" height="2" />
      <rect x="2" y="5" width="2" height="2" />
      <rect x="6" y="5" width="2" height="2" />
      <rect x="2" y="8" width="2" height="2" />
      <rect x="6" y="8" width="2" height="2" />
    </>
  ),
  '0 0 12 12',
  '0 0 12 12'
);

export const PixelClockIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.5v3.5l2.5 1.5" />
    </>
  ),
  () => (
    <>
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
    </>
  )
);

export const PixelTargetIcon = createDualIcon(
  'w-5 h-5',
  () => (
    <>
      <circle cx="8" cy="8" r="5" />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none" />
      <path d="M8 1v2M8 13v2M1 8h2M13 8h2" />
    </>
  ),
  () => (
    <>
      <rect x="7" y="1" width="2" height="4" />
      <rect x="7" y="11" width="2" height="4" />
      <rect x="1" y="7" width="4" height="2" />
      <rect x="11" y="7" width="4" height="2" />
      <rect x="5" y="5" width="6" height="6" />
      <rect x="7" y="7" width="2" height="2" fill={CUTOUT} />
    </>
  )
);

export const PixelMoonIcon = createDualIcon(
  'w-5 h-5',
  () => <path d="M13 10.2A5.5 5.5 0 0 1 5.8 3a5.5 5.5 0 1 0 7.2 7.2Z" />,
  () => (
    <>
      <rect x="6" y="2" width="4" height="2" />
      <rect x="4" y="4" width="4" height="2" />
      <rect x="3" y="6" width="3" height="4" />
      <rect x="4" y="10" width="4" height="2" />
      <rect x="6" y="12" width="5" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="11" y="3" width="1" height="2" />
      <rect x="12" y="5" width="1" height="1" />
    </>
  )
);

export const PixelSunIcon = createDualIcon(
  'w-5 h-5',
  () => (
    <>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" />
    </>
  ),
  () => (
    <>
      <rect x="7" y="1" width="2" height="2" />
      <rect x="7" y="13" width="2" height="2" />
      <rect x="1" y="7" width="2" height="2" />
      <rect x="13" y="7" width="2" height="2" />
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="5" y="5" width="6" height="6" />
    </>
  )
);

export const PixelCloudIcon = createDualIcon(
  'w-4 h-4',
  () => <path d="M4.5 12h7a2.5 2.5 0 0 0 .3-5A3.5 3.5 0 0 0 5 6.5a2.8 2.8 0 0 0-.5 5.5Z" />,
  () => (
    <>
      <rect x="6" y="4" width="5" height="2" />
      <rect x="4" y="6" width="9" height="2" />
      <rect x="2" y="8" width="12" height="4" />
    </>
  )
);

export const PixelRainIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <path d="M4 9.5h8a2.2 2.2 0 0 0 .2-4.4 3.2 3.2 0 0 0-6.2-.5A2.4 2.4 0 0 0 4 9.5Z" />
      <path d="M5 12l-1 2M8 12l-1 2M11 12l-1 2" />
    </>
  ),
  () => (
    <>
      <rect x="5" y="2" width="6" height="2" />
      <rect x="3" y="4" width="10" height="4" />
      <rect x="4" y="10" width="2" height="2" />
      <rect x="7" y="12" width="2" height="2" />
      <rect x="10" y="10" width="2" height="2" />
    </>
  )
);

export const PixelMinimizeIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M3 10h10" />,
  () => <rect x="3" y="10" width="10" height="2" />
);

export const PixelMaximizeIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <rect x="3" y="3" width="10" height="10" rx="1" />,
  () => (
    <>
      <rect x="3" y="3" width="10" height="2" />
      <rect x="3" y="3" width="2" height="10" />
      <rect x="11" y="3" width="2" height="10" />
      <rect x="3" y="11" width="10" height="2" />
    </>
  )
);

export const PixelRestoreIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <rect x="2.5" y="5.5" width="8" height="8" rx="1" />
      <path d="M5.5 5.5v-3h8v8h-3" />
    </>
  ),
  () => (
    <>
      <rect x="5" y="2" width="9" height="2" />
      <rect x="12" y="2" width="2" height="9" />
      <rect x="2" y="5" width="8" height="2" />
      <rect x="2" y="5" width="2" height="9" />
      <rect x="8" y="5" width="2" height="9" />
      <rect x="2" y="12" width="8" height="2" />
    </>
  )
);

export const PixelEyeIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <path d="M1.5 8s2.5-4 6.5-4 6.5 4 6.5 4-2.5 4-6.5 4-6.5-4-6.5-4Z" />
      <circle cx="8" cy="8" r="1.6" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="6" width="12" height="2" />
      <rect x="5" y="4" width="6" height="2" />
      <rect x="5" y="8" width="6" height="2" />
      <rect x="7" y="6" width="2" height="2" fill={CUTOUT} />
    </>
  )
);

export const PixelEyeOffIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <path d="M2 14L14 2" />
      <path d="M6.5 4.2A6.5 6.5 0 0 1 14.5 8s-1 1.6-2.8 2.8M9.5 11.8A6.5 6.5 0 0 1 1.5 8s.9-1.5 2.5-2.6" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="6" width="12" height="2" />
      <rect x="5" y="4" width="6" height="2" />
      <rect x="5" y="8" width="6" height="2" />
      <rect x="2" y="12" width="2" height="2" />
      <rect x="4" y="10" width="2" height="2" />
      <rect x="10" y="4" width="2" height="2" />
      <rect x="12" y="2" width="2" height="2" />
    </>
  )
);

export const PixelPlusIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M8 3v10M3 8h10" />,
  () => (
    <>
      <rect x="7" y="2" width="2" height="12" />
      <rect x="2" y="7" width="12" height="2" />
    </>
  )
);

export const PixelCloseIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />,
  () => (
    <>
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="5" y="5" width="2" height="2" />
      <rect x="9" y="5" width="2" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="5" y="9" width="2" height="2" />
      <rect x="9" y="9" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
    </>
  )
);

export const PixelCheckIcon = createDualIcon(
  'w-3 h-3',
  () => <path d="M2.5 6.2L5 8.8l4.5-5" />,
  () => (
    <>
      <rect x="2" y="6" width="2" height="2" />
      <rect x="4" y="8" width="2" height="2" />
      <rect x="6" y="6" width="2" height="2" />
      <rect x="8" y="4" width="2" height="2" />
    </>
  ),
  '0 0 12 12',
  '0 0 12 12'
);

export const PixelPencilIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M11 2.5l2.5 2.5-8 8H3v-2.5l8-8Z" />,
  () => (
    <>
      <rect x="10" y="2" width="4" height="2" />
      <rect x="8" y="4" width="4" height="2" />
      <rect x="6" y="6" width="4" height="2" />
      <rect x="4" y="8" width="4" height="2" />
      <rect x="2" y="10" width="4" height="2" />
      <rect x="2" y="12" width="2" height="2" />
    </>
  )
);

export const PixelTrashIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <path d="M2.5 4.5h11M6 4.5V2.8h4v1.7M4 4.5l.8 9h6.4l.8-9" />
      <path d="M6.8 7v4M9.2 7v4" />
    </>
  ),
  () => (
    <>
      <rect x="4" y="2" width="8" height="2" />
      <rect x="2" y="4" width="12" height="2" />
      <rect x="3" y="6" width="10" height="8" />
      <rect x="6" y="7" width="1" height="5" fill={CUTOUT} />
      <rect x="9" y="7" width="1" height="5" fill={CUTOUT} />
    </>
  )
);

export const PixelCopyIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <rect x="5" y="2.5" width="8.5" height="8.5" rx="1" />
      <path d="M2.5 5.5v8h8" />
    </>
  ),
  () => (
    <>
      <rect x="5" y="2" width="9" height="2" />
      <rect x="12" y="4" width="2" height="8" />
      <rect x="2" y="5" width="9" height="9" />
      <rect x="4" y="7" width="5" height="5" fill={CUTOUT} />
    </>
  )
);

export const PixelPinIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <path d="M5.5 2.5h5l-1 4 2.5 2.5H4L6.5 6.5l-1-4Z" />
      <path d="M8 9v5" />
    </>
  ),
  () => (
    <>
      <rect x="6" y="2" width="4" height="2" />
      <rect x="5" y="4" width="6" height="4" />
      <rect x="3" y="8" width="10" height="2" />
      <rect x="7" y="10" width="2" height="4" />
    </>
  )
);

export const PixelCalendarIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <rect x="2" y="3" width="12" height="11" rx="1" />
      <path d="M5 1.5v2.5M11 1.5v2.5M2 6.5h12" />
      <circle cx="5.5" cy="9.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="8" cy="9.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="10.5" cy="9.5" r="0.6" fill="currentColor" stroke="none" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="3" width="12" height="11" />
      <rect x="4" y="1" width="2" height="2" />
      <rect x="10" y="1" width="2" height="2" />
      <rect x="4" y="6" width="8" height="6" fill={CUTOUT} />
      <rect x="5" y="8" width="2" height="2" />
      <rect x="9" y="8" width="2" height="2" />
    </>
  )
);

export const PixelTaskListIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <path d="M6.5 4h7M6.5 8h7M6.5 12h7" />
      <path d="M2.5 4l1 1 1.5-1.8M2.5 8l1 1 1.5-1.8M2.5 12l1 1 1.5-1.8" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="3" width="3" height="3" />
      <rect x="7" y="4" width="7" height="2" />
      <rect x="2" y="7" width="3" height="3" />
      <rect x="7" y="8" width="7" height="2" />
      <rect x="2" y="11" width="3" height="3" />
      <rect x="7" y="12" width="7" height="2" />
    </>
  )
);

export const PixelNoteIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <path d="M3 2.5h10v8L10.5 13H3V2.5Z" />
      <path d="M5.5 6h5M5.5 8.5h3.5M10 10.5v2.5h2.5" />
    </>
  ),
  () => (
    <>
      <rect x="3" y="2" width="10" height="12" />
      <rect x="5" y="5" width="6" height="2" fill={CUTOUT} />
      <rect x="5" y="8" width="4" height="2" fill={CUTOUT} />
    </>
  )
);

export const PixelBellIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <path d="M12 10.5H4s1.2-1.2 1.2-4.2a2.8 2.8 0 0 1 5.6 0c0 3 1.2 4.2 1.2 4.2Z" />
      <path d="M6.8 12.8a1.5 1.5 0 0 0 2.4 0" />
    </>
  ),
  () => (
    <>
      <rect x="6" y="2" width="4" height="2" />
      <rect x="4" y="4" width="8" height="6" />
      <rect x="2" y="10" width="12" height="2" />
      <rect x="7" y="13" width="2" height="2" />
    </>
  )
);

export const PixelChevronLeftIcon = createDualIcon(
  'w-3 h-3',
  () => <path d="M10 3L5 8l5 5" />,
  () => (
    <>
      <rect x="9" y="3" width="2" height="2" />
      <rect x="7" y="5" width="2" height="2" />
      <rect x="5" y="7" width="2" height="2" />
      <rect x="7" y="9" width="2" height="2" />
      <rect x="9" y="11" width="2" height="2" />
    </>
  )
);

export const PixelChevronRightIcon = createDualIcon(
  'w-3 h-3',
  () => <path d="M6 3l5 5-5 5" />,
  () => (
    <>
      <rect x="5" y="3" width="2" height="2" />
      <rect x="7" y="5" width="2" height="2" />
      <rect x="9" y="7" width="2" height="2" />
      <rect x="7" y="9" width="2" height="2" />
      <rect x="5" y="11" width="2" height="2" />
    </>
  )
);

export const PixelArrowLeftIcon = createDualIcon(
  'w-3 h-3',
  () => <path d="M13 8H3m0 0l3.5-3.5M3 8l3.5 3.5" />,
  () => (
    <>
      <rect x="4" y="7" width="9" height="2" />
      <rect x="6" y="5" width="2" height="2" />
      <rect x="6" y="9" width="2" height="2" />
      <rect x="4" y="7" width="2" height="2" />
    </>
  )
);

export const PixelArrowRightIcon = createDualIcon(
  'w-3 h-3',
  () => <path d="M3 8h10m0 0L9.5 4.5M13 8l-3.5 3.5" />,
  () => (
    <>
      <rect x="3" y="7" width="9" height="2" />
      <rect x="8" y="5" width="2" height="2" />
      <rect x="8" y="9" width="2" height="2" />
    </>
  )
);

export const PixelResetIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <path d="M3 8a5 5 0 1 0 1.5-3.5L3 6" />
      <path d="M3 2.5V6h3.5" />
    </>
  ),
  () => (
    <>
      <rect x="4" y="2" width="7" height="2" />
      <rect x="2" y="4" width="2" height="7" />
      <rect x="4" y="12" width="8" height="2" />
      <rect x="11" y="2" width="2" height="4" />
      <rect x="9" y="4" width="4" height="2" />
    </>
  )
);

export const PixelGridIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <rect x="2.5" y="2.5" width="4" height="4" rx="0.6" />
      <rect x="9.5" y="2.5" width="4" height="4" rx="0.6" />
      <rect x="2.5" y="9.5" width="4" height="4" rx="0.6" />
      <rect x="9.5" y="9.5" width="4" height="4" rx="0.6" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="2" width="5" height="5" />
      <rect x="9" y="2" width="5" height="5" />
      <rect x="2" y="9" width="5" height="5" />
      <rect x="9" y="9" width="5" height="5" />
    </>
  )
);

export const PixelPaletteIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <circle cx="8" cy="8" r="5.5" />
      <circle cx="6" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="10" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="6.5" cy="10" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="9.8" cy="9.8" r="1.2" />
    </>
  ),
  () => (
    <>
      <rect x="3" y="3" width="10" height="8" />
      <rect x="5" y="11" width="6" height="2" />
      <rect x="5" y="5" width="2" height="2" fill={CUTOUT} />
      <rect x="9" y="5" width="2" height="2" fill={CUTOUT} />
    </>
  )
);

export const PixelLockIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <rect x="3" y="7" width="10" height="7" rx="1" />
      <path d="M5 7V4.8a3 3 0 0 1 6 0V7" />
      <path d="M8 9.8v1.8" />
    </>
  ),
  () => (
    <>
      <rect x="5" y="2" width="6" height="2" />
      <rect x="4" y="4" width="2" height="3" />
      <rect x="10" y="4" width="2" height="3" />
      <rect x="3" y="7" width="10" height="7" />
      <rect x="7" y="9" width="2" height="3" fill={CUTOUT} />
    </>
  )
);

export const PixelUnlockIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <rect x="3" y="7" width="10" height="7" rx="1" />
      <path d="M5 7V4.8a3 3 0 0 1 5.6-1.5" />
      <path d="M8 9.8v1.8" />
    </>
  ),
  () => (
    <>
      <rect x="5" y="2" width="6" height="2" />
      <rect x="4" y="4" width="2" height="3" />
      <rect x="3" y="7" width="10" height="7" />
      <rect x="7" y="9" width="2" height="3" fill={CUTOUT} />
    </>
  )
);

export const PixelSearchIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <circle cx="6.8" cy="6.8" r="4.3" />
      <path d="M10 10l3.5 3.5" />
    </>
  ),
  () => (
    <>
      <rect x="4" y="2" width="5" height="2" />
      <rect x="2" y="4" width="2" height="5" />
      <rect x="9" y="4" width="2" height="5" />
      <rect x="4" y="9" width="5" height="2" />
      <rect x="10" y="10" width="4" height="4" />
    </>
  )
);

export const PixelGithubIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <path d="M6 13c-3 1-3-1.5-4.2-1.8M10 14v-2.4a2.2 2.2 0 0 0-.6-1.6c2-.2 4.1-1 4.1-4.3a3.3 3.3 0 0 0-.9-2.3 3 3 0 0 0-.1-2.3s-.7-.2-2.4.9a8.3 8.3 0 0 0-4.2 0C4.2 1 3.5 1.1 3.5 1.1a3 3 0 0 0-.1 2.3 3.3 3.3 0 0 0-.9 2.3c0 3.3 2.1 4.1 4.1 4.3a2.2 2.2 0 0 0-.6 1.6V14" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="3" width="12" height="10" />
      <rect x="4" y="5" width="8" height="6" fill={CUTOUT} />
      <rect x="5" y="7" width="2" height="2" />
      <rect x="9" y="7" width="2" height="2" />
    </>
  )
);

export const PixelMusicIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <path d="M6 11.5V3.5l7-1.2v8" />
      <circle cx="4.5" cy="11.8" r="1.5" />
      <circle cx="11.5" cy="10.6" r="1.5" />
    </>
  ),
  () => (
    <>
      <rect x="6" y="2" width="7" height="2" />
      <rect x="6" y="2" width="2" height="9" />
      <rect x="11" y="2" width="2" height="8" />
      <rect x="3" y="10" width="4" height="3" />
      <rect x="9" y="9" width="4" height="3" />
    </>
  )
);

export const PixelGlobeIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <circle cx="8" cy="8" r="5.8" />
      <ellipse cx="8" cy="8" rx="2.5" ry="5.8" />
      <path d="M2.5 8h11" />
    </>
  ),
  () => (
    <>
      <rect x="4" y="2" width="8" height="2" />
      <rect x="2" y="4" width="12" height="8" />
      <rect x="4" y="12" width="8" height="2" />
      <rect x="7" y="4" width="2" height="8" fill={CUTOUT} />
      <rect x="2" y="7" width="12" height="2" fill={CUTOUT} />
    </>
  )
);

export const PixelStarIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <path d="M8 2l1.8 3.8 4.2.6-3 2.9.7 4.2L8 11.5l-3.7 2 .7-4.2-3-2.9 4.2-.6L8 2Z" />
  ),
  () => (
    <>
      <rect x="7" y="1" width="2" height="4" />
      <rect x="2" y="6" width="12" height="2" />
      <rect x="4" y="8" width="8" height="3" />
      <rect x="3" y="11" width="3" height="3" />
      <rect x="10" y="11" width="3" height="3" />
    </>
  )
);

export const PixelKanbanIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <rect x="2.2" y="2.5" width="3" height="11" rx="0.5" />
      <rect x="6.5" y="2.5" width="3" height="7" rx="0.5" />
      <rect x="10.8" y="2.5" width="3" height="9" rx="0.5" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="2" width="3" height="12" />
      <rect x="6" y="2" width="4" height="8" />
      <rect x="11" y="2" width="3" height="10" />
    </>
  )
);

export const PixelPenToolIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <rect x="2.5" y="2.5" width="11" height="11" rx="1" />
      <path d="M5 11l2.2-5 3.8-1-2 4.5-4 1.5Z" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="2" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="5" y="5" width="2" height="2" />
      <rect x="9" y="5" width="2" height="2" />
      <rect x="7" y="9" width="2" height="2" />
    </>
  )
);

export const PixelRocketIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <path d="M8 2c2.5 1.8 3.5 5 3.5 7.5H4.5C4.5 7 5.5 3.8 8 2Z" />
      <path d="M4.5 8.5L2.5 11v2l2.5-1.5M11.5 8.5l2 2.5v2l-2.5-1.5M6.5 12v2M9.5 12v2" />
    </>
  ),
  () => (
    <>
      <rect x="7" y="1" width="2" height="3" />
      <rect x="5" y="4" width="6" height="6" />
      <rect x="3" y="8" width="2" height="4" />
      <rect x="11" y="8" width="2" height="4" />
      <rect x="6" y="11" width="4" height="3" />
    </>
  )
);

export const PixelActivityIcon = createDualIcon(
  'w-4 h-4',
  () => <path d="M1.5 8.5h2.7l1.8-5 2.5 9 2-6 1.3 2h2.7" />,
  () => (
    <>
      <rect x="1" y="8" width="3" height="2" />
      <rect x="4" y="4" width="2" height="6" />
      <rect x="6" y="3" width="2" height="10" />
      <rect x="8" y="8" width="2" height="5" />
      <rect x="10" y="6" width="2" height="4" />
      <rect x="12" y="8" width="3" height="2" />
    </>
  )
);

export const PixelCodeIcon = createDualIcon(
  'w-4 h-4',
  () => <path d="M5 4.5L1.8 8 5 11.5M11 4.5L14.2 8 11 11.5M9.2 3L6.8 13" />,
  () => (
    <>
      <rect x="4" y="5" width="2" height="2" />
      <rect x="2" y="7" width="2" height="2" />
      <rect x="4" y="9" width="2" height="2" />
      <rect x="10" y="5" width="2" height="2" />
      <rect x="12" y="7" width="2" height="2" />
      <rect x="10" y="9" width="2" height="2" />
      <rect x="7" y="4" width="2" height="8" />
    </>
  )
);

export const PixelChipIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <rect x="4" y="4" width="8" height="8" rx="1" />
      <rect x="6.5" y="6.5" width="3" height="3" />
      <path d="M6 1.5V4M10 1.5V4M6 12v2.5M10 12v2.5M1.5 6H4M1.5 10H4M12 6h2.5M12 10h2.5" />
    </>
  ),
  () => (
    <>
      <rect x="4" y="4" width="8" height="8" />
      <rect x="6" y="6" width="4" height="4" fill={CUTOUT} />
      <rect x="6" y="1" width="1" height="3" />
      <rect x="9" y="1" width="1" height="3" />
      <rect x="6" y="12" width="1" height="3" />
      <rect x="9" y="12" width="1" height="3" />
      <rect x="1" y="6" width="3" height="1" />
      <rect x="1" y="9" width="3" height="1" />
      <rect x="12" y="6" width="3" height="1" />
      <rect x="12" y="9" width="3" height="1" />
    </>
  )
);

export const PixelDownloadIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M8 2.5v7.5m0 0l-3-3m3 3l3-3M3 13h10" />,
  () => (
    <>
      <rect x="7" y="2" width="2" height="7" />
      <rect x="5" y="7" width="6" height="2" />
      <rect x="3" y="12" width="10" height="2" />
    </>
  )
);

export const PixelUploadIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M8 10V2.5m0 0l-3 3m3-3l3 3M3 13h10" />,
  () => (
    <>
      <rect x="7" y="5" width="2" height="7" />
      <rect x="5" y="3" width="6" height="2" />
      <rect x="3" y="12" width="10" height="2" />
    </>
  )
);

export const PixelShieldIcon = createDualIcon(
  'w-4 h-4',
  () => (
    <>
      <path d="M8 2L3 4v4c0 3.2 2.1 5.4 5 6.2 2.9-.8 5-3 5-6.2V4L8 2Z" />
      <path d="M8 5.2v4.3" />
    </>
  ),
  () => (
    <>
      <rect x="3" y="2" width="10" height="6" />
      <rect x="4" y="8" width="8" height="3" />
      <rect x="6" y="11" width="4" height="3" />
      <rect x="7" y="4" width="2" height="5" fill={CUTOUT} />
    </>
  )
);

export const PixelLinkIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M6.5 10.5H4.8a2.5 2.5 0 0 1 0-5h1.7m3 0h1.7a2.5 2.5 0 0 1 0 5H9.5M5.5 8h5" />,
  () => (
    <>
      <rect x="2" y="6" width="5" height="4" />
      <rect x="9" y="6" width="5" height="4" />
      <rect x="5" y="7" width="6" height="2" />
    </>
  )
);

export const PixelZoomInIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <circle cx="7" cy="7" r="4.2" />
      <path d="M7 5v4M5 7h4M10.2 10.2l3.3 3.3" />
    </>
  ),
  () => (
    <>
      <rect x="3" y="3" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="6" y="5" width="2" height="4" />
      <rect x="5" y="6" width="4" height="2" />
      <rect x="11" y="11" width="3" height="3" />
    </>
  )
);

export const PixelZoomOutIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <circle cx="7" cy="7" r="4.2" />
      <path d="M5 7h4M10.2 10.2l3.3 3.3" />
    </>
  ),
  () => (
    <>
      <rect x="3" y="3" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="5" y="6" width="4" height="2" />
      <rect x="11" y="11" width="3" height="3" />
    </>
  )
);

export const PixelWifiOffIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <path d="M2.5 5.5a8 8 0 0 1 11 0M5 8a4.5 4.5 0 0 1 6 0M2 14L14 2" />
      <circle cx="8" cy="11.5" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  () => (
    <>
      <rect x="3" y="4" width="10" height="2" />
      <rect x="5" y="7" width="6" height="2" />
      <rect x="7" y="10" width="2" height="2" />
      <rect x="2" y="12" width="2" height="2" fill="#E04F44" />
      <rect x="12" y="2" width="2" height="2" fill="#E04F44" />
    </>
  )
);

export const PixelPlayIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M4.5 3l8 5-8 5V3Z" fill="currentColor" />,
  () => (
    <>
      <rect x="4" y="2" width="2" height="12" />
      <rect x="6" y="4" width="2" height="8" />
      <rect x="8" y="5" width="2" height="6" />
      <rect x="10" y="7" width="2" height="2" />
    </>
  )
);

export const PixelPauseIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => <path d="M5 3.5v9M11 3.5v9" />,
  () => (
    <>
      <rect x="4" y="3" width="3" height="10" />
      <rect x="9" y="3" width="3" height="10" />
    </>
  )
);

export const PixelImageIcon = createDualIcon(
  'w-3.5 h-3.5',
  () => (
    <>
      <rect x="2" y="3" width="12" height="10" rx="1" />
      <circle cx="5.5" cy="6.2" r="1" />
      <path d="M3 11.5l3-3 2.5 2 2-2.2 2.5 3.2" />
    </>
  ),
  () => (
    <>
      <rect x="2" y="3" width="12" height="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="5" width="2" height="2" />
      <rect x="4" y="9" width="8" height="2" />
    </>
  )
);
