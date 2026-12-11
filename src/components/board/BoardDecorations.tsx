import React from 'react';
import { useBoardStore } from '@/stores/useBoardStore';

export const BoardDecorations: React.FC = () => {
  const settings = useBoardStore((s) => s.settings);

  if (!settings.showDecorations || settings.decorationStyle === 'none') {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-[1]">
      {/* Subtle corkboard inner frame for cream-cork theme */}
      {settings.boardTheme === 'cream-cork' && !settings.darkMode && (
        <div className="absolute inset-2 rounded-[28px] border-4 border-[#DFC7A7]/45 shadow-[inset_0_0_40px_rgba(128,107,87,0.08)]" />
      )}

      {settings.decorationStyle === 'full' && (
        <>
          {/* Top-left cute pastel sparkles & cloud */}
          <svg
            className="absolute top-5 left-5 w-20 h-16 opacity-65"
            viewBox="0 0 120 90"
            fill="none"
          >
            <path
              d="M28 64c-9 0-16-6.5-16-14.5 0-7 5.2-12.8 12.1-14.1C27 24.5 36.8 17 48.5 17c13.5 0 24.5 10 25.4 22.8 7.5 1.3 13.1 7.6 13.1 15.2 0 8.5-7 15-16 15H28z"
              fill="#FFFFFF"
              fillOpacity="0.85"
              stroke="#806B57"
              strokeOpacity="0.35"
              strokeWidth="2.5"
            />
            <circle cx="38" cy="46" r="2.2" fill="#806B57" fillOpacity="0.65" />
            <circle cx="54" cy="46" r="2.2" fill="#806B57" fillOpacity="0.65" />
            <path
              d="M43 51c2 2.2 4.5 2.2 6.5 0"
              stroke="#806B57"
              strokeOpacity="0.65"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M96 18l2.5 5.5L104 26l-5.5 2.5L96 34l-2.5-5.5L88 26l5.5-2.5L96 18z"
              fill="#F8EDC9"
              stroke="#806B57"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
          </svg>

          {/* Top-right cute matcha / teacup sticker */}
          <svg
            className="absolute top-5 right-6 w-16 h-16 opacity-65"
            viewBox="0 0 80 80"
            fill="none"
          >
            <rect
              x="18"
              y="32"
              width="36"
              height="28"
              rx="10"
              fill="#E4EFD9"
              stroke="#806B57"
              strokeOpacity="0.45"
              strokeWidth="2.5"
            />
            <path
              d="M54 38h6a6 6 0 0 1 0 12h-6"
              stroke="#806B57"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M28 22c0-4 4-4 4-8M39 20c0-4 4-4 4-8"
              stroke="#806B57"
              strokeOpacity="0.38"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="31" cy="45" r="2" fill="#806B57" fillOpacity="0.65" />
            <circle cx="41" cy="45" r="2" fill="#806B57" fillOpacity="0.65" />
            <path
              d="M34 50c1.5 1.5 3.5 1.5 5 0"
              stroke="#806B57"
              strokeOpacity="0.65"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>

          {/* Bottom-left pastel flower doodle */}
          <svg
            className="absolute bottom-20 left-6 w-14 h-14 opacity-55"
            viewBox="0 0 64 64"
            fill="none"
          >
            <circle cx="32" cy="16" r="9" fill="#F6DDE9" stroke="#806B57" strokeOpacity="0.35" strokeWidth="2" />
            <circle cx="46" cy="28" r="9" fill="#F6DDE9" stroke="#806B57" strokeOpacity="0.35" strokeWidth="2" />
            <circle cx="40" cy="44" r="9" fill="#F6DDE9" stroke="#806B57" strokeOpacity="0.35" strokeWidth="2" />
            <circle cx="24" cy="44" r="9" fill="#F6DDE9" stroke="#806B57" strokeOpacity="0.35" strokeWidth="2" />
            <circle cx="18" cy="28" r="9" fill="#F6DDE9" stroke="#806B57" strokeOpacity="0.35" strokeWidth="2" />
            <circle cx="32" cy="32" r="8" fill="#F8EDC9" stroke="#806B57" strokeOpacity="0.4" strokeWidth="2" />
          </svg>
        </>
      )}
    </div>
  );
};
