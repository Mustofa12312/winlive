import React, { useMemo, useState } from 'react';
import { addMonths, addWeeks, addDays, format, isSameMonth, parseISO } from 'date-fns';
import { useForm } from 'react-hook-form';
import {
  Bell,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { CalendarEvent, StickyNoteColor, WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLORS, NOTE_COLOR_KEYS } from '@/utils/colors';
import {
  formatISODate,
  getDateLocale,
  getMonthGridDays,
  getTodayISO,
  getWeekDays,
} from '@/utils/date';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

type CalendarViewMode = 'month' | 'week' | 'day';

interface EventFormValues {
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  description: string;
  color: StickyNoteColor;
  reminderMinutes: string;
}

interface CalendarWidgetProps {
  widget: WidgetConfig;
}

const DAY_HOURS = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

export const CalendarWidget: React.FC<CalendarWidgetProps> = ({ widget }) => {
  const { t, language } = useTranslation();
  const events = useBoardStore((s) => s.events);
  const selectedDate = useBoardStore((s) => s.selectedDate);
  const setSelectedDate = useBoardStore((s) => s.setSelectedDate);
  const addEvent = useBoardStore((s) => s.addEvent);
  const updateEvent = useBoardStore((s) => s.updateEvent);
  const deleteEvent = useBoardStore((s) => s.deleteEvent);
  const updateWidgetConfig = useBoardStore((s) => s.updateWidgetConfig);
  const darkMode = useBoardStore((s) => s.settings.darkMode);

  const initialView = (widget.config.viewMode as CalendarViewMode) || 'month';
  const [viewMode, setViewMode] = useState<CalendarViewMode>(initialView);
  const [cursorDate, setCursorDate] = useState<Date>(() => parseISO(selectedDate));
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);

  const todayISO = getTodayISO();

  const { register, handleSubmit, reset, watch, setValue } = useForm<EventFormValues>({
    defaultValues: {
      title: '',
      date: selectedDate,
      startTime: '09:00',
      endTime: '10:00',
      description: '',
      color: 'blue',
      reminderMinutes: '15',
    },
  });

  const selectedColor = watch('color');

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const evt of events) {
      const list = map.get(evt.date) ?? [];
      list.push(evt);
      map.set(evt.date, list);
    }
    for (const [, list] of map) {
      list.sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? ''));
    }
    return map;
  }, [events]);

  const monthDays = useMemo(() => getMonthGridDays(cursorDate), [cursorDate]);
  const weekDays = useMemo(() => getWeekDays(cursorDate), [cursorDate]);
  const selectedDayEvents = eventsByDate.get(selectedDate) ?? [];

  const switchViewMode = (mode: CalendarViewMode) => {
    setViewMode(mode);
    updateWidgetConfig(widget.id, { viewMode: mode });
  };

  const navigatePrev = () => {
    if (viewMode === 'month') setCursorDate((d) => addMonths(d, -1));
    else if (viewMode === 'week') setCursorDate((d) => addWeeks(d, -1));
    else {
      const next = addDays(parseISO(selectedDate), -1);
      setCursorDate(next);
      setSelectedDate(formatISODate(next));
    }
  };

  const navigateNext = () => {
    if (viewMode === 'month') setCursorDate((d) => addMonths(d, 1));
    else if (viewMode === 'week') setCursorDate((d) => addWeeks(d, 1));
    else {
      const next = addDays(parseISO(selectedDate), 1);
      setCursorDate(next);
      setSelectedDate(formatISODate(next));
    }
  };

  const jumpToToday = () => {
    const now = new Date();
    setCursorDate(now);
    setSelectedDate(formatISODate(now));
  };

  const openCreateForm = (prefillHour?: number) => {
    setEditingEvent(null);
    const startH = prefillHour !== undefined ? String(prefillHour).padStart(2, '0') : '09';
    const endH = prefillHour !== undefined ? String(Math.min(23, prefillHour + 1)).padStart(2, '0') : '10';
    reset({
      title: '',
      date: selectedDate,
      startTime: `${startH}:00`,
      endTime: `${endH}:00`,
      description: '',
      color: 'blue',
      reminderMinutes: '15',
    });
    setIsFormOpen(true);
  };

  const openEditForm = (evt: CalendarEvent) => {
    setEditingEvent(evt);
    reset({
      title: evt.title,
      date: evt.date,
      startTime: evt.startTime ?? '',
      endTime: evt.endTime ?? '',
      description: evt.description ?? '',
      color: evt.color,
      reminderMinutes: evt.reminderMinutes !== undefined ? String(evt.reminderMinutes) : '',
    });
    setIsFormOpen(true);
  };

  const onSubmit = (values: EventFormValues) => {
    const title = values.title.trim();
    if (!title) return;
    const reminder =
      values.reminderMinutes !== '' ? Number(values.reminderMinutes) : undefined;

    if (editingEvent) {
      updateEvent(editingEvent.id, {
        title,
        date: values.date,
        startTime: values.startTime || undefined,
        endTime: values.endTime || undefined,
        description: values.description.trim() || undefined,
        color: values.color,
        reminderMinutes: reminder,
      });
    } else {
      addEvent({
        title,
        date: values.date,
        startTime: values.startTime || undefined,
        endTime: values.endTime || undefined,
        description: values.description.trim() || undefined,
        color: values.color,
        reminderMinutes: reminder,
      });
    }

    setSelectedDate(values.date);
    setCursorDate(parseISO(values.date));
    setIsFormOpen(false);
    setEditingEvent(null);
  };

  const renderEventCard = (evt: CalendarEvent) => {
    const palette = NOTE_COLORS[evt.color] ?? NOTE_COLORS.blue;
    return (
      <div
        key={evt.id}
        className="group/evt rounded-2xl p-2 border border-[var(--cdb-border)] flex items-start justify-between gap-2 transition-transform hover:scale-[1.01]"
        style={{
          backgroundColor: darkMode ? palette.bgDark : palette.bg,
        }}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-xs text-[var(--cdb-brown-dark)] truncate">
              {evt.title}
            </span>
            {evt.reminderMinutes !== undefined && (
              <Bell className="w-3 h-3 shrink-0 text-amber-600 dark:text-amber-300" />
            )}
          </div>
          {(evt.startTime || evt.endTime) && (
            <div className="flex items-center gap-1 mt-0.5 text-[11px] font-semibold text-[var(--cdb-brown-muted)]">
              <Clock className="w-3 h-3" />
              <span>
                {evt.startTime ?? '--:--'}
                {evt.endTime ? ` – ${evt.endTime}` : ''}
              </span>
            </div>
          )}
          {evt.description && (
            <p className="mt-0.5 text-[11px] text-[var(--cdb-brown)] line-clamp-2">
              {evt.description}
            </p>
          )}
        </div>
        <div className="flex items-center gap-0.5 shrink-0 opacity-75 group-hover/evt:opacity-100">
          <button
            type="button"
            onClick={() => openEditForm(evt)}
            title={t.calendar.editEvent}
            className="p-1 rounded-lg hover:bg-black/10"
          >
            <Pencil className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => deleteEvent(evt.id)}
            title={t.calendar.deleteEvent}
            className="p-1 rounded-lg hover:bg-rose-500/20 text-rose-700 dark:text-rose-300"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.calendar}
      headerBgClass="bg-[var(--cdb-blue)]"
      tapeTone="blue"
      icon={<CalendarIcon className="w-4 h-4 text-[var(--cdb-brown-dark)]" />}
      headerActions={
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openCreateForm();
          }}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/75 dark:bg-black/25 hover:bg-white text-[11px] font-bold text-[var(--cdb-brown-dark)] transition-colors"
        >
          <Plus className="w-3 h-3" />
          <span className="hidden sm:inline">{t.calendar.addEvent}</span>
        </button>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col p-3 gap-2.5 overflow-hidden">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={navigatePrev}
              aria-label="Previous"
              className="p-1 rounded-lg hover:bg-[var(--cdb-blue)]/50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-display text-sm font-semibold capitalize min-w-[110px] text-center">
              {viewMode === 'day'
                ? format(parseISO(selectedDate), 'd MMM yyyy', {
                    locale: getDateLocale(language),
                  })
                : format(cursorDate, 'MMMM yyyy', {
                    locale: getDateLocale(language),
                  })}
            </span>
            <button
              type="button"
              onClick={navigateNext}
              aria-label="Next"
              className="p-1 rounded-lg hover:bg-[var(--cdb-blue)]/50 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={jumpToToday}
              className="ml-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[var(--cdb-blue)]/70 hover:bg-[var(--cdb-blue)] transition-colors"
            >
              {t.calendar.today}
            </button>
          </div>

          <div className="inline-flex rounded-xl bg-[var(--cdb-cream)] p-0.5 border border-[var(--cdb-border)] text-[11px] font-bold">
            {(['month', 'week', 'day'] as CalendarViewMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => switchViewMode(mode)}
                className={`px-2 py-0.5 rounded-lg transition-colors ${
                  viewMode === mode
                    ? 'bg-[var(--cdb-blue)] text-[var(--cdb-brown-dark)] shadow-xs'
                    : 'text-[var(--cdb-brown-muted)] hover:text-[var(--cdb-brown-dark)]'
                }`}
              >
                {mode === 'month'
                  ? t.calendar.monthView
                  : mode === 'week'
                    ? t.calendar.weekView
                    : t.calendar.dayView}
              </button>
            ))}
          </div>
        </div>

        {/* Create/Edit Event Form */}
        {isFormOpen && (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-cream)] p-2.5 flex flex-col gap-2 text-xs shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-[var(--cdb-brown-dark)]">
                {editingEvent ? t.calendar.editEvent : t.calendar.addEvent}
              </span>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="p-0.5 rounded-full hover:bg-black/5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <input
              type="text"
              placeholder={t.calendar.eventTitle}
              {...register('title', { required: true })}
              className="w-full px-2.5 py-1.5 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] text-[var(--cdb-brown-dark)] outline-none focus:ring-2 focus:ring-[var(--cdb-blue)]"
            />
            <div className="grid grid-cols-3 gap-1.5">
              <input
                type="date"
                {...register('date', { required: true })}
                className="px-2 py-1 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] text-[11px]"
              />
              <input
                type="time"
                {...register('startTime')}
                aria-label={t.calendar.startTime}
                className="px-2 py-1 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] text-[11px]"
              />
              <input
                type="time"
                {...register('endTime')}
                aria-label={t.calendar.endTime}
                className="px-2 py-1 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] text-[11px]"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <select
                {...register('reminderMinutes')}
                aria-label={t.calendar.reminder}
                className="px-2 py-1 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] text-[11px]"
              >
                <option value="">{t.calendar.noReminder}</option>
                <option value="5">5 {t.calendar.minutesBefore}</option>
                <option value="10">10 {t.calendar.minutesBefore}</option>
                <option value="15">15 {t.calendar.minutesBefore}</option>
                <option value="30">30 {t.calendar.minutesBefore}</option>
                <option value="60">60 {t.calendar.minutesBefore}</option>
              </select>
              <div className="flex items-center gap-1">
                {NOTE_COLOR_KEYS.map((colorKey) => (
                  <button
                    key={colorKey}
                    type="button"
                    onClick={() => setValue('color', colorKey)}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      selectedColor === colorKey
                        ? 'scale-125 border-[var(--cdb-brown-dark)]'
                        : 'border-black/15'
                    }`}
                    style={{ backgroundColor: NOTE_COLORS[colorKey].dot }}
                    aria-label={colorKey}
                  />
                ))}
              </div>
            </div>
            <input
              type="text"
              placeholder={t.calendar.description}
              {...register('description')}
              className="w-full px-2.5 py-1 rounded-xl border border-[var(--cdb-border)] bg-[var(--cdb-white)] text-[11px] outline-none"
            />
            <div className="flex justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-2.5 py-1 rounded-xl border border-[var(--cdb-border)] hover:bg-black/5 font-semibold"
              >
                {t.calendar.cancel}
              </button>
              <button
                type="submit"
                className="px-3 py-1 rounded-xl bg-[var(--cdb-blue)] hover:brightness-95 font-bold text-[var(--cdb-brown-dark)]"
              >
                {t.calendar.save}
              </button>
            </div>
          </form>
        )}

        {/* Month Grid */}
        {viewMode === 'month' && (
          <div>
            <div className="grid grid-cols-7 gap-1 mb-1">
              {t.calendar.weekdaysShort.map((day) => (
                <div
                  key={day}
                  className="text-center text-[10px] font-extrabold uppercase tracking-wider text-[var(--cdb-brown-muted)]"
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {monthDays.map((dayDate) => {
                const iso = formatISODate(dayDate);
                const isCurrentMonth = isSameMonth(dayDate, cursorDate);
                const isToday = iso === todayISO;
                const isSelected = iso === selectedDate;
                const dayEvents = eventsByDate.get(iso) ?? [];

                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedDate(iso)}
                    className={`relative h-8 rounded-xl text-xs font-bold flex flex-col items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-[var(--cdb-blue)] text-[var(--cdb-brown-dark)] ring-2 ring-[var(--cdb-brown)]/40'
                        : isToday
                          ? 'bg-[var(--cdb-pink)]/75 text-[var(--cdb-brown-dark)]'
                          : isCurrentMonth
                            ? 'hover:bg-[var(--cdb-cream)] text-[var(--cdb-brown-dark)]'
                            : 'text-[var(--cdb-brown-muted)]/45 hover:bg-[var(--cdb-cream)]/50'
                    }`}
                  >
                    <span>{format(dayDate, 'd')}</span>
                    {dayEvents.length > 0 && (
                      <span className="flex gap-0.5 mt-0.5">
                        {dayEvents.slice(0, 3).map((evt) => (
                          <span
                            key={evt.id}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: NOTE_COLORS[evt.color].accent }}
                          />
                        ))}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Week Strip */}
        {viewMode === 'week' && (
          <div className="grid grid-cols-7 gap-1">
            {weekDays.map((dayDate) => {
              const iso = formatISODate(dayDate);
              const isToday = iso === todayISO;
              const isSelected = iso === selectedDate;
              const count = (eventsByDate.get(iso) ?? []).length;

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSelectedDate(iso)}
                  className={`py-2 px-1 rounded-2xl flex flex-col items-center gap-1 border transition-all ${
                    isSelected
                      ? 'bg-[var(--cdb-blue)] border-[var(--cdb-brown)]/40'
                      : isToday
                        ? 'bg-[var(--cdb-pink)]/65 border-[var(--cdb-border)]'
                        : 'bg-[var(--cdb-cream)]/60 border-transparent hover:border-[var(--cdb-border)]'
                  }`}
                >
                  <span className="text-[10px] font-bold text-[var(--cdb-brown-muted)] uppercase">
                    {format(dayDate, 'EEE', { locale: getDateLocale(language) })}
                  </span>
                  <span className="text-sm font-extrabold">{format(dayDate, 'd')}</span>
                  <span className="text-[10px] font-bold px-1.5 rounded-full bg-white/70 dark:bg-black/20">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Day View Hourly Timeline OR Selected Date Agenda */}
        {viewMode === 'day' ? (
          <div
            data-testid="calendar-day-timeline"
            className="flex-1 min-h-0 flex flex-col border-t border-[var(--cdb-border)] pt-2"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-extrabold capitalize">
                {t.calendar.dayTimeline} —{' '}
                {format(parseISO(selectedDate), 'EEEE, d MMM', {
                  locale: getDateLocale(language),
                })}
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--cdb-cream)] border border-[var(--cdb-border)]">
                {selectedDayEvents.length}
              </span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto cute-scroll pr-1 space-y-1">
              {/* All-day / untimed events */}
              {selectedDayEvents
                .filter((e) => !e.startTime)
                .map((evt) => (
                  <div key={evt.id} className="mb-1.5">
                    <span className="text-[10px] font-bold text-[var(--cdb-brown-muted)] block mb-0.5">
                      {t.calendar.allDay}
                    </span>
                    {renderEventCard(evt)}
                  </div>
                ))}

              {DAY_HOURS.map((hour) => {
                const hourPrefix = `${String(hour).padStart(2, '0')}:`;
                const slotEvents = selectedDayEvents.filter((e) =>
                  e.startTime?.startsWith(hourPrefix)
                );

                return (
                  <div
                    key={hour}
                    className="flex items-start gap-2 min-h-[34px] py-1 border-b border-dashed border-[var(--cdb-border)]/60 group/slot"
                  >
                    <button
                      type="button"
                      onClick={() => openCreateForm(hour)}
                      title={`${t.calendar.addEvent} (${hourPrefix}00)`}
                      className="w-11 shrink-0 text-[11px] font-extrabold text-[var(--cdb-brown-muted)] hover:text-[var(--cdb-brown-dark)] text-left pt-0.5"
                    >
                      {hourPrefix}00
                    </button>
                    <div className="flex-1 min-w-0 space-y-1">
                      {slotEvents.length > 0 ? (
                        slotEvents.map((evt) => renderEventCard(evt))
                      ) : (
                        <button
                          type="button"
                          onClick={() => openCreateForm(hour)}
                          className="w-full h-5 rounded-lg opacity-0 group-hover/slot:opacity-100 hover:bg-[var(--cdb-blue)]/25 text-[10px] font-bold text-[var(--cdb-brown-muted)] text-left px-2 transition-opacity"
                        >
                          + {t.calendar.addEvent}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col border-t border-[var(--cdb-border)] pt-2">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-extrabold text-[var(--cdb-brown-dark)] capitalize">
                {t.calendar.upcomingAgenda} —{' '}
                {format(parseISO(selectedDate), 'EEE, d MMM', {
                  locale: getDateLocale(language),
                })}
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[var(--cdb-cream)] border border-[var(--cdb-border)]">
                {selectedDayEvents.length}
              </span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto cute-scroll space-y-1.5 pr-1">
              {selectedDayEvents.length === 0 ? (
                <div className="h-full min-h-[64px] flex flex-col items-center justify-center text-center px-3 py-2 rounded-2xl bg-[var(--cdb-cream)]/70 border border-dashed border-[var(--cdb-border)]">
                  <p className="text-xs text-[var(--cdb-brown-muted)] font-semibold">
                    {t.calendar.noEvents}
                  </p>
                </div>
              ) : (
                selectedDayEvents.map((evt) => renderEventCard(evt))
              )}
            </div>
          </div>
        )}
      </div>
    </WidgetContainer>
  );
};
