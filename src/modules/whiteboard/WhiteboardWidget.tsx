import React, { useState } from 'react';
import {
  DndContext,
  PointerSensor,
  useDraggable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import type { WhiteboardNode, WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { getNoteColors } from '@/utils/colors';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelLinkIcon,
  PixelPenToolIcon,
  PixelResetIcon,
  PixelTrashIcon,
  PixelZoomInIcon,
  PixelZoomOutIcon,
} from '@/components/ui/PixelIcons';

interface DraggableNodeProps {
  node: WhiteboardNode;
  connectMode: boolean;
  isSelectedSource: boolean;
  onSelectForConnect: (id: string) => void;
  onChangeText: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

const DraggableNode: React.FC<DraggableNodeProps> = ({
  node,
  connectMode,
  isSelectedSource,
  onSelectForConnect,
  onChangeText,
  onDelete,
}) => {
  const { t } = useTranslation();
  const uiStyle = useBoardStore((s) => s.settings.uiStyle);
  const noteColors = getNoteColors(uiStyle);
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: node.id,
  });

  const palette = noteColors[node.color] ?? noteColors.yellow;
  const style: React.CSSProperties = {
    position: 'absolute',
    left: node.x,
    top: node.y,
    width: 156,
    zIndex: isDragging ? 40 : 10,
    transform: CSS.Translate.toString(transform),
    backgroundColor:
      node.kind === 'text'
        ? uiStyle === 'tactical-pixel'
          ? '#1E2229'
          : 'rgba(8, 15, 28, 0.88)'
        : palette.cardBg,
    color: palette.textColor,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(e) => {
        if (connectMode) {
          e.stopPropagation();
          onSelectForConnect(node.id);
        }
      }}
      className={`p-2 border-2 pixel-shadow-sm group/node ${
        isSelectedSource ? 'border-[#D9531E]' : 'border-black'
      }`}
    >
      <div className="flex items-center justify-between gap-1 mb-1">
        <span
          {...attributes}
          {...listeners}
          className="font-label text-[9px] text-[#E09F3E] cursor-grab active:cursor-grabbing flex-1 uppercase"
        >
          [{node.kind}]
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(node.id);
          }}
          title={t.whiteboard.deleteNode}
          className="p-0.5 opacity-0 group-hover/node:opacity-100 hover:text-[#E04F44]"
        >
          <PixelTrashIcon className="w-3 h-3" />
        </button>
      </div>
      <input
        type="text"
        value={node.text}
        onChange={(e) => onChangeText(node.id, e.target.value)}
        className="w-full bg-transparent font-body text-[13px] text-[#E2E6EC] outline-none"
      />
    </div>
  );
};

