import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { fetchWeatherForCity, readCachedWeather } from '@/services/weather/weatherService';
import { getDateLocale, getTodayISO } from '@/utils/date';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelCalendarIcon,
  PixelClockIcon,
  PixelCloudIcon,
  PixelMoonIcon,
  PixelNoteIcon,
  PixelPencilIcon,
  PixelRainIcon,
  PixelSunIcon,
  PixelTargetIcon,
  PixelTaskListIcon,
  PixelWifiOffIcon,
} from '@/components/ui/PixelIcons';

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
  const weather = useBoardStore((s) => s.weather);
  const setWeather = useBoardStore((s) => s.setWeather);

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

  useEffect(() => {
    if (!settings.weatherEnabled) return;
    const cached = readCachedWeather();
    if (cached) setWeather(cached);

    if (typeof navigator !== 'undefined' && !navigator.onLine) return;

    const controller = new AbortController();
    void fetchWeatherForCity(settings.weatherCity, controller.signal).then((snap) => {
      if (snap) setWeather(snap);
    });

    const interval = window.setInterval(() => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) return;
      void fetchWeatherForCity(settings.weatherCity).then((snap) => {
        if (snap) setWeather(snap);
      });
    }, 30 * 60 * 1000);

    return () => {
      controller.abort();
      window.clearInterval(interval);
    };
  }, [settings.weatherCity, settings.weatherEnabled, setWeather]);

  const hour = now.getHours();
  let greeting = t.greetings.morning;
  let isNight = false;
  if (hour >= 11 && hour < 15) greeting = t.greetings.afternoon;
  else if (hour >= 15 && hour < 19) greeting = t.greetings.evening;
  else if (hour >= 19 || hour < 5) {
    greeting = t.greetings.night;
    isNight = true;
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
  const isCockpit = (settings.uiStyle ?? 'sci-fi-cockpit') === 'sci-fi-cockpit';

  const commitName = () => {
    const trimmed = nameDraft.trim();
    if (trimmed) updateSettings({ userName: trimmed });
    else setNameDraft(settings.userName);
    setEditingName(false);
  };

  const renderWeatherBadge = () => {
    if (!settings.weatherEnabled) return null;
    if (!weather) {
      return (
        <div
          data-testid="weather-chip"
          className="pixel-shadow-sm bg-[#1E2229] border-2 border-black px-2 py-1 inline-flex items-center gap-1.5"
        >
          <PixelWifiOffIcon className="w-3.5 h-3.5 text-[#9BA3B0]" />
          <span className="font-label text-[10px] text-[#9BA3B0]">
            {settings.weatherCity}
          </span>
        </div>
      );
    }

    const code = weather.conditionCode;
    let WeatherIcon = PixelSunIcon;
    if (code >= 51) WeatherIcon = PixelRainIcon;
    else if (code >= 1) WeatherIcon = PixelCloudIcon;

    return (
      <div
        data-testid="weather-chip"
        className="pixel-shadow-sm bg-[#1E2229] border-2 border-black px-2 py-1 inline-flex items-center gap-1.5"
      >
        <WeatherIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
        <span className="font-label text-[10px] text-[#E2E6EC]">
          {weather.city} {weather.temperatureC}°C
        </span>
      </div>
    );
  };

  return (
    <WidgetContainer
      widget={widget}
      title={t.widgets.clock}
      headerBgClass="bg-[#2F3642]"
      headerTextClass="text-[#E2E6EC]"
      ditherTone="orange"
      icon={<PixelClockIcon className="w-4 h-4 text-[#D9531E]" />}
    >
      <div className="flex-1 px-4 py-2 flex items-center justify-between gap-3 flex-wrap lg:flex-nowrap overflow-hidden">
        {/* Left: Greeting + Date */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <div
            className={`w-10 h-10 border-2 border-black pixel-shadow-sm flex items-center justify-center shrink-0 ${
              isCockpit ? 'bg-[#1E2229]' : 'bg-[#2B4C7E]'
            }`}
          >
            {isNight ? (
              <PixelMoonIcon
                className={`w-6 h-6 ${isCockpit ? 'text-[#22D3EE]' : 'text-[#E09F3E]'}`}
              />
            ) : (
              <PixelSunIcon className="w-6 h-6 text-[#E09F3E]" />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-headline text-[14px] text-[#E2E6EC] leading-none">
                {greeting},
              </span>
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
                  className="pixel-inset px-2 py-0.5 border-2 border-[#D9531E] bg-[#121417] font-title text-[12px] text-[#E09F3E] outline-none w-28"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingName(true)}
                  className="pixel-inset bg-[#121417] border-2 border-[#4E5766] px-2 py-0.5 inline-flex items-center gap-1.5 hover:border-[#D9531E]"
                  title={t.settings.userName}
                >
                  <span className="font-title text-[12px] text-[#E09F3E]">
                    {settings.userName}!
                  </span>
                  <PixelPencilIcon className="w-3 h-3 text-[#9BA3B0]" />
                </button>
              )}
            </div>
            <p className="font-body text-[12.5px] text-[#9BA3B0] capitalize leading-tight mt-1 whitespace-nowrap">
              {formattedDate}
            </p>
          </div>
        </div>

        {/* Center: Telemetry Status Chips */}
        <div className="flex items-center gap-1.5 flex-wrap xl:flex-nowrap justify-center">
          {renderWeatherBadge()}
          <div
            className={`pixel-shadow-sm border-2 border-black px-2 py-1 inline-flex items-center gap-1.5 whitespace-nowrap ${
              isCockpit ? 'bg-[#1E2229]' : 'bg-[#2D3A14]'
            }`}
          >
            <PixelTaskListIcon
              className={`w-3.5 h-3.5 ${isCockpit ? 'text-[#6E9B3B]' : 'text-[#D4ECA2]'}`}
            />
            <span
              className={`font-label text-[10px] ${
                isCockpit ? 'text-[#E2E6EC]' : 'text-[#D4ECA2]'
              }`}
            >
              {activeTasksCount} {t.clock.tasksRemaining}
            </span>
          </div>
          <div
            className={`pixel-shadow-sm border-2 border-black px-2 py-1 inline-flex items-center gap-1.5 whitespace-nowrap ${
              isCockpit ? 'bg-[#1E2229]' : 'bg-[#1B3154]'
            }`}
          >
            <PixelCalendarIcon
              className={`w-3.5 h-3.5 ${isCockpit ? 'text-[#22D3EE]' : 'text-[#D6E3FF]'}`}
            />
            <span
              className={`font-label text-[10px] ${
                isCockpit ? 'text-[#E2E6EC]' : 'text-[#D6E3FF]'
              }`}
            >
              {todayEventsCount} {t.clock.eventsToday}
            </span>
          </div>
          <div
            className={`hidden xl:inline-flex pixel-shadow-sm border-2 border-black px-2 py-1 items-center gap-1.5 whitespace-nowrap ${
              isCockpit ? 'bg-[#1E2229]' : 'bg-[#822700]'
            }`}
          >
            <PixelNoteIcon
              className={`w-3.5 h-3.5 ${isCockpit ? 'text-[#E09F3E]' : 'text-[#FFDBCF]'}`}
            />
            <span
              className={`font-label text-[10px] ${
                isCockpit ? 'text-[#E2E6EC]' : 'text-[#FFDBCF]'
              }`}
            >
              {notesCount} {t.clock.notesCount}
            </span>
          </div>
        </div>

        {/* Far Right: Live Digital Pixel Clock / Cockpit Chrono */}
        <div className="cockpit-chrono-glow flex items-center gap-2 bg-[#121417] border-2 border-black pixel-inset px-3 py-1.5 shrink-0">
          <PixelTargetIcon className="w-4 h-4 text-[#D9531E] shrink-0 hidden sm:block" />
          <time
            data-testid="digital-clock-time"
            className="font-display text-[22px] lg:text-[26px] text-[#E2E6EC] tabular-nums tracking-[0.04em] leading-none whitespace-nowrap"
          >
            {formattedTime}
          </time>
        </div>
      </div>
    </WidgetContainer>
  );
};
