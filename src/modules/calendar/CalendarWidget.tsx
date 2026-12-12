import React, { useMemo, useState } from 'react';
import { addMonths, addWeeks, addDays, format, isSameMonth } from 'date-fns';
import { useForm } from 'react-hook-form';
import type { CalendarEvent, StickyNoteColor, WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { NOTE_COLOR_KEYS, getNoteColors } from '@/utils/colors';
import {
  formatISODate,
  getDateLocale,
  getMonthGridDays,
  getTodayISO,
  getWeekDays,
  safeParseISODate,
} from '@/utils/date';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelBellIcon,
  PixelCalendarIcon,
  PixelChevronLeftIcon,
  PixelChevronRightIcon,
  PixelClockIcon,
  PixelCloseIcon,
  PixelPencilIcon,
  PixelTrashIcon,
} from '@/components/ui/PixelIcons';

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
  const uiStyle = useBoardStore((s) => s.settings.uiStyle);
  const noteColors = getNoteColors(uiStyle);
  const selectedDate = useBoardStore((s) => s.selectedDate);
  const setSelectedDate = useBoardStore((s) => s.setSelectedDate);
  const addEvent = useBoardStore((s) => s.addEvent);
  const updateEvent = useBoardStore((s) => s.updateEvent);
  const deleteEvent = useBoardStore((s) => s.deleteEvent);
  const updateWidgetConfig = useBoardStore((s) => s.updateWidgetConfig);

  const initialView = (widget.config.viewMode as CalendarViewMode) || 'month';
  const [viewMode, setViewMode] = useState<CalendarViewMode>(initialView);
  const [cursorDate, setCursorDate] = useState<Date>(() => safeParseISODate(selectedDate));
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
      const next = addDays(safeParseISODate(selectedDate), -1);
      setCursorDate(next);
      setSelectedDate(formatISODate(next));
    }
  };

  const navigateNext = () => {
    if (viewMode === 'month') setCursorDate((d) => addMonths(d, 1));
    else if (viewMode === 'week') setCursorDate((d) => addWeeks(d, 1));
    else {
      const next = addDays(safeParseISODate(selectedDate), 1);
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
    const endH =
      prefillHour !== undefined ? String(Math.min(23, prefillHour + 1)).padStart(2, '0') : '10';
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
    setCursorDate(safeParseISODate(values.date));
    setIsFormOpen(false);
    setEditingEvent(null);
  };

  const renderEventCard = (evt: CalendarEvent) => {
    const palette = noteColors[evt.color] ?? noteColors.blue;
    return (
      <div
        key={evt.id}
        className="group/evt border-2 border-black pixel-shadow-sm p-2.5 space-y-1"
        style={{
          backgroundColor: palette.accentBg,
          color: palette.accentText,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-title text-[12px] truncate">{evt.title}</span>
            {evt.reminderMinutes !== undefined && (
              <PixelBellIcon className="w-3.5 h-3.5 shrink-0 text-[#E09F3E]" />
            )}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => openEditForm(evt)}
              title={t.calendar.editEvent}
              className="p-0.5 hover:text-[#E09F3E]"
            >
              <PixelPencilIcon className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => deleteEvent(evt.id)}
              title={t.calendar.deleteEvent}
              className="p-0.5 text-[#E09F3E] hover:text-[#E04F44]"
            >
              <PixelTrashIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {(evt.startTime || evt.endTime) && (
          <div className="flex items-center gap-1.5">
            <PixelClockIcon className="w-3 h-3 shrink-0" />
            <span className="font-label text-[10px] tabular-nums">
              {evt.startTime ?? '--:--'}
              {evt.endTime ? ` – ${evt.endTime}` : ''}
            </span>
          </div>
        )}
        {evt.description && (
          <p className="font-body text-[13px] leading-snug opacity-95">{evt.description}</p>
        )}
      </div>
    );
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.calendar}
      headerBgClass="bg-[#2B4C7E]"
      headerTextClass="text-[#EEF4FF]"
      ditherTone="blue"
      icon={<PixelCalendarIcon className="w-4 h-4 text-[#EEF4FF]" />}
      headerActions={
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openCreateForm();
          }}
          className="pixel-bevel-btn bg-[#D9531E] text-[#121417] border-2 border-black px-2 py-0.5 font-label text-[10px] shrink-0"
        >
          {t.calendar.addEvent}
        </button>
      }
    >
      <div className="flex-1 min-h-0 flex flex-col p-2.5 gap-2 overflow-hidden">
        {/* Month Navigation + View Switcher */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={navigatePrev}
              aria-label="Previous"
              className="p-1 bg-[#2F3642] border-2 border-black text-[#E2E6EC] hover:bg-[#3A4250]"
            >
              <PixelChevronLeftIcon className="w-3 h-3" />
            </button>
            <span className="font-title text-[12px] text-[#E2E6EC] capitalize min-w-[105px] text-center">
              {viewMode === 'day'
                ? format(safeParseISODate(selectedDate), 'd MMM yyyy', {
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
              className="p-1 bg-[#2F3642] border-2 border-black text-[#E2E6EC] hover:bg-[#3A4250]"
            >
              <PixelChevronRightIcon className="w-3 h-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={jumpToToday}
            className="pixel-shadow-sm bg-[#2F3642] border-2 border-black px-2 py-0.5 font-label text-[10px] text-[#E2E6EC] hover:bg-[#3A4250]"
          >
            {t.calendar.today}
          </button>
        </div>

        {/* Bulan / Minggu / Hari */}
        <div className="grid grid-cols-3 border-2 border-black bg-[#121417]">
          {(['month', 'week', 'day'] as CalendarViewMode[]).map((mode, idx) => (
            <button
              key={mode}
              type="button"
              onClick={() => switchViewMode(mode)}
              className={`py-1 font-label text-[10px] ${
                idx < 2 ? 'border-r-2 border-black' : ''
              } ${
                viewMode === mode
                  ? 'bg-[#2B4C7E] text-[#EEF4FF]'
                  : 'text-[#9BA3B0] hover:text-[#E2E6EC]'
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

        {/* Add / Edit Form */}
        {isFormOpen && (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="border-2 border-black bg-[#1E2229] p-2.5 flex flex-col gap-2 pixel-shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-[10px] text-[#E09F3E]">
                {editingEvent ? t.calendar.editEvent : t.calendar.addEvent}
              </span>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="p-0.5 hover:text-[#E04F44]"
              >
                <PixelCloseIcon className="w-3.5 h-3.5" />
              </button>
            </div>
            <input
              type="text"
              placeholder={t.calendar.eventTitle}
              {...register('title', { required: true })}
              className="pixel-inset w-full px-2.5 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none focus:border-[#D9531E]"
            />
            <div className="grid grid-cols-3 gap-1.5">
              <input
                type="date"
                {...register('date', { required: true })}
                className="pixel-inset px-1.5 py-1 border-2 border-black bg-[#121417] font-label text-[10px] text-[#E2E6EC]"
              />
              <input
                type="time"
                {...register('startTime')}
                aria-label={t.calendar.startTime}
                className="pixel-inset px-1.5 py-1 border-2 border-black bg-[#121417] font-label text-[10px] text-[#E2E6EC]"
              />
              <input
                type="time"
                {...register('endTime')}
                aria-label={t.calendar.endTime}
                className="pixel-inset px-1.5 py-1 border-2 border-black bg-[#121417] font-label text-[10px] text-[#E2E6EC]"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <select
                {...register('reminderMinutes')}
                aria-label={t.calendar.reminder}
                className="px-2 py-1 border-2 border-black bg-[#121417] font-label text-[10px] text-[#E2E6EC]"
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
                    className={`w-4 h-4 border-2 ${
                      selectedColor === colorKey ? 'border-[#E09F3E] scale-110' : 'border-black'
                    }`}
                    style={{ backgroundColor: noteColors[colorKey].dot }}
                    aria-label={colorKey}
                  />
                ))}
              </div>
            </div>
            <input
              type="text"
              placeholder={t.calendar.description}
              {...register('description')}
              className="pixel-inset w-full px-2.5 py-1.5 border-2 border-black bg-[#121417] font-body text-[13px] text-[#E2E6EC] outline-none"
            />
            <div className="flex justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="pixel-bevel-btn px-2.5 py-1 border-2 border-black bg-[#2F3642] text-[#E2E6EC] font-label text-[10px]"
              >
                {t.calendar.cancel}
              </button>
              <button
                type="submit"
                className="pixel-bevel-btn px-3 py-1 border-2 border-black bg-[#D9531E] text-[#121417] font-label text-[10px]"
              >
                {t.calendar.save}
              </button>
            </div>
          </form>
        )}

        {/* Month Grid */}
        {viewMode === 'month' && (
          <div>
            <div className="grid grid-cols-7 text-center mb-1">
              {t.calendar.weekdaysShort.map((day) => (
                <span key={day} className="font-label text-[10px] text-[#9BA3B0]">
                  {day}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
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
                    className={`py-1 flex flex-col items-center justify-center font-label text-[10px] ${
                      isSelected
                        ? 'bg-[#2B4C7E] border-2 border-[#D9531E] pixel-shadow-sm text-[#EEF4FF]'
                        : isToday
                          ? 'bg-[#822700] border-2 border-black text-[#FFDBCF]'
                          : isCurrentMonth
                            ? 'text-[#E2E6EC] hover:bg-[#2F3642] border-2 border-transparent'
                            : 'text-[#9BA3B0]/45 border-2 border-transparent'
                    }`}
                  >
                    <span>{format(dayDate, 'd')}</span>
                    {dayEvents.length > 0 && (
                      <span className="flex gap-1 mt-0.5">
                        {dayEvents.slice(0, 3).map((evt) => (
                          <span
                            key={evt.id}
                            className="w-1.5 h-1.5 block"
                            style={{ backgroundColor: noteColors[evt.color].dot }}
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
                  className={`py-2 px-1 border-2 flex flex-col items-center gap-1 ${
                    isSelected
                      ? 'bg-[#2B4C7E] border-[#D9531E] text-[#EEF4FF]'
                      : isToday
                        ? 'bg-[#822700] border-black text-[#FFDBCF]'
                        : 'bg-[#1E2229] border-black text-[#E2E6EC] hover:bg-[#2F3642]'
                  }`}
                >
                  <span className="font-label text-[9px] text-[#9BA3B0] uppercase">
                    {format(dayDate, 'EEE', { locale: getDateLocale(language) })}
                  </span>
                  <span className="font-title text-[12px]">{format(dayDate, 'd')}</span>
                  <span className="font-label text-[9px] px-1 bg-[#121417] border border-black">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Day Timeline OR Selected Agenda */}
        {viewMode === 'day' ? (
          <div
            data-testid="calendar-day-timeline"
            className="flex-1 min-h-0 flex flex-col border-t-2 border-[#323844] pt-2"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-label text-[10px] text-[#E2E6EC] capitalize">
                {t.calendar.dayTimeline} —{' '}
                {format(safeParseISODate(selectedDate), 'EEE, d MMM', {
                  locale: getDateLocale(language),
                })}
              </span>
              <span className="font-label text-[10px] bg-[#D9531E] text-[#121417] border-2 border-black px-1.5 py-0.5">
                {selectedDayEvents.length}
              </span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto pixel-scroll pr-1 space-y-1">
              {selectedDayEvents
                .filter((e) => !e.startTime)
                .map((evt) => (
                  <div key={evt.id} className="mb-1.5">
                    <span className="font-label text-[9px] text-[#9BA3B0] block mb-0.5">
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
                    className="flex items-start gap-2 min-h-[32px] py-1 border-b border-[#323844] group/slot"
                  >
                    <button
                      type="button"
                      onClick={() => openCreateForm(hour)}
                      className="w-11 shrink-0 font-label text-[10px] text-[#9BA3B0] hover:text-[#E09F3E] text-left pt-0.5"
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
                          className="w-full h-5 opacity-0 group-hover/slot:opacity-100 bg-[#1E2229] border border-[#4E5766] font-label text-[9px] text-[#9BA3B0] text-left px-2"
                        >
                          {t.calendar.addEvent}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 flex flex-col border-t-2 border-[#323844] pt-2">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-label text-[11px] text-[#E2E6EC] capitalize">
                {t.calendar.upcomingAgenda} —{' '}
                {format(safeParseISODate(selectedDate), 'EEE, d MMM', {
                  locale: getDateLocale(language),
                })}
              </h3>
              <span className="font-label text-[10px] bg-[#D9531E] text-[#121417] border-2 border-black px-1.5 py-0.5">
                {selectedDayEvents.length}
              </span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto pixel-scroll space-y-2 pr-1">
              {selectedDayEvents.length === 0 ? (
                <div className="min-h-[64px] flex items-center justify-center text-center px-3 py-2 bg-[#1E2229] border-2 border-dashed border-[#4E5766]">
                  <p className="font-body text-[13px] text-[#9BA3B0]">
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
