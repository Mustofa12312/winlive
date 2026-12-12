import type { CalendarEvent, GoogleWorkspaceSnapshot } from '@/types';
import { formatISODate } from '@/utils/date';

const SESSION_TOKEN_KEY = 'hud_google_access_token_session';

export function getGoogleSessionToken(): string {
  try {
    return sessionStorage.getItem(SESSION_TOKEN_KEY) ?? '';
  } catch {
    return '';
  }
}

export function setGoogleSessionToken(token: string): void {
  try {
    const clean = token.trim();
    if (clean) sessionStorage.setItem(SESSION_TOKEN_KEY, clean);
    else sessionStorage.removeItem(SESSION_TOKEN_KEY);
  } catch {
    // Ignore storage restrictions
  }
}

export function clearGoogleSessionToken(): void {
  try {
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
  } catch {
    // Ignore
  }
}

export function extractGoogleHashToken(): string | null {
  if (typeof window === 'undefined' || !window.location.hash) return null;
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const token = params.get('access_token');
  if (token) {
    setGoogleSessionToken(token);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  return token;
}

export async function fetchGoogleCalendarEvents(
  accessToken: string
): Promise<Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>[]> {
  const token = accessToken.trim();
  if (!token) return [];

  const timeMin = new Date();
  timeMin.setDate(timeMin.getDate() - 7);
  const url = `https://www.googleapis.com/calendar/v3/calendars/primary/events?singleEvents=true&maxResults=20&orderBy=startTime&timeMin=${encodeURIComponent(
    timeMin.toISOString()
  )}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Google Calendar request failed');

  const json = (await res.json()) as {
    items?: Array<{
      summary?: string;
      description?: string;
      start?: { date?: string; dateTime?: string };
      end?: { date?: string; dateTime?: string };
    }>;
  };

  const results: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>[] = [];
  for (const item of json.items ?? []) {
    if (!item.summary) continue;
    const rawStart = item.start?.dateTime ?? item.start?.date;
    if (!rawStart) continue;

    const dateStr = rawStart.slice(0, 10);
    const startTime =
      item.start?.dateTime && item.start.dateTime.length >= 16
        ? item.start.dateTime.slice(11, 16)
        : undefined;
    const endTime =
      item.end?.dateTime && item.end.dateTime.length >= 16
        ? item.end.dateTime.slice(11, 16)
        : undefined;

    results.push({
      title: item.summary,
      description: item.description?.slice(0, 180),
      date: /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? dateStr : formatISODate(new Date()),
      startTime,
      endTime,
      color: 'blue',
      reminderMinutes: startTime ? 15 : undefined,
    });
  }
  return results;
}

export async function fetchGoogleDriveFiles(
  accessToken: string,
  query = ''
): Promise<{ id: string; name: string; webViewLink: string }[]> {
  const token = accessToken.trim();
  if (!token) return [];

  const q = query.trim()
    ? `trashed=false and name contains '${query.trim().replace(/'/g, "\\'")}'`
    : 'trashed=false';
  const url = `https://www.googleapis.com/drive/v3/files?pageSize=6&orderBy=modifiedTime%20desc&fields=files(id,name,webViewLink)&q=${encodeURIComponent(
    q
  )}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return [];
  const data = (await res.json()) as {
    files?: { id: string; name: string; webViewLink?: string }[];
  };
  return (data.files ?? []).map((f) => ({
    id: f.id,
    name: f.name,
    webViewLink: f.webViewLink ?? `https://drive.google.com/file/d/${f.id}/view`,
  }));
}

export async function fetchGmailUnreadCount(accessToken: string): Promise<number> {
  const token = accessToken.trim();
  if (!token) return 0;

  const res = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/labels/UNREAD',
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (!res.ok) return 0;
  const data = (await res.json()) as { messagesUnread?: number };
  return Number(data.messagesUnread ?? 0);
}

export async function fetchGoogleUserEmail(accessToken: string): Promise<string | undefined> {
  const token = accessToken.trim();
  if (!token) return undefined;
  try {
    const res = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return undefined;
    const data = (await res.json()) as { email?: string };
    return data.email;
  } catch {
    return undefined;
  }
}

export async function syncGoogleWorkspace(accessToken: string): Promise<{
  events: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>[];
  snapshot: GoogleWorkspaceSnapshot;
}> {
  const [events, recentDriveFiles, unreadEmails, email] = await Promise.all([
    fetchGoogleCalendarEvents(accessToken),
    fetchGoogleDriveFiles(accessToken),
    fetchGmailUnreadCount(accessToken),
    fetchGoogleUserEmail(accessToken),
  ]);

  return {
    events,
    snapshot: {
      email,
      unreadEmails,
      recentDriveFiles,
      syncedCalendarCount: events.length,
      syncedAt: new Date().toISOString(),
    },
  };
}
