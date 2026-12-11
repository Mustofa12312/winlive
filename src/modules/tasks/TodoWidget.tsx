import React, { useMemo, useState } from 'react';
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useForm } from 'react-hook-form';
import type { TodoItem, TodoPriority, TodoStatus, WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { isDueTodayDate, isOverdueDate } from '@/utils/date';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelCheckIcon,
  PixelCloseIcon,
  PixelGripIcon,
  PixelPencilIcon,
  PixelTaskListIcon,
  PixelTrashIcon,
} from '@/components/ui/PixelIcons';

type FilterMode = 'all' | TodoStatus;

interface TodoFormValues {
  title: string;
  priority: TodoPriority;
  category: string;
  deadline: string;
  status: TodoStatus;
}

interface TodoWidgetProps {
  widget: WidgetConfig;
}

const PRIORITY_BADGES: Record<TodoPriority, string> = {
  high: 'bg-[#D9531E] text-[#121417]',
  medium: 'bg-[#2B4C7E] text-[#EEF4FF]',
  low: 'bg-[#2D3A14] text-[#D4ECA2]',
};

interface SortableTaskRowProps {
  item: TodoItem;
  onToggle: (id: string) => void;
  onUpdateStatus: (id: string, status: TodoStatus) => void;
  onEdit: (item: TodoItem) => void;
  onDelete: (id: string) => void;
}

