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
import {
  GitBranch,
  Link2,
  PenTool,
  RotateCcw,
  StickyNote,
  Trash2,
  Type,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { WhiteboardNode, WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLORS } from '@/utils/colors';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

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
  const darkMode = useBoardStore((s) => s.settings.darkMode);
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: node.id,
  });

  const palette = NOTE_COLORS[node.color] ?? NOTE_COLORS.yellow;
  const style: React.CSSProperties = {
    position: 'absolute',
    left: node.x,
    top: node.y,
    width: 150,
    zIndex: isDragging ? 40 : 10,
    transform: CSS.Translate.toString(transform),
    backgroundColor:
      node.kind === 'text'
        ? 'var(--cdb-white)'
        : darkMode
          ? palette.bgDark
          : palette.bg,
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
      className={`p-2 border shadow-sm group/node ${
        node.kind === 'mind' ? 'rounded-full text-center px-3' : 'rounded-2xl'
      } ${
        isSelectedSource
          ? 'ring-2 ring-rose-500 border-rose-400'
          : 'border-[var(--cdb-border)]'
      }`}
    >
      <div className="flex items-center justify-between gap-1 mb-1">
        <span
          {...attributes}
          {...listeners}
          className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--cdb-brown-muted)] cursor-grab active:cursor-grabbing flex-1"
        >
          {node.kind}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(node.id);
          }}
          title={t.whiteboard.deleteNode}
          className="p-0.5 rounded opacity-0 group-hover/node:opacity-100 hover:text-rose-600"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
      <input
        type="text"
        value={node.text}
        onChange={(e) => onChangeText(node.id, e.target.value)}
        className={`w-full bg-transparent text-xs font-bold outline-none ${
          node.kind === 'mind' ? 'text-center' : ''
        }`}
      />
    </div>
  );
};

export const WhiteboardWidget: React.FC<{ widget: WidgetConfig }> = ({ widget }) => {
  const { t } = useTranslation();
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
      headerBgClass="bg-[var(--cdb-cream)]"
      tapeTone="blue"
      icon={<PenTool className="w-4 h-4 text-[var(--cdb-brown-dark)]" />}
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2 overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-bold">
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => addWhiteboardNode('note', 'Sticky Ide')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[var(--cdb-yellow)] border border-[var(--cdb-border)]"
            >
              <StickyNote className="w-3 h-3" />
              {t.whiteboard.addSticky}
            </button>
            <button
              type="button"
              onClick={() => addWhiteboardNode('text', 'Text')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[var(--cdb-blue)] border border-[var(--cdb-border)]"
            >
              <Type className="w-3 h-3" />
              {t.whiteboard.addText}
            </button>
            <button
              type="button"
              onClick={() => addWhiteboardNode('mind', 'Mind Node')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[var(--cdb-pink)] border border-[var(--cdb-border)]"
            >
              <GitBranch className="w-3 h-3" />
              {t.whiteboard.addMindNode}
            </button>
            <button
              type="button"
              onClick={() => {
                setConnectMode((v) => !v);
                setConnectSourceId(null);
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-[var(--cdb-border)] ${
                connectMode ? 'bg-rose-200 text-rose-900' : 'bg-[var(--cdb-cream)]'
              }`}
            >
              <Link2 className="w-3 h-3" />
              {t.whiteboard.connectNodes}
            </button>
            {whiteboard.edges.length > 0 && (
              <button
                type="button"
                onClick={clearWhiteboardEdges}
                className="px-2 py-1 rounded-xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)] text-[10px]"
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
              className="p-1 rounded-lg bg-[var(--cdb-cream)] border border-[var(--cdb-border)]"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="min-w-[40px] text-center">
              {Math.round(whiteboard.zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setWhiteboardZoom(whiteboard.zoom + 0.1)}
              title={t.whiteboard.zoomIn}
              className="p-1 rounded-lg bg-[var(--cdb-cream)] border border-[var(--cdb-border)]"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setWhiteboardZoom(1)}
              title={t.whiteboard.resetZoom}
              className="p-1 rounded-lg bg-[var(--cdb-cream)] border border-[var(--cdb-border)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {connectMode && (
          <p className="text-[11px] font-bold text-rose-600 dark:text-rose-300 px-1">
            {t.whiteboard.connectingHint}
          </p>
        )}

        {/* Canvas */}
        <div className="flex-1 min-h-0 relative overflow-auto cute-scroll rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)]/80">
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
              >
                {whiteboard.edges.map((edge) => {
                  const from = whiteboard.nodes.find((n) => n.id === edge.fromId);
                  const to = whiteboard.nodes.find((n) => n.id === edge.toId);
                  if (!from || !to) return null;
                  return (
                    <line
                      key={edge.id}
                      x1={from.x + 75}
                      y1={from.y + 32}
                      x2={to.x + 75}
                      y2={to.y + 32}
                      stroke="var(--cdb-brown)"
                      strokeWidth="2.2"
                      strokeDasharray="5 4"
                      strokeOpacity="0.65"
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