export const WhiteboardWidget: React.FC<{ widget: WidgetConfig }> = ({ widget }) => {
  const { t } = useTranslation();
  const uiStyle = useBoardStore((s) => s.settings.uiStyle);
  const whiteboard = useBoardStore((s) => s.whiteboard);
  const addWhiteboardNode = useBoardStore((s) => s.addWhiteboardNode);
  const updateWhiteboardNode = useBoardStore((s) => s.updateWhiteboardNode);
  const moveWhiteboardNode = useBoardStore((s) => s.moveWhiteboardNode);
  const deleteWhiteboardNode = useBoardStore((s) => s.deleteWhiteboardNode);
  const addWhiteboardEdge = useBoardStore((s) => s.addWhiteboardEdge);
  const clearWhiteboardEdges = useBoardStore((s) => s.clearWhiteboardEdges);
  const setWhiteboardZoom = useBoardStore((s) => s.setWhiteboardZoom);

  const [connectMode, setConnectMode] = useState(false);
  const [connectSourceId, setConnectSourceId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    if (!delta) return;
    const target = whiteboard.nodes.find((n) => n.id === String(active.id));
    if (!target) return;
    moveWhiteboardNode(
      target.id,
      Math.round(target.x + delta.x / whiteboard.zoom),
      Math.round(target.y + delta.y / whiteboard.zoom)
    );
  };

  const handleSelectForConnect = (id: string) => {
    if (!connectSourceId) {
      setConnectSourceId(id);
      return;
    }
    if (connectSourceId !== id) {
      addWhiteboardEdge(connectSourceId, id);
    }
    setConnectSourceId(null);
    setConnectMode(false);
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.whiteboard}
      headerBgClass="bg-[#2F3642]"
      headerTextClass="text-[#E2E6EC]"
      ditherTone="steel"
      icon={<PixelPenToolIcon className="w-4 h-4 text-[#E09F3E]" />}
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2 overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => addWhiteboardNode('note', 'Ops Note')}
              className="pixel-bevel-btn px-2 py-1 bg-[#D9531E] text-[#121417] border-2 border-black font-label text-[10px]"
            >
              {t.whiteboard.addSticky}
            </button>
            <button
              type="button"
              onClick={() => addWhiteboardNode('text', 'Briefing')}
              className="pixel-bevel-btn px-2 py-1 bg-[#2B4C7E] text-[#EEF4FF] border-2 border-black font-label text-[10px]"
            >
              {t.whiteboard.addText}
            </button>
            <button
              type="button"
              onClick={() => addWhiteboardNode('mind', 'Node')}
              className="pixel-bevel-btn px-2 py-1 bg-[#4A5D23] text-[#F2F7E6] border-2 border-black font-label text-[10px]"
            >
              {t.whiteboard.addMindNode}
            </button>
            <button
              type="button"
              onClick={() => {
                setConnectMode((v) => !v);
                setConnectSourceId(null);
              }}
              className={`pixel-bevel-btn inline-flex items-center gap-1 px-2 py-1 border-2 border-black font-label text-[10px] ${
                connectMode ? 'bg-[#E09F3E] text-[#121417]' : 'bg-[#2F3642] text-[#E2E6EC]'
              }`}
            >
              <PixelLinkIcon className="w-3 h-3" />
              {t.whiteboard.connectNodes}
            </button>
            {whiteboard.edges.length > 0 && (
              <button
                type="button"
                onClick={clearWhiteboardEdges}
                className="px-2 py-1 bg-[#1E2229] border-2 border-black font-label text-[9px] text-[#9BA3B0] hover:text-[#E2E6EC]"
              >
                {t.whiteboard.clearEdges}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setWhiteboardZoom(whiteboard.zoom - 0.1)}
              title={t.whiteboard.zoomOut}
              className="p-1 bg-[#2F3642] border-2 border-black"
            >
              <PixelZoomOutIcon className="w-3.5 h-3.5" />
            </button>
            <span className="min-w-[40px] text-center font-label text-[10px]">
              {Math.round(whiteboard.zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setWhiteboardZoom(whiteboard.zoom + 0.1)}
              title={t.whiteboard.zoomIn}
              className="p-1 bg-[#2F3642] border-2 border-black"
            >
              <PixelZoomInIcon className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setWhiteboardZoom(1)}
              title={t.whiteboard.resetZoom}
              className="p-1 bg-[#2F3642] border-2 border-black"
            >
              <PixelResetIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {connectMode && (
          <p className="font-label text-[10px] text-[#E09F3E] px-1">
            {t.whiteboard.connectingHint}
          </p>
        )}

        {/* Canvas */}
        <div className="flex-1 min-h-0 relative overflow-auto pixel-scroll border-2 border-black bg-[#121417]">
          <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <div
              style={{
                width: 900,
                height: 600,
                transform: `scale(${whiteboard.zoom})`,
                transformOrigin: 'top left',
              }}
              className="relative snap-grid-overlay"
            >
              <svg
                width="900"
                height="600"
                className="pointer-events-none absolute inset-0 z-[1]"
                shapeRendering={uiStyle === 'tactical-pixel' ? 'crispEdges' : 'geometricPrecision'}
              >
                {whiteboard.edges.map((edge) => {
                  const from = whiteboard.nodes.find((n) => n.id === edge.fromId);
                  const to = whiteboard.nodes.find((n) => n.id === edge.toId);
                  if (!from || !to) return null;
                  return (
                    <line
                      key={edge.id}
                      x1={from.x + 78}
                      y1={from.y + 30}
                      x2={to.x + 78}
                      y2={to.y + 30}
                      stroke={uiStyle === 'tactical-pixel' ? '#D9531E' : '#22D3EE'}
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  );
                })}
              </svg>

              {whiteboard.nodes.map((node) => (
                <DraggableNode
                  key={node.id}
                  node={node}
                  connectMode={connectMode}
                  isSelectedSource={connectSourceId === node.id}
                  onSelectForConnect={handleSelectForConnect}
                  onChangeText={(id, text) => updateWhiteboardNode(id, { text })}
                  onDelete={deleteWhiteboardNode}
                />
              ))}
            </div>
          </DndContext>
        </div>
      </div>
    </WidgetContainer>
  );
};