const SortableTaskRow: React.FC<SortableTaskRowProps> = ({
  item,
  onToggle,
  onUpdateStatus,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslation();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.65 : 1,
  };

  const isDone = item.status === 'completed';
  const overdue = !isDone && isOverdueDate(item.deadline);
  const dueToday = !isDone && isDueTodayDate(item.deadline);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group/task bg-[#1E2229] border-2 border-black p-2 flex items-start gap-2 ${
        isDone ? 'opacity-80' : ''
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        title={t.todo.dragReorder}
        aria-label={t.todo.dragReorder}
        className="mt-1 p-0.5 text-[#9BA3B0] opacity-40 group-hover/task:opacity-95 cursor-grab active:cursor-grabbing shrink-0"
      >
        <PixelGripIcon className="w-3 h-3" />
      </button>

      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-label={item.title}
        className={`w-4 h-4 mt-1 border-2 shrink-0 flex items-center justify-center ${
          isDone
            ? 'bg-[#4A5D23] border-black text-[#F2F7E6]'
            : 'bg-[#121417] border-[#D9531E]'
        }`}
      >
        {isDone && <PixelCheckIcon className="w-3 h-3" />}
      </button>

      <div className="min-w-0 flex-1 space-y-1">
        <p
          className={`font-body text-[13.5px] leading-snug break-words ${
            isDone ? 'line-through text-[#9BA3B0]' : 'text-[#E2E6EC]'
          }`}
        >
          {item.title}
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`font-label text-[10px] px-1.5 py-0.5 border border-black ${
              PRIORITY_BADGES[item.priority]
            }`}
          >
            {t.todo.priorities[item.priority]}
          </span>
          <span className="font-label text-[10px] bg-[#2F3642] text-[#E2E6EC] px-1.5 py-0.5 border border-black">
            {item.category}
          </span>
          {item.status === 'in_progress' && (
            <button
              type="button"
              onClick={() => onUpdateStatus(item.id, 'pending')}
              className="font-label text-[10px] px-1.5 py-0.5 bg-[#2B4C7E] text-[#EEF4FF] border border-black"
            >
              {t.todo.inProgress}
            </button>
          )}
          {item.status === 'pending' && (
            <button
              type="button"
              onClick={() => onUpdateStatus(item.id, 'in_progress')}
              className="font-label text-[10px] px-1.5 py-0.5 bg-[#2F3642] text-[#9BA3B0] border border-black opacity-0 group-hover/task:opacity-100"
            >
              → {t.todo.inProgress}
            </button>
          )}
          {item.deadline && (
            <span
              className={`font-label text-[10px] tabular-nums px-1.5 py-0.5 ${
                overdue
                  ? 'bg-[#E04F44] text-[#121417] border border-black'
                  : dueToday
                    ? 'bg-[#E09F3E] text-[#121417] border border-black'
                    : 'text-[#9BA3B0]'
              }`}
            >
              {item.deadline}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover/task:opacity-100 focus-within:opacity-100">
        <button
          type="button"
          onClick={() => onEdit(item)}
          title={t.todo.editTask}
          className="p-0.5 text-[#9BA3B0] hover:text-[#E09F3E]"
        >
          <PixelPencilIcon className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(item.id)}
          title={t.todo.deleteTask}
          className="p-0.5 text-[#9BA3B0] hover:text-[#E04F44]"
        >
          <PixelTrashIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export const TodoWidget: React.FC<TodoWidgetProps> = ({ widget }) => {
  const { t } = useTranslation();
  const todos = useBoardStore((s) => s.todos);
  const addTodo = useBoardStore((s) => s.addTodo);
  const updateTodo = useBoardStore((s) => s.updateTodo);
  const toggleTodoStatus = useBoardStore((s) => s.toggleTodoStatus);
  const reorderTodos = useBoardStore((s) => s.reorderTodos);
  const deleteTodo = useBoardStore((s) => s.deleteTodo);
  const updateWidgetConfig = useBoardStore((s) => s.updateWidgetConfig);

  const initialFilter = (widget.config.filter as FilterMode) || 'all';
  const initialCat = (widget.config.categoryFilter as string) || 'all';
  const [filter, setFilter] = useState<FilterMode>(initialFilter);
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCat);
  const [editingTodo, setEditingTodo] = useState<TodoItem | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 4 },
    })
  );

  const { register, handleSubmit, reset } = useForm<TodoFormValues>({
    defaultValues: {
      title: '',
      priority: 'medium',
      category: t.todo.categories[0],
      deadline: '',
      status: 'pending',
    },
  });

  const completedCount = todos.filter((item) => item.status === 'completed').length;
  const totalCount = todos.length;
  const progressPct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const availableCategories = useMemo(() => {
    const set = new Set<string>(t.todo.categories);
    for (const item of todos) {
      if (item.category) set.add(item.category);
    }
    return Array.from(set);
  }, [todos, t.todo.categories]);

  const filteredTodos = useMemo(() => {
    return [...todos]
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .filter((item) => (filter === 'all' ? true : item.status === filter))
      .filter((item) =>
        categoryFilter === 'all' ? true : item.category === categoryFilter
      );
  }, [todos, filter, categoryFilter]);

  const handleFilterChange = (nextFilter: FilterMode) => {
    setFilter(nextFilter);
    updateWidgetConfig(widget.id, { filter: nextFilter });
  };

  const handleCategoryFilterChange = (cat: string) => {
    setCategoryFilter(cat);
    updateWidgetConfig(widget.id, { categoryFilter: cat });
  };

  const handleSortDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    reorderTodos(String(active.id), String(over.id));
  };

  const startEdit = (todo: TodoItem) => {
    setEditingTodo(todo);
    setShowAdvanced(true);
    reset({
      title: todo.title,
      priority: todo.priority,
      category: todo.category,
      deadline: todo.deadline ?? '',
      status: todo.status,
    });
  };

  const cancelEdit = () => {
    setEditingTodo(null);
    setShowAdvanced(false);
    reset({
      title: '',
      priority: 'medium',
      category: t.todo.categories[0],
      deadline: '',
      status: 'pending',
    });
  };

  const onSubmit = (values: TodoFormValues) => {
    const title = values.title.trim();
    if (!title) return;

    if (editingTodo) {
      updateTodo(editingTodo.id, {
        title,
        priority: values.priority,
        category: values.category || t.todo.categories[0],
        deadline: values.deadline || undefined,
        status: values.status,
      });
      setEditingTodo(null);
    } else {
      addTodo({
        title,
        priority: values.priority,
        category: values.category || t.todo.categories[0],
        deadline: values.deadline || undefined,
        status: values.status,
      });
    }

    reset({
      title: '',
      priority: 'medium',
      category: t.todo.categories[0],
      deadline: '',
      status: 'pending',
    });
    setShowAdvanced(false);
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.todo}
      headerBgClass="bg-[#4A5D23]"
      headerTextClass="text-[#F2F7E6]"
      ditherTone="olive"
      icon={<PixelTaskListIcon className="w-4 h-4 text-[#F2F7E6]" />}
    >
      <div className="flex-1 min-h-0 flex flex-col p-2.5 gap-2 overflow-hidden">
        {/* Segmented Pixel Progress Bar */}
        <div className="bg-[#1E2229] border-2 border-black px-2.5 py-2 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-label text-[10px] text-[#E2E6EC]">
              {t.todo.dailyProgress}
            </span>
            <span className="font-label text-[10px] text-[#E09F3E] tabular-nums">
              {completedCount}/{totalCount} ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-3.5 bg-[#121417] border-2 border-black p-0.5">
            <div
              className="h-full pixel-progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Add / Edit Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              placeholder={t.todo.addTaskPlaceholder}
              {...register('title', { required: true })}
              className="pixel-inset flex-1 min-w-0 bg-[#121417] border-2 border-black px-2.5 py-1.5 font-body text-[13px] text-[#E2E6EC] placeholder-[#9BA3B0] outline-none focus:border-[#D9531E]"
            />
            <button
              type="button"
              onClick={() => setShowAdvanced((v) => !v)}
              title={t.todo.priority}
              className="pixel-bevel-btn px-2 py-1.5 border-2 border-black bg-[#2F3642] text-[#E2E6EC] font-label text-[10px]"
            >
              ...
            </button>
            <button
              type="submit"
              className="pixel-bevel-btn bg-[#D9531E] text-[#121417] border-2 border-black px-2.5 py-1.5 font-label text-[10px] shrink-0"
            >
              {editingTodo ? t.calendar.save : t.todo.addTask}
            </button>
            {editingTodo && (
              <button
                type="button"
                onClick={cancelEdit}
                className="p-1.5 border-2 border-black bg-[#2F3642]"
                title={t.calendar.cancel}
              >
                <PixelCloseIcon className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {showAdvanced && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-2 bg-[#1E2229] border-2 border-black">
              <select
                {...register('priority')}
                aria-label={t.todo.priority}
                className="px-1.5 py-1 bg-[#121417] border-2 border-black font-label text-[10px] text-[#E2E6EC]"
              >
                <option value="low">{t.todo.priorities.low}</option>
                <option value="medium">{t.todo.priorities.medium}</option>
                <option value="high">{t.todo.priorities.high}</option>
              </select>

              <select
                {...register('category')}
                aria-label={t.todo.category}
                className="px-1.5 py-1 bg-[#121417] border-2 border-black font-label text-[10px] text-[#E2E6EC]"
              >
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                {...register('status')}
                aria-label="Status"
                className="px-1.5 py-1 bg-[#121417] border-2 border-black font-label text-[10px] text-[#E2E6EC]"
              >
                <option value="pending">{t.todo.pending}</option>
                <option value="in_progress">{t.todo.inProgress}</option>
                <option value="completed">{t.todo.completed}</option>
              </select>

              <input
                type="date"
                {...register('deadline')}
                aria-label={t.todo.deadline}
                className="px-1.5 py-1 bg-[#121417] border-2 border-black font-label text-[10px] text-[#E2E6EC]"
              />
            </div>
          )}
        </form>

        {/* Filter Tabs + Category Dropdown */}
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                { id: 'all', label: t.todo.all },
                { id: 'pending', label: t.todo.pending },
                { id: 'in_progress', label: t.todo.inProgress },
                { id: 'completed', label: t.todo.completed },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`px-2 py-0.5 font-label text-[10px] border-2 ${
                  filter === tab.id
                    ? 'pixel-shadow-sm bg-[#4A5D23] text-[#F2F7E6] border-black'
                    : 'bg-[#1E2229] text-[#9BA3B0] border-[#4E5766] hover:text-[#E2E6EC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => handleCategoryFilterChange(e.target.value)}
            aria-label={t.todo.category}
            className="px-2 py-0.5 bg-[#121417] border-2 border-black font-label text-[10px] text-[#E2E6EC] outline-none"
          >
            <option value="all">{t.todo.allCategories}</option>
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Sortable Task Items */}
        <div className="flex-1 min-h-0 overflow-y-auto pixel-scroll pr-1">
          {filteredTodos.length === 0 ? (
            <div className="h-24 flex items-center justify-center bg-[#1E2229] border-2 border-dashed border-[#4E5766]">
              <p className="font-body text-[13px] text-[#9BA3B0]">{t.todo.emptyList}</p>
            </div>
          ) : (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleSortDragEnd}
            >
              <SortableContext
                items={filteredTodos.map((item) => item.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-2">
                  {filteredTodos.map((item) => (
                    <SortableTaskRow
                      key={item.id}
                      item={item}
                      onToggle={toggleTodoStatus}
                      onUpdateStatus={(id, status) => updateTodo(id, { status })}
                      onEdit={startEdit}
                      onDelete={deleteTodo}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
      </div>
    </WidgetContainer>
  );
};
