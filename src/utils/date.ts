import { format, startOfWeek, addDays, startOfMonth, endOfMonth, endOfWeek, isSameDay, parseISO, isBefore, startOfDay } from 'date-fns';
import { id as idLocale, enUS } from 'date-fns/locale';
import type { Language } from '@/types';

export function getDateLocale(language: Language) {
  return language === 'id' ? idLocale : enUS;
}

export function formatISODate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function getTodayISO(): string {
  return formatISODate(new Date());
}

export function getMonthGridDays(referenceDate: Date): Date[] {
  const monthStart = startOfMonth(referenceDate);
  const monthEnd = endOfMonth(monthStart);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days: Date[] = [];
  let cursor = gridStart;
  while (cursor <= gridEnd) {
    days.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return days;
}

export function getWeekDays(referenceDate: Date): Date[] {
  const weekStart = startOfWeek(referenceDate, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
}

export function safeParseISODate(dateStr?: string, fallback: Date = new Date()): Date {
  if (!dateStr) return fallback;
  try {
    const parsed = parseISO(dateStr);
    return Number.isNaN(parsed.getTime()) ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export function isSameDateString(a: string, b: string): boolean {
  return a === b;
}

export function isOverdueDate(dateStr?: string): boolean {
  if (!dateStr) return false;
  try {
    const parsed = startOfDay(parseISO(dateStr));
    const today = startOfDay(new Date());
    return isBefore(parsed, today);
  } catch {
    return false;
  }
}

export function isDueTodayDate(dateStr?: string): boolean {
  if (!dateStr) return false;
  try {
    return isSameDay(parseISO(dateStr), new Date());
  } catch {
    return false;
  }
}
