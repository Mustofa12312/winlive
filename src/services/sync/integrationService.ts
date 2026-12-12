import type {
  CalendarEvent,
  CompanionMetricsSnapshot,
  GitHubRepoItem,
  GitHubTelemetrySnapshot,
} from '@/types';

const GH_CACHE_KEY = 'hud_github_telemetry_v2';

interface CachedGitHubEntry {
  username: string;
  ts: number;
  data: GitHubTelemetrySnapshot;
}

export async function fetchGitHubSnapshot(
  username: string,
  forceRefresh = false,
  signal?: AbortSignal
): Promise<GitHubTelemetrySnapshot | null> {
  const cleanUser = username.trim();
  if (!cleanUser) return null;

  if (!forceRefresh) {
    try {
      const raw = localStorage.getItem(GH_CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw) as CachedGitHubEntry;
        if (
          cached.username?.toLowerCase() === cleanUser.toLowerCase() &&
          Date.now() - cached.ts < 15 * 60 * 1000 &&
          Array.isArray(cached.data?.repos) &&
          typeof cached.data?.profileUrl === 'string'
        ) {
          return cached.data;
        }
      }
    } catch {
      // Ignore cache read error
    }
  }

  try {
    const userRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(cleanUser)}`,
      { signal }
    );
    if (!userRes.ok) return null;
    const userJson = (await userRes.json()) as {
      login?: string;
      html_url?: string;
      public_repos?: number;
      followers?: number;
    };

    let latestEventSummary = `${userJson.public_repos ?? 0} repos`;
    let repos: GitHubRepoItem[] = [];

    const [evtRes, repoRes] = await Promise.allSettled([
      fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUser)}/events/public?per_page=3`,
        { signal }
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=4`,
        { signal }
      ),
    ]);

    if (evtRes.status === 'fulfilled' && evtRes.value.ok) {
      try {
        const evts = (await evtRes.value.json()) as Array<{
          type?: string;
          repo?: { name?: string };
        }>;
        if (Array.isArray(evts) && evts.length > 0 && evts[0].repo?.name) {
          const shortType = (evts[0].type ?? 'Event').replace(/Event$/, '');
          latestEventSummary = `${shortType}: ${evts[0].repo.name}`;
        }
      } catch {
        // Optional event summary
      }
    }

    if (repoRes.status === 'fulfilled' && repoRes.value.ok) {
      try {
        const repoList = (await repoRes.value.json()) as Array<{
          name?: string;
          html_url?: string;
          language?: string | null;
          stargazers_count?: number;
        }>;
        if (Array.isArray(repoList)) {
          repos = repoList
            .filter((r) => Boolean(r.name && r.html_url))
            .slice(0, 4)
            .map((r) => ({
              name: String(r.name),
              url: String(r.html_url),
              language: r.language ?? undefined,
              stars: Number(r.stargazers_count ?? 0),
            }));
        }
      } catch {
        // Optional repo list
      }
    }

    const snap: GitHubTelemetrySnapshot = {
      username: userJson.login ?? cleanUser,
      profileUrl:
        userJson.html_url ?? `https://github.com/${encodeURIComponent(cleanUser)}`,
      publicRepos: Number(userJson.public_repos ?? 0),
      followers: Number(userJson.followers ?? 0),
      latestEventSummary,
      repos,
      fetchedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        GH_CACHE_KEY,
        JSON.stringify({ username: cleanUser, ts: Date.now(), data: snap })
      );
    } catch {
      // Ignore storage quota
    }

    return snap;
  } catch {
    return null;
  }
}

