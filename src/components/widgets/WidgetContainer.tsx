import React, { useRef, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import {
  EyeOff,
  GripHorizontal,
  Lock,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';

interface WidgetContainerProps {
  widget: WidgetConfig;
  title: string;
  headerBgClass?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  headerActions?: React.ReactNode;
  tapeTone?: 'pink' | 'blue' | 'mint' | 'yellow';
}

export const WidgetContainer: React.FC<WidgetContainerProps> = ({
  widget,
  title,
  headerBgClass = 'bg-[var(--cdb-cream)]',
  icon,
  children,
  headerActions,
  tapeTone = 'blue',
}) => {
  const { t } = useTranslation();
  const viewport = useBoardStore((s) => s.viewport);
  const settings = useBoardStore((s) => s.settings);
  const bringWidgetToFront = useBoardStore((s) => s.bringWidgetToFront);
  const resizeWidget = useBoardStore((s) => s.resizeWidget);
  const toggleWidgetMinimize = useBoardStore((s) => s.toggleWidgetMinimize);
  const toggleWidgetMaximize = useBoardStore((s) => s.toggleWidgetMaximize);
  const toggleWidgetVisibility = useBoardStore((s) => s.toggleWidgetVisibility);
  const resetWidgetPosition = useBoardStore((s) => s.resetWidgetPosition);

  const [resizeDraft, setResizeDraft] = useState<{ width: number; height: number } | null>(
    null
  );
  const resizingRef = useRef(false);

  const isLocked = settings.boardLocked;
  const isMaximized = widget.maximized;

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: widget.id,
    disabled: isMaximized || isLocked,
    data: {
      kind: 'widget',
      id: widget.id,
    },
  });

  if (!widget.visible) return null;

  const effectiveWidth = isMaximized
    ? Math.max(320, viewport.width - 40)
    : resizeDraft?.width ?? widget.width;
  const effectiveHeight = isMaximized
    ? Math.max(280, viewport.height - 100)
    : widget.minimized
      ? 46
      : resizeDraft?.height ?? widget.height;

  const effectiveX = isMaximized ? 20 : widget.x;
  const effectiveY = isMaximized ? 16 : widget.y;

  const opacityRatio = Math.max(0.65, Math.min(1, settings.widgetOpacity / 100));

  const style: React.CSSProperties = {
    position: 'absolute',
    left: effectiveX,
    top: effectiveY,
    width: effectiveWidth,
    height: effectiveHeight,
    zIndex: isDragging ? widget.zIndex + 100 : widget.zIndex,
    transform: isMaximized ? undefined : CSS.Translate.toString(transform),
    opacity: isDragging ? 0.94 : 1,
    backgroundColor: settings.darkMode
      ? `rgba(54, 44, 38, ${opacityRatio})`
      : `rgba(255, 255, 255, ${opacityRatio})`,
    boxShadow: isDragging
      ? '0 20px 40px -10px rgba(92, 74, 57, 0.28)'
      : 'var(--cdb-shadow)',
    transition: isDragging || resizingRef.current ? 'none' : 'box-shadow 180ms ease',
  };

  const handleResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMaximized || widget.minimized || isLocked) return;
    e.stopPropagation();
    e.preventDefault();
    bringWidgetToFront(widget.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = widget.width;
    const startH = widget.height;
    resizingRef.current = true;

    const maxW = Math.max(widget.minWidth, viewport.width - widget.x - 16);
    const maxH = Math.max(widget.minHeight, viewport.height - widget.y - 84);

    let latestW = startW;
    let latestH = startH;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      latestW = Math.max(widget.minWidth, Math.min(maxW, Math.round(startW + dx)));
      latestH = Math.max(widget.minHeight, Math.min(maxH, Math.round(startH + dy)));
      setResizeDraft({ width: latestW, height: latestH });
    };

    const onPointerUp = () => {
      resizingRef.current = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      setResizeDraft(null);
      resizeWidget(widget.id, latestW, latestH);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const tapeClass =
    tapeTone === 'pink'
      ? 'washi-pink'
      : tapeTone === 'mint'
        ? 'washi-mint'
        : tapeTone === 'yellow'
          ? 'washi-yellow'
          : 'washi-blue';

  return (
    <motion.section
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: isDragging ? 0.94 : 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      onPointerDown={() => bringWidgetToFront(widget.id)}
      data-testid={`widget-${widget.type}`}
      aria-label={title}
      className="rounded-3xl border border-[var(--cdb-border)] backdrop-blur-md flex flex-col overflow-visible group"
    >
      {/* Decorative top washi tape */}
      {settings.showDecorations && settings.decorationStyle !== 'none' && !isMaximized && (
        <div
          aria-hidden="true"
          className={`washi-tape ${tapeClass} pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-20 rounded-sm -rotate-1 z-20`}
        />
      )}

      {/* Widget Header / Drag Handle */}
      <header
        className={`flex items-center justify-between gap-1.5 px-3 py-2 border-b border-[var(--cdb-border)] ${headerBgClass} ${
          widget.minimized ? 'rounded-3xl border-b-0' : 'rounded-t-3xl'
        } transition-colors`}
      >
        <div
          {...(isMaximized || isLocked ? {} : attributes)}
          {...(isMaximized || isLocked ? {} : listeners)}
          title={isLocked ? t.widgets.boardLockedHint : t.widgets.dragHint}
          className={`flex items-center gap-1.5 min-w-0 flex-1 ${
            isMaximized || isLocked ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          {isLocked ? (
            <Lock className="w-3.5 h-3.5 shrink-0 text-[var(--cdb-brown-muted)] opacity-70" />
          ) : (
            <GripHorizontal className="w-4 h-4 shrink-0 text-[var(--cdb-brown-muted)] opacity-70" />
          )}
          {icon && <span className="shrink-0">{icon}</span>}
          <h2 className="font-display text-sm font-semibold tracking-tight text-[var(--cdb-brown-dark)] truncate">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          {headerActions}
          {!isLocked && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                resetWidgetPosition(widget.id);
              }}
              title={t.widgets.resetPosition}
              aria-label={t.widgets.resetPosition}
              className="p-1 rounded-full text-[var(--cdb-brown-muted)] hover:text-[var(--cdb-brown-dark)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWidgetMinimize(widget.id);
            }}
            title={widget.minimized ? t.widgets.restore : t.widgets.minimize}
            aria-label={widget.minimized ? t.widgets.restore : t.widgets.minimize}
            className="p-1 rounded-full text-[var(--cdb-brown-muted)] hover:text-[var(--cdb-brown-dark)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {widget.minimized ? (
              <Plus className="w-3.5 h-3.5" />
            ) : (
              <Minus className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWidgetMaximize(widget.id);
            }}
            title={isMaximized ? t.widgets.restore : t.widgets.maximize}
            aria-label={isMaximized ? t.widgets.restore : t.widgets.maximize}
            className="p-1 rounded-full text-[var(--cdb-brown-muted)] hover:text-[var(--cdb-brown-dark)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {isMaximized ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWidgetVisibility(widget.id, false);
            }}
            title={t.widgets.hide}
            aria-label={t.widgets.hide}
            className="p-1 rounded-full text-[var(--cdb-brown-muted)] hover:text-rose-600 hover:bg-rose-500/10 transition-colors"
          >
            <EyeOff className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Body */}
      {!widget.minimized && (
        <div className="flex-1 min-h-0 overflow-hidden rounded-b-3xl flex flex-col">
          {children}
        </div>
      )}

      {/* Resize corner handle */}
      {!widget.minimized && !isMaximized && !isLocked && (
        <div
          onPointerDown={handleResizePointerDown}
          title={t.widgets.resizeHint}
          data-testid={`resize-handle-${widget.type}`}
          className="absolute bottom-1 right-1 w-5 h-5 cursor-nwse-resize flex items-end justify-end p-1 opacity-40 group-hover:opacity-90 transition-opacity z-20"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            className="text-[var(--cdb-brown)]"
            fill="none"
          >
            <path
              d="M9 1L1 9M9 5L5 9"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </motion.section>
  );
};
