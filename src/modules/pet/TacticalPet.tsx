import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { clamp, getDesktopBoardFrame } from '@/utils/layout';
import { PetSprite, type PetAnimPose } from './PetSprites';

export const TacticalPet: React.FC = () => {
  const { t } = useTranslation();
  const viewport = useBoardStore((s) => s.viewport);
  const settings = useBoardStore((s) => s.settings);
  const todos = useBoardStore((s) => s.todos);
  const updatePet = useBoardStore((s) => s.updatePet);
  const petFeedbackToken = useBoardStore((s) => s.petFeedbackToken);
  const clearPetFeedback = useBoardStore((s) => s.clearPetFeedback);

  const pet = settings.pet;

  const patrolBounds = useMemo(() => {
    if (viewport.width < 1024 || pet.y > 0) {
      return {
        minX: 20,
        maxX: Math.max(40, viewport.width - 90),
      };
    }
    const { centerX, centerW } = getDesktopBoardFrame(viewport.width);
    const minX = centerX + 8;
    const maxX = Math.max(minX + 60, centerX + centerW - 74);
    return { minX, maxX };
  }, [viewport.width, pet.y]);

  const [patrolX, setPatrolX] = useState<number>(() =>
    clamp(pet?.x ?? patrolBounds.minX + 60, patrolBounds.minX, patrolBounds.maxX)
  );
  const [facingLeft, setFacingLeft] = useState(false);
  const [pose, setPose] = useState<PetAnimPose>('idle');
  const [speechText, setSpeechText] = useState<string | null>(null);

  const dirRef = useRef<1 | -1>(1);
  const pauseTicksRef = useRef<number>(0);
  const stepFlagRef = useRef<boolean>(false);
  const speechTimerRef = useRef<number | null>(null);
  const happyTimerRef = useRef<number | null>(null);

  const isLocked = settings.boardLocked;

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: 'tactical-pet-companion',
    disabled: isLocked,
    data: {
      kind: 'pet',
      id: 'tactical-pet-companion',
    },
  });

  useEffect(() => {
    if (pet?.x !== undefined) {
      setPatrolX(clamp(pet.x, patrolBounds.minX, patrolBounds.maxX));
    }
  }, [pet?.x, patrolBounds.minX, patrolBounds.maxX]);

  useEffect(() => {
    if (!petFeedbackToken || !pet?.enabled) return;
    setPose('happy');
    setSpeechText(petFeedbackToken.text);

    if (happyTimerRef.current) window.clearTimeout(happyTimerRef.current);
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);

    happyTimerRef.current = window.setTimeout(() => {
      setPose(pet.mode === 'sleep' ? 'sleep' : 'idle');
    }, 1500);

    speechTimerRef.current = window.setTimeout(() => {
      setSpeechText(null);
      clearPetFeedback();
    }, 2600);
  }, [petFeedbackToken, pet?.enabled, pet?.mode, clearPetFeedback]);

  useEffect(() => {
    if (!pet?.enabled) return;

    if (pet.mode === 'sleep') {
      setPose('sleep');
      return;
    }

    if (pet.mode === 'stay') {
      setPose((prev) => (prev === 'happy' ? 'happy' : 'idle'));
      return;
    }

    const timer = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      if (isDragging) return;

      if (pauseTicksRef.current > 0) {
        pauseTicksRef.current -= 1;
        setPose((prev) => (prev === 'happy' ? 'happy' : 'idle'));
        return;
      }

      if (Math.random() < 0.03) {
        pauseTicksRef.current = 8;
        if (Math.random() < 0.4) {
          dirRef.current = dirRef.current === 1 ? -1 : 1;
          setFacingLeft(dirRef.current === -1);
        }
        return;
      }

      stepFlagRef.current = !stepFlagRef.current;
      setPose((prev) =>
        prev === 'happy' ? 'happy' : stepFlagRef.current ? 'walkA' : 'walkB'
      );

      setPatrolX((prevX) => {
        let nextX = prevX + dirRef.current * 4;
        if (nextX >= patrolBounds.maxX) {
          nextX = patrolBounds.maxX;
          dirRef.current = -1;
          setFacingLeft(true);
        } else if (nextX <= patrolBounds.minX) {
          nextX = patrolBounds.minX;
          dirRef.current = 1;
          setFacingLeft(false);
        }
        return nextX;
      });
    }, 190);

    return () => window.clearInterval(timer);
  }, [pet?.enabled, pet?.mode, patrolBounds.minX, patrolBounds.maxX, isDragging]);

  useEffect(() => {
    return () => {
      if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);
      if (happyTimerRef.current) window.clearTimeout(happyTimerRef.current);
    };
  }, []);

  if (!pet?.enabled) return null;

  const defaultFloorY = Math.max(120, viewport.height - 134);
  const posY = pet.y > 0 ? clamp(pet.y, 20, viewport.height - 110) : defaultFloorY;
  const posX = clamp(patrolX, patrolBounds.minX, patrolBounds.maxX);

  const showQuickQuote = () => {
    const activeTasks = todos.filter((item) => item.status !== 'completed').length;
    const hour = new Date().getHours();

    let nextQuote = '';
    const roll = Math.random();
    if (roll < 0.35 && activeTasks > 0) {
      nextQuote = t.pet.quotesActive.replace('{n}', String(activeTasks));
    } else if (roll < 0.35 && activeTasks === 0 && todos.length > 0) {
      nextQuote = t.pet.quotesAllDone;
    } else if (hour >= 22 || hour < 5) {
      nextQuote = roll < 0.5 ? t.pet.quotesNight : t.pet.quotesIdle[0];
    } else {
      const idx = Math.floor(Math.random() * t.pet.quotesIdle.length);
      nextQuote = t.pet.quotesIdle[idx];
    }

    setPose('happy');
    setSpeechText(nextQuote);
    if (happyTimerRef.current) window.clearTimeout(happyTimerRef.current);
    if (speechTimerRef.current) window.clearTimeout(speechTimerRef.current);

    happyTimerRef.current = window.setTimeout(() => {
      setPose(pet.mode === 'sleep' ? 'sleep' : 'idle');
    }, 1200);
    speechTimerRef.current = window.setTimeout(() => {
      setSpeechText(null);
    }, 2800);
  };

  const cycleMode = (e: React.MouseEvent) => {
    e.stopPropagation();
    const order = ['roam', 'stay', 'sleep'] as const;
    const next = order[(order.indexOf(pet.mode) + 1) % order.length];
    updatePet({ mode: next, x: posX });
  };

  const translateStyle = CSS.Translate.toString(transform);

  return (
    <div
      ref={setNodeRef}
      data-testid="tactical-pet"
      style={{
        position: 'fixed',
        left: posX,
        top: posY,
        zIndex: isDragging ? 185 : 135,
        transform: translateStyle || undefined,
      }}
      className="group select-none flex flex-col items-center"
    >
      {speechText && (
        <div
          data-testid="pet-speech-bubble"
          className="pixel-shadow-sm mb-1.5 px-2.5 py-1 bg-[#252A33] border-2 border-black text-[#E2E6EC] whitespace-nowrap max-w-[230px] truncate font-label text-[10px]"
        >
          <span className="text-[#D9531E] mr-1">&gt;</span>
          {speechText}
        </div>
      )}

      {pose === 'sleep' && !speechText && (
        <div className="mb-0.5 font-label text-[10px] text-[#9BA3B0] tracking-widest">
          Zzz...
        </div>
      )}

      <button
        type="button"
        {...(isLocked ? {} : attributes)}
        {...(isLocked ? {} : listeners)}
        onClick={showQuickQuote}
        aria-label={`${pet.name} (${t.pet.types[pet.type]})`}
        className={`relative p-1 bg-transparent border-0 outline-none ${
          isLocked ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        <PetSprite
          type={pet.type}
          pose={pose}
          facingLeft={facingLeft}
          className={`w-14 h-14 ${
            (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit'
              ? 'drop-shadow-[0_0_8px_rgba(34,211,238,0.48)]'
              : 'drop-shadow-[2px_2px_0px_#000000]'
          }`}
        />
      </button>

      {!settings.cleanWallpaperMode && (
        <div className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-100 flex flex-col items-center gap-1 mt-0.5 bg-[#181B20] border-2 border-black pixel-shadow-sm px-2 py-1">
          <div className="flex items-center gap-1.5">
            <span className="font-label text-[9px] text-[#E09F3E]">
              {pet.name} · {t.pet.levelLabel} {pet.level}
            </span>
            <button
              type="button"
              onClick={cycleMode}
              className="px-1 bg-[#2F3642] border border-black font-label text-[9px] text-[#E2E6EC] hover:bg-[#D9531E] hover:text-[#121417]"
              title={t.pet.petMode}
            >
              {t.pet.modes[pet.mode]}
            </button>
          </div>
          <div className="w-24 h-2 bg-[#121417] border border-black p-[1px]">
            <div
              className="h-full pixel-progress-fill"
              style={{ width: `${Math.min(100, pet.xp)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
