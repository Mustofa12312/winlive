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
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Kanban,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { KanbanCard, KanbanColumnId, TodoPriority, WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

const COLUMNS: { id: KanbanColumnId; bg: string }[] = [
  { id: 'backlog', bg: 'bg-[var(--cdb-cream)]' },
  { id: 'todo', bg: 'bg-[var(--cdb-blue)]/55' },
  { id: 'in_progress', bg: 'bg-[var(--cdb-yellow)]/60' },
  { id: 'review', bg: 'bg-[var(--cdb-pink)]/55' },
  { id: 'done', bg: 'bg-[var(--cdb-green)]/65' },
];

const PRIORITY_STYLE: Record<TodoPriority, string> = {
  high: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
  medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  low: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
};

interface DraggableKanbanCardProps {
  card: KanbanCard;
  columnIndex: number;
  onMove: (id: string, col: KanbanColumnId) => void;
  onDelete: (id: string) => void;
}

const DraggableKanbanCard: React.FC<DraggableKanbanCardProps> = ({
  card,
  columnIndex,
  onMove,
  onDelete,
}) => {
  const { t } = useTranslation();
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: card.id,
  });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.65 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] p-2 shadow-xs cursor-grab active:cursor-grabbing group/card"
    >
      <div className="flex items-start justify-between gap-1">
        <p className="text-xs font-bold leading-snug text-[var(--cdb-brown-dark)] break-words">
          {card.title}
        </p>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onDelete(card.id)}
          title={t.kanban.deleteCard}
          className="p-0.5 rounded opacity-0 group-hover/card:opacity-100 hover:bg-rose-500/15 text-rose-600 shrink-0"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
      {card.description && (
        <p className="text-[11px] text-[var(--cdb-brown-muted)] mt-1 line-clamp-2">
          {card.description}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-1 mt-2">
        <div className="flex flex-wrap items-center gap-1">
          <span
            className={`text-[10px] font-extrabold px-1.5 rounded-full ${PRIORITY_STYLE[card.priority]}`}
          >
            {t.todo.priorities[card.priority]}
          </span>
          <span className="text-[10px] font-bold px-1.5 rounded-full bg-[var(--cdb-cream)] border border-[var(--cdb-border)]">
            {card.category}
          </span>
          {card.deadline && (
            <span className="inline-flex items-center gap-0.5 text-[10px] text-[var(--cdb-brown-muted)]">
              <Calendar className="w-2.5 h-2.5" />
              {card.deadline}
            </span>
          )}
        </div>
        <div
          className="flex items-center gap-0.5 opacity-70 group-hover/card:opacity-100"
          onPointerDown={(e) => e.stopPropagation()}
        >
          {columnIndex > 0 && (
            <button
              type="button"
              onClick={() => onMove(card.id, COLUMNS[columnIndex - 1].id)}
              title={t.kanban.moveLeft}
              className="p-0.5 rounded hover:bg-black/10"
            >
              <ArrowLeft className="w-3 h-3" />
            </button>
          )}
          {columnIndex < COLUMNS.length - 1 && (
            <button
              type="button"
              onClick={() => onMove(card.id, COLUMNS[columnIndex + 1].id)}
              title={t.kanban.moveRight}
              className="p-0.5 rounded hover:bg-black/10"
            >
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface DroppableColumnProps {
  colId: KanbanColumnId;
  bgClass: string;
  title: string;
  cards: KanbanCard[];
  colIndex: number;
  onMove: (id: string, col: KanbanColumnId) => void;
  onDelete: (id: string) => void;
}

const DroppableColumn: React.FC<DroppableColumnProps> = ({
  colId,
  bgClass,
  title,
  cards,
  colIndex,
  onMove,
  onDelete,
}) => {
  const { t } = useTranslation();
  const { setNodeRef, isOver } = useDroppable({ id: colId });

  return (
    <div
      ref={setNodeRef}
      className={`min-w-[170px] flex-1 rounded-2xl border p-2 flex flex-col gap-2 transition-colors ${bgClass} ${
        isOver ? 'border-[var(--cdb-brown-dark)] ring-2 ring-[var(--cdb-pink)]' : 'border-[var(--cdb-border)]'
      }`}
    >
      <div className="flex items-center justify-between px-1">
        <span className="font-display text-xs font-semibold text-[var(--cdb-brown-dark)]">
          {title}
        </span>
        <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-full bg-[var(--cdb-white)] border border-[var(--cdb-border)]">
          {cards.length}
        </span>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto cute-scroll space-y-1.5 pr-0.5">
        {cards.length === 0 ? (
          <p className="text-[11px] text-center text-[var(--cdb-brown-muted)] py-4">
            {t.kanban.emptyColumn}
          </p>
        ) : (
          cards.map((card) => (
            <DraggableKanbanCard
              key={card.id}
              card={card}
              columnIndex={colIndex}
              onMove={onMove}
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
  const moveKanbanCard = useBoardStore((s) => s.moveKanbanCard);
  const deleteKanbanCard = useBoardStore((s) => s.deleteKanbanCard);

  const [isAdding, setIsAdding] = useState(false);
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

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addKanbanCard({
      title: title.trim(),
      description: description.trim() || undefined,
      column,
      priority,
      category,
      deadline: deadline || undefined,
    });
    setTitle('');
    setDescription('');
    setDeadline('');
    setIsAdding(false);
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.kanban}
      headerBgClass="bg-[var(--cdb-lavender)]"
      tapeTone="pink"
      icon={<Kanban className="w-4 h-4 text-[var(--cdb-brown-dark)]" />}
      headerActions={
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsAdding((v) => !v);
          }}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/75 dark:bg-black/25 hover:bg-white text-[11px] font-bold"
        >
          <Plus className="w-3 h-3" />
          <span className="hidden sm:inline">{t.kanban.addCard}</span>
        </button>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-hidden">
        {isAdding && (
          <form
            onSubmit={handleCreate}
            className="rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] p-2.5 flex flex-wrap items-center gap-2 text-xs"
          >
            <input
              type="text"
              placeholder={t.kanban.cardTitle}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] outline-none"
            />
            <input
              type="text"
              placeholder={t.kanban.description}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] outline-none"
            />
            <select
              value={column}
              onChange={(e) => setColumn(e.target.value as KanbanColumnId)}
              className="px-2 py-1.5 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]"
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
              className="px-2 py-1.5 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]"
            >
              <option value="low">{t.todo.priorities.low}</option>
              <option value="medium">{t.todo.priorities.medium}</option>
              <option value="high">{t.todo.priorities.high}</option>
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-2 py-1.5 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]"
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
              className="px-2 py-1.5 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)]"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-xl bg-[var(--cdb-green)] font-extrabold"
            >
              {t.calendar.save}
            </button>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="p-1.5 rounded-xl hover:bg-black/5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          <div className="flex-1 min-h-0 flex gap-2 overflow-x-auto cute-scroll pb-1">
            {COLUMNS.map((col, index) => (
              <DroppableColumn
                key={col.id}
                colId={col.id}
                bgClass={col.bg}
                title={t.kanban.columns[col.id]}
                cards={kanbanCards.filter((c) => c.column === col.id)}
                colIndex={index}
                onMove={moveKanbanCard}
                onDelete={deleteKanbanCard}
              />
            ))}
          </div>
        </DndContext>
      </div>
    </WidgetContainer>
  );
};
