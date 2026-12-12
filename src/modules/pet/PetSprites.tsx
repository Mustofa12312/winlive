import React from 'react';
import type { PetType } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';

export type PetAnimPose = 'idle' | 'walkA' | 'walkB' | 'happy' | 'sleep';

interface PetSpriteProps {
  type: PetType;
  pose: PetAnimPose;
  facingLeft: boolean;
  className?: string;
}

export const PetSprite: React.FC<PetSpriteProps> = ({
  type,
  pose,
  facingLeft,
  className = 'w-14 h-14',
}) => {
  const isCockpit = useBoardStore(
    (s) => (s.settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
  );

  const pal = isCockpit
    ? {
        chassisDark: '#0A1220',
        chassisMid: '#132238',
        chassisLight: '#1E3A5F',
        armor: '#0E7490',
        armorDeep: '#083344',
        trim: '#F59E0B',
        accent: '#22D3EE',
        visorActive: '#22D3EE',
        visorHappy: '#34D399',
        visorSleep: '#64748B',
        blaster: '#38BDF8',
        shadow: '#020617',
      }
    : {
        chassisDark: '#252A33',
        chassisMid: '#2F3642',
        chassisLight: '#3A4250',
        armor: '#2B4C7E',
        armorDeep: '#1B3154',
        trim: '#D9531E',
        accent: '#E09F3E',
        visorActive: '#E09F3E',
        visorHappy: '#6E9B3B',
        visorSleep: '#4E5766',
        blaster: '#E09F3E',
        shadow: '#000000',
      };

  const flipStyle: React.CSSProperties = facingLeft ? { transform: 'scaleX(-1)' } : {};
  const shapeMode = isCockpit ? 'geometricPrecision' : 'crispEdges';
  const svgClass = `${isCockpit ? 'cockpit-icon' : 'pixel-icon'} ${className}`;

  if (type === 'drone') {
    const rotorOffset = pose === 'walkA' || pose === 'happy' ? 1 : 0;
    const bobY = pose === 'sleep' ? 3 : pose === 'happy' ? -2 : pose === 'walkA' ? -1 : 0;
    return (
      <svg
        className={svgClass}
        viewBox="0 0 20 20"
        style={flipStyle}
        shapeRendering={shapeMode}
        aria-hidden="true"
      >
        <g transform={`translate(0, ${bobY})`}>
          <rect x={2 + rotorOffset} y="3" width="5" height="1" fill="#9BA3B0" />
          <rect x={13 - rotorOffset} y="3" width="5" height="1" fill="#9BA3B0" />
          <rect x="4" y="4" width="1" height="2" fill="#4E5766" />
          <rect x="15" y="4" width="1" height="2" fill="#4E5766" />
          <rect x="3" y="6" width="14" height="2" fill={pal.chassisMid} />
          <rect x="6" y="5" width="8" height="7" fill={pal.chassisDark} />
          <rect x="7" y="4" width="6" height="1" fill="#4E5766" />
          <rect x="5" y="7" width="10" height="4" fill={pal.armor} />
          <rect x="8" y="8" width="5" height="2" fill="#04080F" />
          <rect
            x={pose === 'sleep' ? 9 : 10}
            y="8"
            width={pose === 'sleep' ? 2 : 3}
            height={pose === 'sleep' ? 1 : 2}
            fill={
              pose === 'sleep'
                ? pal.visorSleep
                : pose === 'happy'
                  ? pal.visorHappy
                  : isCockpit
                    ? pal.visorActive
                    : pal.trim
            }
          />
          <rect x="9" y="2" width="1" height="2" fill={pal.accent} />
          {pose !== 'sleep' && (
            <>
              <rect x="8" y="13" width="4" height="1" fill={pal.trim} />
              <rect
                x="9"
                y="14"
                width="2"
                height={pose === 'happy' ? 2 : 1}
                fill={pal.accent}
              />
            </>
          )}
        </g>
      </svg>
    );
  }

  if (type === 'cat') {
    if (pose === 'sleep') {
      return (
        <svg
          className={svgClass}
          viewBox="0 0 20 20"
          style={flipStyle}
          shapeRendering={shapeMode}
          aria-hidden="true"
        >
          <rect x="5" y="12" width="10" height="5" fill="#0B1322" />
          <rect x="4" y="13" width="12" height="3" fill={pal.chassisDark} />
          <rect x="6" y="10" width="2" height="2" fill={pal.chassisDark} />
          <rect x="10" y="10" width="2" height="2" fill={pal.chassisDark} />
          <rect x="6" y="11" width="6" height="4" fill={pal.chassisMid} />
          <rect x="7" y="13" width="2" height="1" fill={pal.visorActive} />
          <rect x="10" y="13" width="2" height="1" fill={pal.visorActive} />
          <rect x="5" y="15" width="7" height="1" fill={pal.trim} />
          <rect x="15" y="14" width="2" height="2" fill={pal.chassisMid} />
        </svg>
      );
    }
    const legShift = pose === 'walkA' ? 1 : pose === 'walkB' ? -1 : 0;
    const jumpY = pose === 'happy' ? -2 : 0;
    return (
      <svg
        className={svgClass}
        viewBox="0 0 20 20"
        style={flipStyle}
        shapeRendering={shapeMode}
        aria-hidden="true"
      >
        <g transform={`translate(0, ${jumpY})`}>
          <rect x="2" y={pose === 'walkB' ? 8 : 9} width="2" height="4" fill={pal.chassisMid} />
          <rect x="3" y="11" width="3" height="2" fill={pal.chassisDark} />
          <rect x="5" y="10" width="8" height="5" fill={pal.chassisDark} />
          <rect x="6" y="11" width="6" height="3" fill={pal.chassisMid} />
          <rect x="11" y="10" width="2" height="4" fill={pal.trim} />
          <rect x="11" y="4" width="2" height="2" fill={pal.chassisMid} />
          <rect x="15" y="4" width="2" height="2" fill={pal.chassisMid} />
          <rect x="11" y="6" width="6" height="5" fill={pal.chassisDark} />
          <rect
            x="13"
            y="8"
            width="1"
            height="1"
            fill={pose === 'happy' ? pal.visorHappy : pal.visorActive}
          />
          <rect
            x="16"
            y="8"
            width="1"
            height="1"
            fill={pose === 'happy' ? pal.visorHappy : pal.visorActive}
          />
          <rect x={6 + legShift} y="15" width="2" height="3" fill={pal.armorDeep} />
          <rect x={11 - legShift} y="15" width="2" height="3" fill={pal.armorDeep} />
        </g>
      </svg>
    );
  }

  if (type === 'mech') {
    const legA = pose === 'walkA' ? -1 : pose === 'walkB' ? 1 : 0;
    const jumpY = pose === 'happy' ? -2 : pose === 'sleep' ? 2 : 0;
    const torsoOuter = isCockpit ? pal.armor : '#4A5D23';
    const torsoInner = isCockpit ? pal.armorDeep : '#2D3A14';
    return (
      <svg
        className={svgClass}
        viewBox="0 0 20 20"
        style={flipStyle}
        shapeRendering={shapeMode}
        aria-hidden="true"
      >
        <g transform={`translate(0, ${jumpY})`}>
          <rect x="9" y="2" width="1" height="2" fill={pal.accent} />
          <rect x="8" y="1" width="2" height="1" fill={pal.trim} />
          <rect x="5" y="4" width="10" height="8" fill={torsoOuter} />
          <rect x="6" y="5" width="8" height="6" fill={torsoInner} />
          <rect x="8" y="6" width="6" height="3" fill="#04080F" />
          <rect
            x="9"
            y="7"
            width="4"
            height="1"
            fill={
              pose === 'sleep'
                ? pal.visorSleep
                : isCockpit
                  ? pal.visorActive
                  : pal.trim
            }
          />
          <rect x="3" y="7" width="2" height="4" fill={pal.chassisMid} />
          <rect x="15" y="7" width="3" height="3" fill={pal.chassisMid} />
          <rect x="17" y="8" width="2" height="1" fill={pal.blaster} />
          <rect x="6" y="12" width="8" height="2" fill={pal.chassisDark} />
          <rect
            x="6"
            y={14 + (pose === 'sleep' ? 0 : legA)}
            width="3"
            height="4"
            fill={pal.chassisMid}
          />
          <rect
            x="11"
            y={14 - (pose === 'sleep' ? 0 : legA)}
            width="3"
            height="4"
            fill={pal.chassisMid}
          />
          <rect
            x="5"
            y={17 + (pose === 'sleep' ? 0 : legA)}
            width="4"
            height="1"
            fill={pal.shadow}
          />
          <rect
            x="11"
            y={17 - (pose === 'sleep' ? 0 : legA)}
            width="4"
            height="1"
            fill={pal.shadow}
          />
        </g>
      </svg>
    );
  }

  // Default: K-9 Cyber Dog ('dog')
  if (pose === 'sleep') {
    return (
      <svg
        className={svgClass}
        viewBox="0 0 20 20"
        style={flipStyle}
        shapeRendering={shapeMode}
        aria-hidden="true"
      >
        <rect x="4" y="12" width="11" height="5" fill={pal.armor} />
        <rect x="5" y="13" width="7" height="3" fill={pal.armorDeep} />
        <rect x="12" y="10" width="5" height="6" fill={pal.chassisMid} />
        <rect x="12" y="9" width="2" height="2" fill={pal.armor} />
        <rect x="14" y="13" width="2" height="1" fill={pal.visorSleep} />
        <rect x="11" y="12" width="2" height="4" fill={pal.trim} />
      </svg>
    );
  }

  const walkShift = pose === 'walkA' ? 1 : pose === 'walkB' ? -1 : 0;
  const jumpY = pose === 'happy' ? -2 : 0;

  return (
    <svg
      className={svgClass}
      viewBox="0 0 20 20"
      style={flipStyle}
      shapeRendering={shapeMode}
      aria-hidden="true"
    >
      <g transform={`translate(0, ${jumpY})`}>
        <rect x="2" y={pose === 'walkB' ? 8 : 9} width="2" height="3" fill={pal.trim} />
        <rect x="3" y="10" width="2" height="2" fill={pal.armor} />
        <rect x="4" y="9" width="9" height="6" fill={pal.armor} />
        <rect x="5" y="10" width="6" height="4" fill={pal.armorDeep} />
        <rect x="11" y="9" width="2" height="5" fill={pal.trim} />
        <rect x="12" y="4" width="2" height="2" fill={pal.armor} />
        <rect x="15" y="4" width="2" height="2" fill={pal.armor} />
        <rect x="12" y="6" width="6" height="5" fill={pal.chassisMid} />
        <rect x="16" y="8" width="3" height="3" fill={pal.chassisLight} />
        <rect x="14" y="7" width="3" height="2" fill="#04080F" />
        <rect
          x="15"
          y="7"
          width="2"
          height="2"
          fill={pose === 'happy' ? pal.visorHappy : pal.visorActive}
        />
        <rect x="18" y="8" width="1" height="1" fill={pal.shadow} />
        <rect x={5 + walkShift} y="15" width="2" height="3" fill={pal.chassisDark} />
        <rect x={11 - walkShift} y="15" width="2" height="3" fill={pal.chassisDark} />
      </g>
    </svg>
  );
};
