import React, { useState } from 'react';
import {
  DndContext,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import type { KanbanCard, KanbanColumnId, TodoPriority, WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelArrowLeftIcon,
  PixelArrowRightIcon,
  PixelCloseIcon,
  PixelKanbanIcon,
  PixelPencilIcon,
  PixelTrashIcon,
} from '@/components/ui/PixelIcons';

const COLUMNS: { id: KanbanColumnId; accentDot: string }[] = [
  { id: 'backlog', accentDot: 'bg-[#9BA3B0]' },
  { id: 'todo', accentDot: 'bg-[#22D3EE]' },
  { id: 'in_progress', accentDot: 'bg-[#D9531E]' },
  { id: 'review', accentDot: 'bg-[#E09F3E]' },
  { id: 'done', accentDot: 'bg-[#6E9B3B]' },
];

const PRIORITY_STYLE: Record<TodoPriority, string> = {
  high: 'bg-[#D9531E] text-[#121417]',
  medium: 'bg-[#2B4C7E] text-[#EEF4FF]',
  low: 'bg-[#2D3A14] text-[#D4ECA2]',
};

interface DraggableKanbanCardProps {
  card: KanbanCard;
  columnIndex: number;
  onMove: (id: string, col: KanbanColumnId) => void;
  onEdit: (card: KanbanCard) => void;
  onDelete: (id: string) => void;
}

const DraggableKanbanCard: React.FC<DraggableKanbanCardProps> = ({
  card,
  columnIndex,
  onMove,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslation();
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: card.id,
  });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.7 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="border-2 border-black bg-[#1E2229] pixel-shadow-sm p-2 cursor-grab active:cursor-grabbing group/card"
    >
      <div className="flex items-start justify-between gap-1">
        <p className="font-body text-[13px] leading-snug text-[#E2E6EC] break-words">
          {card.title}
        </p>
        <div
          className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover/card:opacity-100 focus-within:opacity-100"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => onEdit(card)}
            title={t.kanban.editCard}
            aria-label={t.kanban.editCard}
            className="p-0.5 hover:text-[#E09F3E]"
          >
            <PixelPencilIcon className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(card.id)}
            title={t.kanban.deleteCard}
            aria-label={t.kanban.deleteCard}
            className="p-0.5 hover:text-[#E04F44]"
          >
            <PixelTrashIcon className="w-3 h-3" />
          </button>
        </div>
      </div>
      {card.description && (
        <p className="font-body text-[12px] text-[#9BA3B0] mt-1 line-clamp-2 leading-snug">
          {card.description}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-1 mt-2">
        <div className="flex flex-wrap items-center gap-1">
          <span
            className={`font-label text-[9px] px-1.5 py-0.5 border border-black ${
              PRIORITY_STYLE[card.priority]
            }`}
          >
            {t.todo.priorities[card.priority]}
          </span>
          <span className="font-label text-[9px] px-1.5 py-0.5 bg-[#2F3642] text-[#E2E6EC] border border-black">
            {card.category}
          </span>
          {card.deadline && (
            <span className="font-label text-[9px] text-[#9BA3B0] tabular-nums">
              {card.deadline}
            </span>
          )}
        </div>
        <div
          className="flex items-center gap-0.5"
          onPointerDown={(e) => e.stopPropagation()}
        >
          {columnIndex > 0 && (
            <button
              type="button"
              onClick={() => onMove(card.id, COLUMNS[columnIndex - 1].id)}
              title={t.kanban.moveLeft}
              className="p-0.5 bg-[#2F3642] border border-black hover:bg-[#3A4250]"
            >
              <PixelArrowLeftIcon className="w-3 h-3" />
            </button>
          )}
          {columnIndex < COLUMNS.length - 1 && (
            <button
              type="button"
              onClick={() => onMove(card.id, COLUMNS[columnIndex + 1].id)}
              title={t.kanban.moveRight}
              className="p-0.5 bg-[#2F3642] border border-black hover:bg-[#3A4250]"
            >
              <PixelArrowRightIcon className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface DroppableColumnProps {
  colId: KanbanColumnId;
  accentDot: string;
  title: string;
  cards: KanbanCard[];
  colIndex: number;
  onMove: (id: string, col: KanbanColumnId) => void;
  onEdit: (card: KanbanCard) => void;
  onDelete: (id: string) => void;
}

const DroppableColumn: React.FC<DroppableColumnProps> = ({
  colId,
  accentDot,
  title,
  cards,
  colIndex,
  onMove,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslation();
  const { setNodeRef, isOver } = useDroppable({ id: colId });

  return (
    <div
      ref={setNodeRef}
      className={`min-w-[175px] flex-1 border-2 flex flex-col bg-[#181B20] ${
        isOver ? 'border-[#D9531E]' : 'border-black'
      }`}
    >
      <div className="flex items-center justify-between px-2.5 py-1.5 border-b-2 border-black bg-[#2F3642] text-[#E2E6EC]">
        <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold">
          <span className={`w-2 h-2 shrink-0 ${accentDot}`} />
          {title}
        </span>
        <span className="font-label text-[10px] px-1.5 bg-[#121417] text-[#E2E6EC] border border-black tabular-nums">
          {cards.length}
        </span>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto pixel-scroll space-y-2 p-2">
        {cards.length === 0 ? (
          <p className="font-body text-[12.5px] text-center text-[#9BA3B0] py-4">
            {t.kanban.emptyColumn}
          </p>
        ) : (
          cards.map((card) => (
            <DraggableKanbanCard
              key={card.id}
              card={card}
              columnIndex={colIndex}
              onMove={onMove}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export const KanbanWidget: React.FC<{ widget: WidgetConfig }> = ({ widget }) => {
  const { t } = useTranslation();
  const kanbanCards = useBoardStore((s) => s.kanbanCards);
  const addKanbanCard = useBoardStore((s) => s.addKanbanCard);
  const updateKanbanCard = useBoardStore((s) => s.updateKanbanCard);
  const moveKanbanCard = useBoardStore((s) => s.moveKanbanCard);
  const deleteKanbanCard = useBoardStore((s) => s.deleteKanbanCard);

  const [isAdding, setIsAdding] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [column, setColumn] = useState<KanbanColumnId>('todo');
  const [priority, setPriority] = useState<TodoPriority>('medium');
  const [category, setCategory] = useState(t.todo.categories[0]);
  const [deadline, setDeadline] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    const targetCol = String(over.id) as KanbanColumnId;
    if (COLUMNS.some((c) => c.id === targetCol)) {
      moveKanbanCard(String(active.id), targetCol);
    }
  };

  const resetForm = () => {
    setEditingCardId(null);
    setTitle('');
    setDescription('');
    setDeadline('');
    setColumn('todo');
    setPriority('medium');
    setIsAdding(false);
  };

  const startEditCard = (card: KanbanCard) => {
    setEditingCardId(card.id);
    setTitle(card.title);
    setDescription(card.description ?? '');
    setColumn(card.column);
    setPriority(card.priority);
    setCategory(card.category);
    setDeadline(card.deadline ?? '');
    setIsAdding(true);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingCardId) {
      updateKanbanCard(editingCardId, {
        title: title.trim(),
        description: description.trim() || undefined,
        column,
        priority,
        category,
        deadline: deadline || undefined,
      });
    } else {
      addKanbanCard({
        title: title.trim(),
        description: description.trim() || undefined,
        column,
        priority,
        category,
        deadline: deadline || undefined,
      });
    }
    resetForm();
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.kanban}
      headerBgClass="bg-[#2B4C7E]"
      headerTextClass="text-[#EEF4FF]"
      ditherTone="blue"
      icon={<PixelKanbanIcon className="w-4 h-4 text-[#EEF4FF]" />}
      headerActions={
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsAdding((v) => !v);
          }}
          className="pixel-bevel-btn px-2 py-0.5 bg-[#D9531E] text-[#121417] border-2 border-black font-label text-[10px]"
        >
          {t.kanban.addCard}
        </button>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-hidden">
        {isAdding && (
          <form
            onSubmit={handleCreate}
            className="border-2 border-black bg-[#1E2229] p-2.5 flex flex-wrap items-center gap-2"
          >
            <input
              type="text"
              placeholder={t.kanban.cardTitle}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="pixel-inset flex-1 min-w-[160px] px-2.5 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
            />
            <input
              type="text"
              placeholder={t.kanban.description}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="pixel-inset flex-1 min-w-[140px] px-2.5 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
            />
            <select
              value={column}
              onChange={(e) => setColumn(e.target.value as KanbanColumnId)}
              className="px-2 py-1 border-2 border-black bg-[#121417] font-label text-[10px] text-[#E2E6EC]"
            >
              {COLUMNS.map((c) => (
                <option key={c.id} value={c.id}>
                  {t.kanban.columns[c.id]}
                </option>
              ))}
            </select>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TodoPriority)}
              className="px-2 py-1 border-2 border-black bg-[#121417] font-label text-[10px] text-[#E2E6EC]"
            >
              <option value="low">{t.todo.priorities.low}</option>
              <option value="medium">{t.todo.priorities.medium}</option>
              <option value="high">{t.todo.priorities.high}</option>
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-2 py-1 border-2 border-black bg-[#121417] font-label text-[10px] text-[#E2E6EC]"
            >
              {t.todo.categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="px-2 py-1 border-2 border-black bg-[#121417] font-label text-[10px] text-[#E2E6EC]"
            />
            <button
              type="submit"
              className="pixel-bevel-btn px-3 py-1 bg-[#4A5D23] text-[#F2F7E6] border-2 border-black font-label text-[10px]"
            >
              {t.calendar.save}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="p-1 border-2 border-black bg-[#2F3642]"
            >
              <PixelCloseIcon className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          <div className="flex-1 min-h-0 flex gap-2 overflow-x-auto pixel-scroll pb-1">
            {COLUMNS.map((col, index) => (
              <DroppableColumn
                key={col.id}
                colId={col.id}
                accentDot={col.accentDot}
                title={t.kanban.columns[col.id]}
                cards={kanbanCards.filter((c) => c.column === col.id)}
                colIndex={index}
                onMove={moveKanbanCard}
                onEdit={startEditCard}
                onDelete={deleteKanbanCard}
              />
            ))}
          </div>
        </DndContext>
      </div>
    </WidgetContainer>
  );
};
