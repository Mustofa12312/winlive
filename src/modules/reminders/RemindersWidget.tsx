import React, { useEffect, useMemo, useState } from 'react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { getTodayISO, isDueTodayDate, isOverdueDate } from '@/utils/date';
import { ambientAudioEngine } from '@/services/audio/ambientAudioService';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelBellIcon,
  PixelPauseIcon,
  PixelPlayIcon,
  PixelResetIcon,
} from '@/components/ui/PixelIcons';

interface RemindersWidgetProps {
  widget: WidgetConfig;
}

const FOCUS_PRESETS = [
  { id: '25', minutes: 25, xp: 35, label: '25m' },
  { id: '50', minutes: 50, xp: 60, label: '50m' },
  { id: '5', minutes: 5, xp: 10, label: '5m' },
] as const;

export const RemindersWidget: React.FC<RemindersWidgetProps> = ({ widget }) => {
  const { t } = useTranslation();
  const events = useBoardStore((s) => s.events);
  const todos = useBoardStore((s) => s.todos);
  const setSelectedDate = useBoardStore((s) => s.setSelectedDate);
  const toggleTodoStatus = useBoardStore((s) => s.toggleTodoStatus);
  const grantPetXp = useBoardStore((s) => s.grantPetXp);

  const [presetIdx, setPresetIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_PRESETS[0].minutes * 60);
  const [running, setRunning] = useState(false);

  const activePreset = FOCUS_PRESETS[presetIdx];
  const totalSeconds = activePreset.minutes * 60;
  const focusProgressPct = Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          ambientAudioEngine.playChime();
          grantPetXp(activePreset.xp, t.reminders.focusSessionDoneXp);
          return activePreset.minutes * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, activePreset.minutes, activePreset.xp, grantPetXp, t.reminders.focusSessionDoneXp]);

  const selectPreset = (idx: number) => {
    setRunning(false);
    setPresetIdx(idx);
    setSecondsLeft(FOCUS_PRESETS[idx].minutes * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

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
        {/* Compact Focus / Pomodoro Timer */}
        <div
          data-testid="focus-timer"
          className="bg-[#1E2229] border-2 border-black p-2 space-y-1.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[10px] text-[#E09F3E]">
              {t.reminders.focusTimer}
            </span>
            <div className="flex items-center gap-1">
              {FOCUS_PRESETS.map((preset, idx) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => selectPreset(idx)}
                  className={`px-1.5 py-0.5 font-label text-[9px] border border-black ${
                    presetIdx === idx
                      ? 'bg-[#2B4C7E] text-[#EEF4FF]'
                      : 'bg-[#121417] text-[#9BA3B0] hover:text-[#E2E6EC]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <time
              data-testid="focus-timer-display"
              className="font-display text-[18px] text-[#E2E6EC] tabular-nums leading-none"
            >
              {mm}:{ss}
            </time>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-testid="focus-timer-toggle"
                onClick={() => setRunning((r) => !r)}
                className={`pixel-bevel-btn inline-flex items-center gap-1 px-2 py-1 border-2 border-black font-label text-[9px] ${
                  running
                    ? 'bg-[#E09F3E] text-[#121417]'
                    : 'bg-[#D9531E] text-[#121417]'
                }`}
              >
                {running ? (
                  <>
                    <PixelPauseIcon className="w-3 h-3" />
                    <span>{t.reminders.focusPause}</span>
                  </>
                ) : (
                  <>
                    <PixelPlayIcon className="w-3 h-3" />
                    <span>{t.reminders.focusStart}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                data-testid="focus-timer-reset"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(activePreset.minutes * 60);
                }}
                title={t.reminders.focusReset}
                aria-label={t.reminders.focusReset}
                className="p-1 bg-[#2F3642] border-2 border-black text-[#E2E6EC] hover:text-[#E09F3E]"
              >
                <PixelResetIcon className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="w-full h-1.5 bg-[#121417] border border-black overflow-hidden">
            <div
              className="h-full pixel-progress-fill"
              style={{ width: `${focusProgressPct}%` }}
            />
          </div>
        </div>

        {upcomingEvents.length === 0 && urgentTodos.length === 0 ? (
          <div className="min-h-[60px] flex items-center justify-center text-center bg-[#1E2229] border-2 border-dashed border-[#4E5766] p-2.5">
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
