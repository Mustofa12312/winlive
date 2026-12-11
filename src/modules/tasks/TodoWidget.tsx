import React, { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Calendar,
  Check,
  ListTodo,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { TodoItem, TodoPriority, TodoStatus, WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { isDueTodayDate, isOverdueDate } from '@/utils/date';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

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
  high: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
  medium: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  low: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
};

export const TodoWidget: React.FC<TodoWidgetProps> = ({ widget }) => {
  const { t } = useTranslation();
  const todos = useBoardStore((s) => s.todos);
  const addTodo = useBoardStore((s) => s.addTodo);
  const updateTodo = useBoardStore((s) => s.updateTodo);
  const toggleTodoStatus = useBoardStore((s) => s.toggleTodoStatus);
  const deleteTodo = useBoardStore((s) => s.deleteTodo);
  const updateWidgetConfig = useBoardStore((s) => s.updateWidgetConfig);

  const initialFilter = (widget.config.filter as FilterMode) || 'all';
  const [filter, setFilter] = useState<FilterMode>(initialFilter);
  const [editingTodo, setEditingTodo] = useState<TodoItem | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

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

  const filteredTodos = useMemo(() => {
    const priorityOrder: Record<TodoPriority, number> = { high: 0, medium: 1, low: 2 };
    const statusOrder: Record<TodoStatus, number> = {
      in_progress: 0,
      pending: 1,
      completed: 2,
    };

    return todos
      .filter((item) => (filter === 'all' ? true : item.status === filter))
      .sort((a, b) => {
        if (a.status !== b.status) return statusOrder[a.status] - statusOrder[b.status];
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });
  }, [todos, filter]);

  const handleFilterChange = (nextFilter: FilterMode) => {
    setFilter(nextFilter);
    updateWidgetConfig(widget.id, { filter: nextFilter });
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
      headerBgClass="bg-[var(--cdb-green)]"
      tapeTone="mint"
      icon={<ListTodo className="w-4 h-4 text-[var(--cdb-brown-dark)]" />}
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-hidden">
        {/* Daily Progress Bar */}
        <div className="rounded-2xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)] px-3 py-2">
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span>{t.todo.dailyProgress}</span>
            <span>
              {completedCount}/{totalCount} ({progressPct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-300"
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
              className="flex-1 min-w-0 px-3 py-1.5 rounded-xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)] text-xs font-semibold outline-none focus:ring-2 focus:ring-[var(--cdb-green)]"
            />
            <button
              type="button"
              onClick={() => setShowAdvanced((v) => !v)}
              title={t.todo.priority}
              className="px-2 py-1.5 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-[11px] font-bold hover:brightness-95"
            >
              •••
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--cdb-green)] hover:brightness-95 text-xs font-extrabold text-[var(--cdb-brown-dark)] border border-[var(--cdb-border)]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{editingTodo ? t.calendar.save : t.todo.addTask}</span>
            </button>
            {editingTodo && (
              <button
                type="button"
                onClick={cancelEdit}
                className="p-1.5 rounded-xl border border-[var(--cdb-border)] hover:bg-black/5"
                title={t.calendar.cancel}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {showAdvanced && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-2 rounded-2xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)] text-[11px]">
              <select
                {...register('priority')}
                aria-label={t.todo.priority}
                className="px-2 py-1 rounded-lg bg-[var(--cdb-white)] border border-[var(--cdb-border)]"
              >
                <option value="low">{t.todo.priorities.low}</option>
                <option value="medium">{t.todo.priorities.medium}</option>
                <option value="high">{t.todo.priorities.high}</option>
              </select>

              <select
                {...register('category')}
                aria-label={t.todo.category}
                className="px-2 py-1 rounded-lg bg-[var(--cdb-white)] border border-[var(--cdb-border)]"
              >
                {t.todo.categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                {...register('status')}
                aria-label="Status"
                className="px-2 py-1 rounded-lg bg-[var(--cdb-white)] border border-[var(--cdb-border)]"
              >
                <option value="pending">{t.todo.pending}</option>
                <option value="in_progress">{t.todo.inProgress}</option>
                <option value="completed">{t.todo.completed}</option>
              </select>

              <input
                type="date"
                {...register('deadline')}
                aria-label={t.todo.deadline}
                className="px-2 py-1 rounded-lg bg-[var(--cdb-white)] border border-[var(--cdb-border)]"
              />
            </div>
          )}
        </form>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1 text-[11px] font-bold">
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
              className={`px-2.5 py-1 rounded-full transition-colors border ${
                filter === tab.id
                  ? 'bg-[var(--cdb-green)] border-[var(--cdb-brown)]/30 text-[var(--cdb-brown-dark)]'
                  : 'bg-[var(--cdb-cream)]/60 border-transparent text-[var(--cdb-brown-muted)] hover:text-[var(--cdb-brown-dark)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Task Items */}
        <div className="flex-1 min-h-0 overflow-y-auto cute-scroll space-y-1.5 pr-1">
          {filteredTodos.length === 0 ? (
            <div className="h-24 flex items-center justify-center rounded-2xl bg-[var(--cdb-cream)]/65 border border-dashed border-[var(--cdb-border)]">
              <p className="text-xs font-semibold text-[var(--cdb-brown-muted)]">
                {t.todo.emptyList}
              </p>
            </div>
          ) : (
            filteredTodos.map((item) => {
              const isDone = item.status === 'completed';
              const overdue = !isDone && isOverdueDate(item.deadline);
              const dueToday = !isDone && isDueTodayDate(item.deadline);

              return (
                <div
                  key={item.id}
                  className={`group/task rounded-2xl px-2.5 py-2 border border-[var(--cdb-border)] flex items-start gap-2 transition-colors ${
                    isDone ? 'bg-[var(--cdb-cream)]/50 opacity-75' : 'bg-[var(--cdb-cream)]/90'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTodoStatus(item.id)}
                    aria-label={item.title}
                    className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                      isDone
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-[var(--cdb-brown-muted)] hover:border-emerald-500 bg-[var(--cdb-white)]'
                    }`}
                  >
                    {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs font-bold leading-snug break-words ${
                        isDone ? 'line-through text-[var(--cdb-brown-muted)]' : 'text-[var(--cdb-brown-dark)]'
                      }`}
                    >
                      {item.title}
                    </p>

                    <div className="flex flex-wrap items-center gap-1 mt-1">
                      <span
                        className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${PRIORITY_BADGES[item.priority]}`}
                      >
                        {t.todo.priorities[item.priority]}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[var(--cdb-white)] border border-[var(--cdb-border)]">
                        {item.category}
                      </span>
                      {item.status === 'in_progress' && (
                        <button
                          type="button"
                          onClick={() => updateTodo(item.id, { status: 'pending' })}
                          className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[var(--cdb-blue)]"
                        >
                          {t.todo.inProgress}
                        </button>
                      )}
                      {item.status === 'pending' && (
                        <button
                          type="button"
                          onClick={() => updateTodo(item.id, { status: 'in_progress' })}
                          className="text-[10px] font-semibold px-1.5 py-0.2 rounded-full bg-black/5 opacity-0 group-hover/task:opacity-100 transition-opacity"
                        >
                          → {t.todo.inProgress}
                        </button>
                      )}
                      {item.deadline && (
                        <span
                          className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                            overdue
                              ? 'bg-rose-100 text-rose-700'
                              : dueToday
                                ? 'bg-amber-100 text-amber-800'
                                : 'text-[var(--cdb-brown-muted)]'
                          }`}
                        >
                          <Calendar className="w-2.5 h-2.5" />
                          {item.deadline}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover/task:opacity-100 focus-within:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      title={t.todo.editTask}
                      className="p-1 rounded-lg hover:bg-black/5"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTodo(item.id)}
                      title={t.todo.deleteTask}
                      className="p-1 rounded-lg hover:bg-rose-500/15 text-rose-700 dark:text-rose-300"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </WidgetContainer>
  );
};
