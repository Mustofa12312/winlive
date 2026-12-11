import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import {
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  Moon,
  Pencil,
  Sparkles,
  StickyNote as StickyNoteIcon,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { getDateLocale, getTodayISO } from '@/utils/date';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

interface ClockWidgetProps {
  widget: WidgetConfig;
}

export const ClockWidget: React.FC<ClockWidgetProps> = ({ widget }) => {
  const { t, language } = useTranslation();
  const settings = useBoardStore((s) => s.settings);
  const updateSettings = useBoardStore((s) => s.updateSettings);
  const todos = useBoardStore((s) => s.todos);
  const events = useBoardStore((s) => s.events);
  const notes = useBoardStore((s) => s.notes);

  const [now, setNow] = useState<Date>(() => new Date());
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(settings.userName);

  useEffect(() => {
    setNameDraft(settings.userName);
  }, [settings.userName]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hour = now.getHours();
  let greeting = t.greetings.morning;
  let GreetingIcon = Sunrise;
  if (hour >= 11 && hour < 15) {
    greeting = t.greetings.afternoon;
    GreetingIcon = Sun;
  } else if (hour >= 15 && hour < 19) {
    greeting = t.greetings.evening;
    GreetingIcon = Sunset;
  } else if (hour >= 19 || hour < 5) {
    greeting = t.greetings.night;
    GreetingIcon = Moon;
  }

  const timePattern = settings.clock24h
    ? settings.showSeconds
      ? 'HH:mm:ss'
      : 'HH:mm'
    : settings.showSeconds
      ? 'hh:mm:ss a'
      : 'hh:mm a';

  const formattedTime = format(now, timePattern);
  const formattedDate = format(now, 'EEEE, d MMMM yyyy', {
    locale: getDateLocale(language),
  });

  const todayISO = getTodayISO();
  const activeTasksCount = todos.filter((item) => item.status !== 'completed').length;
  const todayEventsCount = events.filter((evt) => evt.date === todayISO).length;
  const notesCount = notes.length;

  const commitName = () => {
    const trimmed = nameDraft.trim();
    if (trimmed) {
      updateSettings({ userName: trimmed });
    } else {
      setNameDraft(settings.userName);
    }
    setEditingName(false);
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.clock}
      headerBgClass="bg-[var(--cdb-cream)]"
      tapeTone="yellow"
      icon={<Clock3 className="w-4 h-4 text-[var(--cdb-brown)]" />}
    >
      <div className="flex-1 flex flex-wrap items-center justify-between gap-3 px-5 py-2.5 overflow-y-auto cute-scroll">
        {/* Left: Greeting + Date */}
        <div className="min-w-[200px] flex-1">
          <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[var(--cdb-brown-dark)]">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--cdb-yellow)] border border-[var(--cdb-border)]">
              <GreetingIcon className="w-4 h-4 text-[var(--cdb-brown-dark)]" />
            </span>
            <span>{greeting},</span>
            {editingName ? (
              <input
                type="text"
                value={nameDraft}
                autoFocus
                maxLength={24}
                onChange={(e) => setNameDraft(e.target.value)}
                onBlur={commitName}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitName();
                  if (e.key === 'Escape') {
                    setNameDraft(settings.userName);
                    setEditingName(false);
                  }
                }}
                className="px-2 py-0.5 rounded-lg border border-[var(--cdb-border)] bg-[var(--cdb-cream)] text-[var(--cdb-brown-dark)] font-bold outline-none w-32 text-sm"
              />
            ) : (
              <button
                type="button"
                onClick={() => setEditingName(true)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-xl bg-[var(--cdb-pink)]/65 hover:bg-[var(--cdb-pink)] transition-colors text-[var(--cdb-brown-dark)]"
                title={t.settings.userName}
              >
                <span>{settings.userName}!</span>
                <Pencil className="w-3 h-3 opacity-60" />
              </button>
            )}
          </div>
          <p className="mt-1 text-xs sm:text-sm font-semibold text-[var(--cdb-brown-muted)] capitalize">
            {formattedDate}
          </p>
        </div>

        {/* Center/Right: Summary Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--cdb-green)]/80 border border-[var(--cdb-border)] text-xs font-bold text-[var(--cdb-brown-dark)]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {activeTasksCount} {t.clock.tasksRemaining}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--cdb-blue)]/85 border border-[var(--cdb-border)] text-xs font-bold text-[var(--cdb-brown-dark)]">
            <CalendarCheck2 className="w-3.5 h-3.5" />
            <span>
              {todayEventsCount} {t.clock.eventsToday}
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--cdb-pink)]/80 border border-[var(--cdb-border)] text-xs font-bold text-[var(--cdb-brown-dark)]">
            <StickyNoteIcon className="w-3.5 h-3.5" />
            <span>
              {notesCount} {t.clock.notesCount}
            </span>
          </div>
        </div>

        {/* Far Right: Real-time Digital Clock */}
        <div className="flex items-center gap-2 pl-2 border-l border-[var(--cdb-border)]">
          <Sparkles className="w-4 h-4 text-amber-500 hidden sm:block" />
          <time
            data-testid="digital-clock-time"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-[var(--cdb-brown-dark)]"
          >
            {formattedTime}
          </time>
        </div>
      </div>
    </WidgetContainer>
  );
};
