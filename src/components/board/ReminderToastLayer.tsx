import React, { useEffect, useRef } from 'react';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { PixelBellIcon, PixelCloseIcon } from '@/components/ui/PixelIcons';

export const ReminderToastLayer: React.FC = () => {
  const { t } = useTranslation();
  const events = useBoardStore((s) => s.events);
  const alerts = useBoardStore((s) => s.activeReminderAlerts);
  const pushReminderAlert = useBoardStore((s) => s.pushReminderAlert);
  const dismissReminderAlert = useBoardStore((s) => s.dismissReminderAlert);
  const notifiedDesktopRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
        now.getDate()
      ).padStart(2, '0')}`;
      const nowMinutes = now.getHours() * 60 + now.getMinutes();

      for (const evt of events) {
        if (evt.date !== todayISO || !evt.startTime || evt.reminderMinutes === undefined) {
          continue;
        }
        const [hh, mm] = evt.startTime.split(':').map(Number);
        if (Number.isNaN(hh) || Number.isNaN(mm)) continue;

        const eventMinutes = hh * 60 + mm;
        const diff = eventMinutes - nowMinutes;

        if (diff >= 0 && diff <= evt.reminderMinutes) {
          pushReminderAlert({
            eventId: evt.id,
            title: evt.title,
            startTime: evt.startTime,
            minutesLeft: diff,
          });
          if (
            !notifiedDesktopRef.current.has(evt.id) &&
            typeof Notification !== 'undefined' &&
            Notification.permission === 'granted'
          ) {
            notifiedDesktopRef.current.add(evt.id);
            try {
              new Notification(evt.title, {
                body: `${evt.startTime} (${diff}m)`,
              });
            } catch {
              // Ignore Notification constructor errors in restricted WebViews
            }
          }
        }
      }
    };

    checkReminders();
    const timer = window.setInterval(checkReminders, 30000);
    return () => window.clearInterval(timer);
  }, [events, pushReminderAlert]);

  if (alerts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-4 right-4 z-[220] flex flex-col gap-2 max-w-xs w-full pointer-events-none"
    >
      {alerts.map((alert) => (
        <div
          key={alert.eventId}
          className="pointer-events-auto pixel-window border-2 border-black bg-[#822700] text-[#FFDBCF] px-3 py-2.5 flex items-start gap-2.5"
        >
          <PixelBellIcon className="w-4 h-4 shrink-0 mt-0.5 text-[#E09F3E]" />
          <div className="min-w-0 flex-1">
            <p className="font-label text-[10px] text-[#E09F3E]">{t.calendar.reminderAlertTitle}</p>
            <p className="font-title text-[12px] truncate">{alert.title}</p>
            <p className="font-body text-[13px] leading-snug">
              {alert.startTime} ({alert.minutesLeft}m)
            </p>
          </div>
          <button
            type="button"
            onClick={() => dismissReminderAlert(alert.eventId)}
            aria-label={t.calendar.dismiss}
            className="p-1 hover:text-[#E09F3E]"
          >
            <PixelCloseIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
