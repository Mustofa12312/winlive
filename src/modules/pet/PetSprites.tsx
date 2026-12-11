import React from 'react';
import type { PetType } from '@/types';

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
  const flipStyle: React.CSSProperties = facingLeft
    ? { transform: 'scaleX(-1)' }
    : {};

  if (type === 'drone') {
    const rotorOffset = pose === 'walkA' || pose === 'happy' ? 1 : 0;
    const bobY = pose === 'sleep' ? 3 : pose === 'happy' ? -2 : pose === 'walkA' ? -1 : 0;
    return (
      <svg
        className={`pixel-icon ${className}`}
        viewBox="0 0 20 20"
        style={flipStyle}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <g transform={`translate(0, ${bobY})`}>
          {/* Top rotors */}
          <rect x={2 + rotorOffset} y="3" width="5" height="1" fill="#9BA3B0" />
          <rect x={13 - rotorOffset} y="3" width="5" height="1" fill="#9BA3B0" />
          <rect x="4" y="4" width="1" height="2" fill="#4E5766" />
          <rect x="15" y="4" width="1" height="2" fill="#4E5766" />
          {/* Arms */}
          <rect x="3" y="6" width="14" height="2" fill="#2F3642" />
          {/* Core chassis */}
          <rect x="6" y="5" width="8" height="7" fill="#252A33" />
          <rect x="7" y="4" width="6" height="1" fill="#4E5766" />
          <rect x="5" y="7" width="10" height="4" fill="#2B4C7E" />
          {/* Scanner visor */}
          <rect x="8" y="8" width="5" height="2" fill="#121417" />
          <rect
            x={pose === 'sleep' ? 9 : 10}
            y="8"
            width={pose === 'sleep' ? 2 : 3}
            height={pose === 'sleep' ? 1 : 2}
            fill={pose === 'sleep' ? '#4E5766' : pose === 'happy' ? '#6E9B3B' : '#D9531E'}
          />
          {/* Antenna */}
          <rect x="9" y="2" width="1" height="2" fill="#E09F3E" />
          {/* Thruster glow */}
          {pose !== 'sleep' && (
            <>
              <rect x="8" y="13" width="4" height="1" fill="#D9531E" />
              <rect x="9" y="14" width="2" height={pose === 'happy' ? 2 : 1} fill="#E09F3E" />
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
          className={`pixel-icon ${className}`}
          viewBox="0 0 20 20"
          style={flipStyle}
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Curled shadow cat */}
          <rect x="5" y="12" width="10" height="5" fill="#1E2229" />
          <rect x="4" y="13" width="12" height="3" fill="#252A33" />
          <rect x="6" y="10" width="2" height="2" fill="#252A33" />
          <rect x="10" y="10" width="2" height="2" fill="#252A33" />
          <rect x="6" y="11" width="6" height="4" fill="#2F3642" />
          <rect x="7" y="13" width="2" height="1" fill="#E09F3E" />
          <rect x="10" y="13" width="2" height="1" fill="#E09F3E" />
          <rect x="5" y="15" width="7" height="1" fill="#D9531E" />
          <rect x="15" y="14" width="2" height="2" fill="#2F3642" />
        </svg>
      );
    }
    const legShift = pose === 'walkA' ? 1 : pose === 'walkB' ? -1 : 0;
    const jumpY = pose === 'happy' ? -2 : 0;
    return (
      <svg
        className={`pixel-icon ${className}`}
        viewBox="0 0 20 20"
        style={flipStyle}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <g transform={`translate(0, ${jumpY})`}>
          {/* Tail */}
          <rect x="2" y={pose === 'walkB' ? 8 : 9} width="2" height="4" fill="#2F3642" />
          <rect x="3" y="11" width="3" height="2" fill="#252A33" />
          {/* Body */}
          <rect x="5" y="10" width="8" height="5" fill="#252A33" />
          <rect x="6" y="11" width="6" height="3" fill="#2F3642" />
          {/* Tactical collar */}
          <rect x="11" y="10" width="2" height="4" fill="#D9531E" />
          {/* Head & ears */}
          <rect x="11" y="4" width="2" height="2" fill="#2F3642" />
          <rect x="15" y="4" width="2" height="2" fill="#2F3642" />
          <rect x="11" y="6" width="6" height="5" fill="#252A33" />
          {/* Amber visor eyes */}
          <rect x="13" y="8" width="1" height="1" fill="#E09F3E" />
          <rect x="16" y="8" width="1" height="1" fill="#E09F3E" />
          {/* Legs */}
          <rect x={6 + legShift} y="15" width="2" height="3" fill="#1E2229" />
          <rect x={11 - legShift} y="15" width="2" height="3" fill="#1E2229" />
        </g>
      </svg>
    );
  }

  if (type === 'mech') {
    const legA = pose === 'walkA' ? -1 : pose === 'walkB' ? 1 : 0;
    const jumpY = pose === 'happy' ? -2 : pose === 'sleep' ? 2 : 0;
    return (
      <svg
        className={`pixel-icon ${className}`}
        viewBox="0 0 20 20"
        style={flipStyle}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <g transform={`translate(0, ${jumpY})`}>
          {/* Antenna */}
          <rect x="9" y="2" width="1" height="2" fill="#E09F3E" />
          <rect x="8" y="1" width="2" height="1" fill="#D9531E" />
          {/* Armored torso */}
          <rect x="5" y="4" width="10" height="8" fill="#4A5D23" />
          <rect x="6" y="5" width="8" height="6" fill="#2D3A14" />
          {/* Visor */}
          <rect x="8" y="6" width="6" height="3" fill="#121417" />
          <rect
            x="9"
            y="7"
            width="4"
            height="1"
            fill={pose === 'sleep' ? '#4E5766' : '#D9531E'}
          />
          {/* Arms / Blaster */}
          <rect x="3" y="7" width="2" height="4" fill="#2F3642" />
          <rect x="15" y="7" width="3" height="3" fill="#2F3642" />
          <rect x="17" y="8" width="2" height="1" fill="#E09F3E" />
          {/* Pelvis & Legs */}
          <rect x="6" y="12" width="8" height="2" fill="#252A33" />
          <rect x="6" y={14 + (pose === 'sleep' ? 0 : legA)} width="3" height="4" fill="#2F3642" />
          <rect x="11" y={14 - (pose === 'sleep' ? 0 : legA)} width="3" height="4" fill="#2F3642" />
          <rect x="5" y={17 + (pose === 'sleep' ? 0 : legA)} width="4" height="1" fill="#000000" />
          <rect x="11" y={17 - (pose === 'sleep' ? 0 : legA)} width="4" height="1" fill="#000000" />
        </g>
      </svg>
    );
  }

  // Default: K-9 Cyber Dog ('dog')
  if (pose === 'sleep') {
    return (
      <svg
        className={`pixel-icon ${className}`}
        viewBox="0 0 20 20"
        style={flipStyle}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="4" y="12" width="11" height="5" fill="#2B4C7E" />
        <rect x="5" y="13" width="7" height="3" fill="#1B3154" />
        <rect x="12" y="10" width="5" height="6" fill="#2F3642" />
        <rect x="12" y="9" width="2" height="2" fill="#2B4C7E" />
        <rect x="14" y="13" width="2" height="1" fill="#4E5766" />
        <rect x="11" y="12" width="2" height="4" fill="#D9531E" />
      </svg>
    );
  }

  const walkShift = pose === 'walkA' ? 1 : pose === 'walkB' ? -1 : 0;
  const jumpY = pose === 'happy' ? -2 : 0;

  return (
    <svg
      className={`pixel-icon ${className}`}
      viewBox="0 0 20 20"
      style={flipStyle}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <g transform={`translate(0, ${jumpY})`}>
        {/* Wagging Antenna Tail */}
        <rect x="2" y={pose === 'walkB' ? 8 : 9} width="2" height="3" fill="#D9531E" />
        <rect x="3" y="10" width="2" height="2" fill="#2B4C7E" />
        {/* Armored K-9 Body */}
        <rect x="4" y="9" width="9" height="6" fill="#2B4C7E" />
        <rect x="5" y="10" width="6" height="4" fill="#1B3154" />
        {/* Tactical Collar */}
        <rect x="11" y="9" width="2" height="5" fill="#D9531E" />
        {/* Head & Ears */}
        <rect x="12" y="4" width="2" height="2" fill="#2B4C7E" />
        <rect x="15" y="4" width="2" height="2" fill="#2B4C7E" />
        <rect x="12" y="6" width="6" height="5" fill="#2F3642" />
        <rect x="16" y="8" width="3" height="3" fill="#3A4250" />
        {/* Glowing Visor Eye */}
        <rect x="14" y="7" width="3" height="2" fill="#121417" />
        <rect x="15" y="7" width="2" height="2" fill={pose === 'happy' ? '#6E9B3B' : '#E09F3E'} />
        {/* Nose */}
        <rect x="18" y="8" width="1" height="1" fill="#000000" />
        {/* Legs */}
        <rect x={5 + walkShift} y="15" width="2" height="3" fill="#252A33" />
        <rect x={11 - walkShift} y="15" width="2" height="3" fill="#252A33" />
      </g>
    </svg>
  );
};
