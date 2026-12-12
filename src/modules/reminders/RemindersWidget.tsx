import React, { useMemo } from 'react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { getTodayISO, isDueTodayDate, isOverdueDate } from '@/utils/date';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import { PixelBellIcon } from '@/components/ui/PixelIcons';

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
      headerBgClass="bg-[#2F3642]"
      headerTextClass="text-[#E2E6EC]"
      ditherTone="orange"
      icon={<PixelBellIcon className="w-4 h-4 text-[#E09F3E]" />}
    >
      <div className="flex-1 min-h-0 overflow-y-auto pixel-scroll p-2.5 space-y-2.5">
        {upcomingEvents.length === 0 && urgentTodos.length === 0 ? (
          <div className="min-h-[76px] flex items-center justify-center text-center bg-[#1E2229] border-2 border-dashed border-[#4E5766] p-3">
            <p className="font-body text-[13px] text-[#9BA3B0]">{t.reminders.nothingDue}</p>
          </div>
        ) : (
          <>
            {upcomingEvents.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="font-label text-[10px] text-[#E09F3E]">
                  {t.reminders.upcomingEvents}
                </h3>
                <ul className="space-y-1.5">
                  {upcomingEvents.map((evt) => (
                    <li key={evt.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedDate(evt.date)}
                        className="w-full text-left bg-[#1E2229] hover:bg-[#2F3642] border-2 border-black px-2.5 py-1.5 flex items-center justify-between gap-2"
                      >
                        <span className="font-body text-[13px] text-[#E2E6EC] truncate">
                          {evt.title}
                        </span>
                        <span className="font-label text-[10px] text-[#9BA3B0] shrink-0 tabular-nums">
                          {evt.date === todayISO ? t.reminders.dueToday : evt.date}
                          {evt.startTime ? ` · ${evt.startTime}` : ''}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {urgentTodos.length > 0 && (
              <div className="space-y-1.5 pt-2 border-t-2 border-[#323844]">
                <h3 className="font-label text-[10px] text-[#E09F3E]">
                  {t.reminders.dueTasks}
                </h3>
                <div className="space-y-1.5">
                  {urgentTodos.map((task) => {
                    const overdue = isOverdueDate(task.deadline);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleTodoStatus(task.id)}
                        className="w-full text-left bg-[#1E2229] hover:bg-[#2F3642] border-2 border-black border-l-[3px] border-l-[#E09F3E] px-2.5 py-1.5 flex items-center justify-between gap-2"
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <span className="w-2 h-2 bg-[#E09F3E] shrink-0 block" />
                          <span className="font-body text-[13px] text-[#E2E6EC] truncate">
                            {task.title}
                          </span>
                        </span>
                        {overdue && (
                          <span className="font-label text-[9px] px-1.5 py-0.5 bg-[#E04F44] text-[#121417] border border-black shrink-0">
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
