import React from 'react';
import { useBoardStore } from '@/stores/useBoardStore';

export const BoardDecorations: React.FC = () => {
  const settings = useBoardStore((s) => s.settings);
  const isCockpit = (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit';
  const showVectors = isCockpit && settings.showDecorations && settings.decorationStyle !== 'none';

  const bgOverlayUrl =
    settings.customBackgroundId &&
    (settings.customBackgroundId === 'tactical-scanlines' ||
      settings.customBackgroundId === 'radar-grid')
      ? `./backgrounds/${settings.customBackgroundId}.svg`
      : null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-[1]">
      {settings.customWallpaperDataUrl && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url("${settings.customWallpaperDataUrl}")` }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isCockpit
                ? 'radial-gradient(circle at center, rgba(5, 9, 17, 0.56) 0%, rgba(4, 7, 14, 0.78) 100%)'
                : 'rgba(18, 20, 23, 0.62)',
            }}
          />
        </>
      )}

      {showVectors && (
        <>
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-[0.17]"
          >
            <defs>
              <linearGradient id="cockpitSweepGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Central Cockpit Rangefinder & Orbital Compass Rings */}
            <circle
              cx="800"
              cy="430"
              r="220"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
            <circle
              cx="800"
              cy="430"
              r="285"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="0.75"
              strokeDasharray="24 14 4 14"
            />
            {/* Slow Radar Sweep Wedge */}
            {!settings.lowPowerMode && (
              <g className="cockpit-radar-sweep">
                <path
                  d="M 800 430 L 800 210 A 220 220 0 0 1 955 274 Z"
                  fill="url(#cockpitSweepGrad)"
                />
                <line
                  x1="800"
                  y1="430"
                  x2="800"
                  y2="210"
                  stroke="#22D3EE"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                />
              </g>
            )}
            {/* Horizontal Pitch Line */}
            <line
              x1="460"
              y1="430"
              x2="635"
              y2="430"
              stroke="#22D3EE"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            <line
              x1="965"
              y1="430"
              x2="1140"
              y2="430"
              stroke="#22D3EE"
              strokeWidth="1"
              strokeOpacity="0.65"
            />
            {/* Amber Axis Telemetry Ticks */}
            <line x1="800" y1="132" x2="800" y2="152" stroke="#F59E0B" strokeWidth="2" />
            <line x1="800" y1="708" x2="800" y2="728" stroke="#F59E0B" strokeWidth="2" />
            <line x1="500" y1="430" x2="520" y2="430" stroke="#F59E0B" strokeWidth="2" />
            <line x1="1080" y1="430" x2="1100" y2="430" stroke="#F59E0B" strokeWidth="2" />

            {/* Side Flight Pitch Ladders (Full Decoration Only) */}
            {settings.decorationStyle === 'full' && (
              <>
                <g stroke="#22D3EE" strokeWidth="1" strokeOpacity="0.5">
                  <line x1="48" y1="220" x2="68" y2="220" />
                  <line x1="48" y1="320" x2="62" y2="320" />
                  <line x1="48" y1="430" x2="76" y2="430" stroke="#F59E0B" />
                  <line x1="48" y1="540" x2="62" y2="540" />
                  <line x1="48" y1="640" x2="68" y2="640" />
                  <line x1="48" y1="220" x2="48" y2="640" strokeOpacity="0.3" />
                </g>
                <g stroke="#22D3EE" strokeWidth="1" strokeOpacity="0.5">
                  <line x1="1532" y1="220" x2="1552" y2="220" />
                  <line x1="1538" y1="320" x2="1552" y2="320" />
                  <line x1="1524" y1="430" x2="1552" y2="430" stroke="#F59E0B" />
                  <line x1="1538" y1="540" x2="1552" y2="540" />
                  <line x1="1532" y1="640" x2="1552" y2="640" />
                  <line x1="1552" y1="220" x2="1552" y2="640" strokeOpacity="0.3" />
                </g>
              </>
            )}
          </svg>

          {/* Subtle Corner Frame Telemetry Badges */}
          <div className="hidden lg:flex items-center justify-between absolute top-2 inset-x-4 font-title text-[9px] tracking-[0.18em] text-[#22D3EE]/35 uppercase">
            <span>COCKPIT // VECTOR-HUD</span>
            <span>TELEMETRY // ONLINE</span>
          </div>
        </>
      )}

      {bgOverlayUrl && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("${bgOverlayUrl}")`,
            backgroundRepeat: 'repeat',
            opacity: 0.45,
          }}
        />
      )}

      {settings.snapToGrid && !settings.boardLocked && (
        <div className="absolute inset-0 snap-grid-overlay opacity-75" />
      )}
    </div>
  );
};
