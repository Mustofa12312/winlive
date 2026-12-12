import React, { useEffect, useRef, useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import {
  PixelEyeOffIcon,
  PixelGripIcon,
  PixelLockIcon,
  PixelMaximizeIcon,
  PixelMinimizeIcon,
  PixelPlusIcon,
  PixelResetIcon,
  PixelRestoreIcon,
} from '@/components/ui/PixelIcons';

interface WidgetContainerProps {
  widget: WidgetConfig;
  title: string;
  headerBgClass?: string;
  headerTextClass?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  headerActions?: React.ReactNode;
  ditherTone?: 'orange' | 'blue' | 'olive' | 'steel';
}

export const WidgetContainer: React.FC<WidgetContainerProps> = ({
  widget,
  title,
  headerBgClass = 'bg-[#2F3642]',
  headerTextClass = 'text-[#E2E6EC]',
  icon,
  children,
  headerActions,
  ditherTone = 'orange',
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
  const resizeCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => resizeCleanupRef.current?.();
  }, []);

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
    ? Math.max(320, viewport.width - 32)
    : resizeDraft?.width ?? widget.width;
  const effectiveHeight = isMaximized
    ? Math.max(280, viewport.height - 96)
    : widget.minimized
      ? 36
      : resizeDraft?.height ?? widget.height;

  const effectiveX = isMaximized ? 16 : widget.x;
  const effectiveY = isMaximized ? 16 : widget.y;

  const isCockpit = (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit';
  const opacityRatio = Math.max(0.75, Math.min(1, settings.widgetOpacity / 100));

  const style: React.CSSProperties = {
    position: 'absolute',
    left: effectiveX,
    top: effectiveY,
    width: effectiveWidth,
    height: effectiveHeight,
    zIndex: isDragging ? widget.zIndex + 100 : widget.zIndex,
    transform: isMaximized ? undefined : CSS.Translate.toString(transform),
    backgroundColor: isCockpit
      ? `rgba(11, 19, 34, ${Math.max(0.7, Number((opacityRatio * 0.86).toFixed(2)))})`
      : `rgba(37, 42, 51, ${opacityRatio})`,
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

    const cleanup = () => {
      resizingRef.current = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      resizeCleanupRef.current = null;
    };

    const onPointerUp = () => {
      cleanup();
      setResizeDraft(null);
      resizeWidget(widget.id, latestW, latestH);
    };

    resizeCleanupRef.current?.();
    resizeCleanupRef.current = cleanup;
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const ditherClass =
    ditherTone === 'blue'
      ? 'dither-blue'
      : ditherTone === 'olive'
        ? 'dither-olive'
        : ditherTone === 'steel'
          ? 'dither-steel'
          : 'dither-orange';

  return (
    <section
      ref={setNodeRef}
      style={style}
      onPointerDown={() => bringWidgetToFront(widget.id)}
      data-testid={`widget-${widget.type}`}
      aria-label={title}
      className="pixel-window border-2 border-black flex flex-col overflow-visible group"
    >
      {/* Top pixel dither tab OR glowing cockpit laser bar */}
      {settings.showDecorations && settings.decorationStyle !== 'none' && !isMaximized && (
        <div
          aria-hidden="true"
          className={
            isCockpit
              ? `${ditherClass} pointer-events-none absolute -top-[2px] left-1/2 -translate-x-1/2 h-[3px] w-28 z-20`
              : `${ditherClass} pointer-events-none absolute -top-[7px] left-1/2 -translate-x-1/2 h-2 w-20 border-2 border-black z-20`
          }
        />
      )}

      {/* Cockpit Vector Corner Reticle Brackets */}
      {isCockpit && settings.showDecorations && !isMaximized && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[1px] -left-[1px] w-2.5 h-2.5 border-t-[2px] border-l-[2px] border-[#22D3EE]/85 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[1px] -right-[1px] w-2.5 h-2.5 border-t-[2px] border-r-[2px] border-[#22D3EE]/85 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-2.5 h-2.5 border-b-[2px] border-l-[2px] border-[#22D3EE]/85 z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2.5 h-2.5 border-b-[2px] border-r-[2px] border-[#22D3EE]/85 z-20"
          />
        </>
      )}

      {/* Window Title Bar */}
      <header
        className={`h-9 shrink-0 flex items-center justify-between gap-2 px-3 border-b-2 border-black ${headerBgClass} ${headerTextClass} ${
          widget.minimized ? 'border-b-0' : ''
        }`}
      >
        <div
          {...(isMaximized || isLocked ? {} : attributes)}
          {...(isMaximized || isLocked ? {} : listeners)}
          title={isLocked ? t.widgets.boardLockedHint : t.widgets.dragHint}
          className={`flex items-center gap-2 min-w-0 flex-1 ${
            isMaximized || isLocked ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
          }`}
        >
          {isCockpit && (
            <span
              aria-hidden="true"
              className={`w-1 h-3.5 shrink-0 ${
                ditherTone === 'blue'
                  ? 'bg-[#22D3EE]'
                  : ditherTone === 'olive'
                    ? 'bg-[#10B981]'
                    : ditherTone === 'steel'
                      ? 'bg-[#94A3B8]'
                      : 'bg-[#F59E0B]'
              }`}
            />
          )}
          {isLocked ? (
            <PixelLockIcon className="w-3 h-3 shrink-0 opacity-80" />
          ) : (
            <PixelGripIcon className="w-3 h-3 shrink-0 opacity-75" />
          )}
          {icon && <span className="shrink-0">{icon}</span>}
          <h2 className="font-title text-[12px] font-bold tracking-normal truncate">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-1 shrink-0">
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
              className="p-1 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#E09F3E]"
            >
              <PixelResetIcon className="w-3.5 h-3.5" />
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
            className="p-1 hover:text-[#E09F3E]"
          >
            {widget.minimized ? (
              <PixelPlusIcon className="w-3.5 h-3.5" />
            ) : (
              <PixelMinimizeIcon className="w-3.5 h-3.5" />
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
            className="p-1 hover:text-[#E09F3E]"
          >
            {isMaximized ? (
              <PixelRestoreIcon className="w-3.5 h-3.5" />
            ) : (
              <PixelMaximizeIcon className="w-3.5 h-3.5" />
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
            className="p-1 hover:text-[#E04F44]"
          >
            <PixelEyeOffIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Body */}
      {!widget.minimized && (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          {children}
        </div>
      )}

      {/* Pixel Resize corner handle */}
      {!widget.minimized && !isMaximized && !isLocked && (
        <div
          onPointerDown={handleResizePointerDown}
          title={t.widgets.resizeHint}
          data-testid={`resize-handle-${widget.type}`}
          className="absolute bottom-1 right-1 w-4 h-4 cursor-nwse-resize flex items-end justify-end p-0.5 opacity-45 group-hover:opacity-100 z-20"
        >
          <svg className="pixel-icon w-2.5 h-2.5 text-[#E09F3E]" viewBox="0 0 8 8" fill="currentColor">
            <rect x="6" y="0" width="2" height="2" />
            <rect x="3" y="3" width="2" height="2" />
            <rect x="6" y="3" width="2" height="2" />
            <rect x="0" y="6" width="2" height="2" />
            <rect x="3" y="6" width="2" height="2" />
            <rect x="6" y="6" width="2" height="2" />
          </svg>
        </div>
      )}
    </section>
  );
};