export async function pingCompanionBridge(companionUrl: string): Promise<boolean> {
  const base = companionUrl.trim().replace(/\/$/, '');
  if (!base) return false;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 2000);
  try {
    const res = await fetch(`${base}/health`, { signal: controller.signal });
    return res.ok;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function fetchCompanionMetrics(
  companionUrl: string
): Promise<CompanionMetricsSnapshot | null> {
  const base = companionUrl.trim().replace(/\/$/, '');
  if (!base) return null;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 2000);
  try {
    const res = await fetch(`${base}/metrics`, { signal: controller.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as CompanionMetricsSnapshot;
    return data;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export type CompanionAppId = 'explorer' | 'terminal' | 'vscode' | 'notepad' | 'calc';

export async function launchCompanionApp(
  companionUrl: string,
  app: CompanionAppId
): Promise<boolean> {
  const base = companionUrl.trim().replace(/\/$/, '');
  if (!base) return false;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 2000);
  try {
    const res = await fetch(`${base}/launch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ app }),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
}

function parseIcsDateTime(rawValue: string): { date: string; time?: string } | null {
  const clean = rawValue.trim().replace(/Z$/i, '');
  const match = clean.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/);
  if (!match) return null;
  const [, yyyy, mm, dd, hh, min] = match;
  return {
    date: `${yyyy}-${mm}-${dd}`,
    time: hh && min ? `${hh}:${min}` : undefined,
  };
}

export function parseIcsCalendar(
  icsText: string
): Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>[] {
  const unfolded = icsText.replace(/\r?\n[ \t]/g, '');
  const lines = unfolded.split(/\r?\n/);

  const events: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>[] = [];
  let inEvent = false;
  let summary = '';
  let dtStart = '';
  let dtEnd = '';
  let description = '';

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === 'BEGIN:VEVENT') {
      inEvent = true;
      summary = '';
      dtStart = '';
      dtEnd = '';
      description = '';
      continue;
    }
    if (trimmed === 'END:VEVENT') {
      if (inEvent && summary && dtStart) {
        const startParsed = parseIcsDateTime(dtStart);
        const endParsed = dtEnd ? parseIcsDateTime(dtEnd) : null;
        if (startParsed) {
          events.push({
            title: summary.replace(/\\,/g, ',').replace(/\\n/g, ' '),
            date: startParsed.date,
            startTime: startParsed.time,
            endTime: endParsed?.time,
            description: description
              ? description.replace(/\\,/g, ',').replace(/\\n/g, ' ').slice(0, 180)
              : undefined,
            color: 'blue',
            reminderMinutes: startParsed.time ? 15 : undefined,
          });
        }
      }
      inEvent = false;
      continue;
    }

    if (!inEvent) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;
    const keyPart = trimmed.slice(0, colonIdx).split(';')[0].toUpperCase();
    const valPart = trimmed.slice(colonIdx + 1);

    if (keyPart === 'SUMMARY') summary = valPart;
    else if (keyPart === 'DTSTART') dtStart = valPart;
    else if (keyPart === 'DTEND') dtEnd = valPart;
    else if (keyPart === 'DESCRIPTION') description = valPart;
  }

  return events;
}

export function buildGoogleOAuthPkceUrl(clientId: string): string {
  const origin =
    typeof window !== 'undefined' && /^https?:\/\//i.test(window.location.origin)
      ? window.location.origin
      : 'http://localhost';
  const params = new URLSearchParams({
    client_id: clientId.trim(),
    redirect_uri: origin,
    response_type: 'token',
    scope: [
      'https://www.googleapis.com/auth/calendar.readonly',
      'https://www.googleapis.com/auth/drive.metadata.readonly',
      'https://www.googleapis.com/auth/gmail.readonly',
      'https://www.googleapis.com/auth/userinfo.email',
    ].join(' '),
    include_granted_scopes: 'true',
    prompt: 'consent',
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export function resizeImageToDataUrl(file: File, maxWidth = 1600): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const result = String(reader.result ?? '');
      if (!result) {
        reject(new Error('Empty image'));
        return;
      }

      if (typeof Image === 'undefined') {
        resolve(result);
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const needsDownscale = img.width > maxWidth;
        const needsCompress = result.length > 450_000;
        if (!img.width || !img.height || (!needsDownscale && !needsCompress)) {
          resolve(result);
          return;
        }
        try {
          const targetW = needsDownscale ? maxWidth : img.width;
          const targetH = Math.round(img.height * (targetW / img.width));
          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(result);
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch {
          resolve(result);
        }
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}
