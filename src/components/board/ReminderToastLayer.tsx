import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BellRing, X } from 'lucide-react';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { getTodayISO } from '@/utils/date';

export const ReminderToastLayer: React.FC = () => {
  const { t } = useTranslation();
  const events = useBoardStore((s) => s.events);
  const alerts = useBoardStore((s) => s.activeReminderAlerts);
  const pushReminderAlert = useBoardStore((s) => s.pushReminderAlert);
  const dismissReminderAlert = useBoardStore((s) => s.dismissReminderAlert);

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const todayISO = getTodayISO();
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
        }
      }
    };

    checkReminders();
    const timer = window.setInterval(checkReminders, 30000);
    return () => window.clearInterval(timer);
  }, [events, pushReminderAlert]);

  return (
    <div
      aria-live="polite"
      className="fixed top-4 right-4 z-[220] flex flex-col gap-2 max-w-xs w-full pointer-events-none"
    >
      <AnimatePresence>
        {alerts.map((alert) => (
          <motion.div
            key={alert.eventId}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto rounded-2xl border border-[var(--cdb-border)] bg-[var(--cdb-yellow)] text-[var(--cdb-brown-dark)] shadow-xl px-3.5 py-2.5 flex items-start gap-2.5"
          >
            <BellRing className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-300" />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-extrabold uppercase tracking-wide opacity-75">
                {t.calendar.reminderAlertTitle}
              </p>
              <p className="text-xs font-extrabold truncate">{alert.title}</p>
              <p className="text-[11px] font-semibold opacity-80">
                {alert.startTime} ({alert.minutesLeft}m)
              </p>
            </div>
            <button
              type="button"
              onClick={() => dismissReminderAlert(alert.eventId)}
              aria-label={t.calendar.dismiss}
              className="p-1 rounded-full hover:bg-black/10"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
