import React, { useMemo } from 'react';
import { BellRing, CalendarClock, CheckCircle2, Sparkles } from 'lucide-react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { getTodayISO, isDueTodayDate, isOverdueDate } from '@/utils/date';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

interface RemindersWidgetProps {
  widget: WidgetConfig;
}

export const RemindersWidget: React.FC<RemindersWidgetProps> = ({ widget }) => {
  const { t } = useTranslation();
  const events = useBoardStore((s) => s.events);
  const todos = useBoardStore((s) => s.todos);
  const setSelectedDate = useBoardStore((s) => s.setSelectedDate);
  const toggleTodoStatus = useBoardStore((s) => s.toggleTodoStatus);

  const todayISO = getTodayISO();

  const upcomingEvents = useMemo(() => {
    return events
      .filter((e) => e.date >= todayISO)
      .sort((a, b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return (a.startTime ?? '').localeCompare(b.startTime ?? '');
      })
      .slice(0, 4);
  }, [events, todayISO]);

  const urgentTodos = useMemo(() => {
    return todos
      .filter(
        (item) =>
          item.status !== 'completed' &&
          (item.priority === 'high' ||
            isDueTodayDate(item.deadline) ||
            isOverdueDate(item.deadline))
      )
      .slice(0, 4);
  }, [todos]);

  return (
    <WidgetContainer
      widget={widget}
      title={t.reminders.title}
      headerBgClass="bg-[var(--cdb-yellow)]"
      tapeTone="yellow"
      icon={<BellRing className="w-4 h-4 text-[var(--cdb-brown-dark)]" />}
    >
      <div className="flex-1 min-h-0 overflow-y-auto cute-scroll p-3 space-y-2.5">
        {upcomingEvents.length === 0 && urgentTodos.length === 0 ? (
          <div className="h-full min-h-[76px] flex flex-col items-center justify-center text-center rounded-2xl bg-[var(--cdb-yellow)]/45 border border-dashed border-[var(--cdb-border)] p-3">
            <Sparkles className="w-5 h-5 text-amber-500 mb-1" />
            <p className="text-xs font-semibold text-[var(--cdb-brown-muted)]">
              {t.reminders.nothingDue}
            </p>
          </div>
        ) : (
          <>
            {upcomingEvents.length > 0 && (
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--cdb-brown-muted)] mb-1">
                  {t.reminders.upcomingEvents}
                </p>
                <div className="space-y-1">
                  {upcomingEvents.map((evt) => (
                    <button
                      key={evt.id}
                      type="button"
                      onClick={() => setSelectedDate(evt.date)}
                      className="w-full text-left px-2.5 py-1.5 rounded-xl bg-[var(--cdb-yellow)]/65 hover:bg-[var(--cdb-yellow)] border border-[var(--cdb-border)] flex items-center justify-between gap-2 transition-colors"
                    >
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <CalendarClock className="w-3.5 h-3.5 shrink-0 text-[var(--cdb-brown)]" />
                        <span className="text-xs font-bold truncate">{evt.title}</span>
                      </span>
                      <span className="text-[10px] font-extrabold shrink-0 text-[var(--cdb-brown-muted)]">
                        {evt.date === todayISO ? t.reminders.dueToday : evt.date}
                        {evt.startTime ? ` · ${evt.startTime}` : ''}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {urgentTodos.length > 0 && (
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--cdb-brown-muted)] mb-1">
                  {t.reminders.dueTasks}
                </p>
                <div className="space-y-1">
                  {urgentTodos.map((task) => {
                    const overdue = isOverdueDate(task.deadline);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleTodoStatus(task.id)}
                        className="w-full text-left px-2.5 py-1.5 rounded-xl bg-[var(--cdb-cream)] hover:bg-[var(--cdb-green)]/50 border border-[var(--cdb-border)] flex items-center justify-between gap-2 transition-colors"
                      >
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                          <span className="text-xs font-bold truncate">{task.title}</span>
                        </span>
                        {overdue && (
                          <span className="text-[10px] font-extrabold px-1.5 rounded-full bg-rose-100 text-rose-700 shrink-0">
                            {t.reminders.overdue}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </WidgetContainer>
  );
};
