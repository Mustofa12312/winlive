import { beforeEach, describe, expect, it } from 'vitest';
import { db, readCachedThemeFromLocalStorage } from '@/services/storage/db';
import { useBoardStore } from '@/stores/useBoardStore';
import { applyLivelyProperty, registerLivelyBridge } from '@/services/lively/livelyBridge';
import { computeDefaultWidgets } from '@/utils/layout';
import { createSampleNotes, createSampleStickers } from '@/services/storage/seed';
import { parseIcsCalendar } from '@/services/sync/integrationService';
import { ambientAudioEngine } from '@/services/audio/ambientAudioService';
import { safeParseISODate } from '@/utils/date';

async function resetDbAndStore() {
  await db.transaction(
    'rw',
    [
      db.notes,
      db.todos,
      db.events,
      db.widgets,
      db.settings,
      db.stickers,
      db.kanbanCards,
      db.whiteboard,
    ],
    async () => {
      await db.notes.clear();
      await db.todos.clear();
      await db.events.clear();
      await db.widgets.clear();
      await db.settings.clear();
      await db.stickers.clear();
      await db.kanbanCards.clear();
      await db.whiteboard.clear();
    }
  );
  localStorage.clear();
  useBoardStore.setState({
    hydrated: false,
    widgets: [],
    notes: [],
    todos: [],
    events: [],
    stickers: [],
    kanbanCards: [],
    activeReminderAlerts: [],
    dismissedAlertIds: [],
    isSettingsOpen: false,
  });
}

describe('Board Store & IndexedDB Persistence', () => {
  beforeEach(async () => {
    await resetDbAndStore();
  });

  it('hydrates Tactical Pixel HUD sample data and persists across re-hydration', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);

    const initialState = useBoardStore.getState();
    expect(initialState.hydrated).toBe(true);
    expect(initialState.settings.uiStyle).toBe('sci-fi-cockpit');
    expect(initialState.settings.lowPowerMode).toBe(false);
    expect(initialState.settings.boardTheme).toBe('tactical-charcoal');
    expect(initialState.notes.length).toBeGreaterThanOrEqual(3);
    expect(initialState.todos.length).toBeGreaterThanOrEqual(3);
    expect(initialState.events.length).toBeGreaterThanOrEqual(3);
    expect(initialState.stickers.length).toBeGreaterThanOrEqual(3);
    expect(initialState.kanbanCards.length).toBeGreaterThanOrEqual(5);

    const createdNote = initialState.addNote({
      title: 'Persistent Note',
      content: 'Saved in IndexedDB',
      color: 'blue',
    });
    initialState.moveNote(createdNote.id, 540, 320);
    initialState.resizeNote(createdNote.id, 300, 250);
    initialState.togglePinNote(createdNote.id);

    initialState.resizeWidget('widget-calendar', 380, 500);
    initialState.moveWidget('widget-calendar', 64, 240);

    await new Promise((r) => setTimeout(r, 35));

    useBoardStore.setState({
      hydrated: false,
      widgets: [],
      notes: [],
      todos: [],
      events: [],
      stickers: [],
      kanbanCards: [],
    });

    await useBoardStore.getState().hydrate(1920, 1080);
    const reloaded = useBoardStore.getState();

    const persistedNote = reloaded.notes.find((n) => n.id === createdNote.id);
    expect(persistedNote?.title).toBe('Persistent Note');
    expect(persistedNote?.x).toBe(540);
    expect(persistedNote?.y).toBe(320);
    expect(persistedNote?.width).toBe(300);
    expect(persistedNote?.height).toBe(250);
    expect(persistedNote?.pinned).toBe(true);

    const persistedCal = reloaded.widgets.find((w) => w.id === 'widget-calendar');
    expect(persistedCal?.x).toBe(64);
    expect(persistedCal?.y).toBe(240);
    expect(persistedCal?.width).toBe(380);
    expect(persistedCal?.height).toBe(500);
  });

  it('prevents moving or resizing widgets/notes when boardLocked is enabled', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);
    const calBefore = useBoardStore
      .getState()
      .widgets.find((w) => w.id === 'widget-calendar')!;

    useBoardStore.getState().updateSettings({ boardLocked: true });
    useBoardStore.getState().moveWidget('widget-calendar', 200, 300);
    useBoardStore.getState().resizeWidget('widget-calendar', 500, 600);

    const calAfter = useBoardStore
      .getState()
      .widgets.find((w) => w.id === 'widget-calendar')!;
    expect(calAfter.x).toBe(calBefore.x);
    expect(calAfter.y).toBe(calBefore.y);
    expect(calAfter.width).toBe(calBefore.width);
  });

  it('supports Todo CRUD, reorder, Kanban cards, Whiteboard nodes, and Pixel Stickers', async () => {
    await useBoardStore.getState().hydrate(1366, 768);
    const store = useBoardStore.getState();

    const firstId = store.todos[0].id;
    const secondId = store.todos[1].id;
    store.reorderTodos(firstId, secondId);
    const reordered = [...useBoardStore.getState().todos].sort(
      (a, b) => (a.order ?? 0) - (b.order ?? 0)
    );
    expect(reordered[0].id).toBe(secondId);

    const card = store.addKanbanCard({
      title: 'Test Kanban',
      priority: 'high',
      category: 'Proyek',
      column: 'backlog',
    });
    useBoardStore.getState().moveKanbanCard(card.id, 'done');
    expect(
      useBoardStore.getState().kanbanCards.find((c) => c.id === card.id)?.column
    ).toBe('done');

    const prevNodes = useBoardStore.getState().whiteboard.nodes.length;
    useBoardStore.getState().addWhiteboardNode('mind', 'New Idea');
    useBoardStore.getState().setWhiteboardZoom(1.2);
    expect(useBoardStore.getState().whiteboard.nodes.length).toBe(prevNodes + 1);
    expect(useBoardStore.getState().whiteboard.zoom).toBe(1.2);

    const stk = useBoardStore.getState().addSticker('shield');
    useBoardStore.getState().moveSticker(stk.id, 300, 260);
    expect(
      useBoardStore.getState().stickers.find((s) => s.id === stk.id)?.x
    ).toBe(300);
    useBoardStore.getState().deleteSticker(stk.id);
    expect(
      useBoardStore.getState().stickers.find((s) => s.id === stk.id)
    ).toBeUndefined();
  });

  it('exports and imports JSON backup cleanly', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);
    useBoardStore.getState().addNote({ title: 'Backup Check', content: 'Keep me' });
    const backup = useBoardStore.getState().exportBackup();

    await resetDbAndStore();
    await useBoardStore.getState().hydrate(1920, 1080);
    await useBoardStore.getState().importBackup(backup);

    expect(
      useBoardStore.getState().notes.some((n) => n.title === 'Backup Check')
    ).toBe(true);
  });

  it('computes non-overlapping responsive layouts across desktop and narrow viewports', () => {
    for (const [vw, vh] of [
      [1366, 768],
      [1920, 1080],
      [2560, 1440],
    ]) {
      const widgets = computeDefaultWidgets(vw, vh);
      const clock = widgets.find((w) => w.type === 'clock')!;
      const cal = widgets.find((w) => w.type === 'calendar')!;
      const todo = widgets.find((w) => w.type === 'todo')!;
      const reminders = widgets.find((w) => w.type === 'reminders')!;

      expect(clock.y + clock.height).toBeLessThan(cal.y);
      expect(cal.x + cal.width).toBeLessThan(todo.x);
      expect(todo.y + todo.height).toBeLessThan(reminders.y);
      expect(reminders.y + reminders.height).toBeLessThanOrEqual(vh - 70);

      // Center sticky notes sit cleanly between Calendar and To-Do without overlapping
      const notes = createSampleNotes(vw, vh, 'id');
      for (const n of notes) {
        expect(n.x).toBeGreaterThanOrEqual(cal.x + cal.width);
        expect(n.x + n.width).toBeLessThanOrEqual(todo.x);
        expect(n.y).toBeGreaterThanOrEqual(clock.y + clock.height);
      }

      // Stickers do not overlap CalendarWidget
      const stickers = createSampleStickers(vw, vh);
      for (const s of stickers) {
        const overlapsCal =
          s.x < cal.x + cal.width &&
          s.x + 48 > cal.x &&
          s.y < cal.y + cal.height &&
          s.y + 48 > cal.y;
        expect(overlapsCal).toBe(false);
      }
    }

    const mobileWidgets = computeDefaultWidgets(390, 844);
    const mCal = mobileWidgets.find((w) => w.type === 'calendar')!;
    const mTodo = mobileWidgets.find((w) => w.type === 'todo')!;
    expect(mCal.width).toBeLessThanOrEqual(390 - 32);
    expect(mTodo.y).toBeGreaterThanOrEqual(mCal.y + mCal.height);
  });

  it('applies Lively Wallpaper property updates for Tactical HUD themes and lock mode', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);
    const cleanup = registerLivelyBridge();

    applyLivelyProperty('uiStyle', 1);
    applyLivelyProperty('boardTheme', 2);
    applyLivelyProperty('fontPreset', 1);
    applyLivelyProperty('petType', 1);
    applyLivelyProperty('showPet', true);
    applyLivelyProperty('userName', 'Mustofa');
    applyLivelyProperty('weatherCity', 'Bandung');
    applyLivelyProperty('boardLocked', true);
    applyLivelyProperty('lowPowerMode', true);
    applyLivelyProperty('language', 1);

    const settings = useBoardStore.getState().settings;
    expect(settings.uiStyle).toBe('tactical-pixel');
    expect(settings.boardTheme).toBe('steel-command');
    expect(settings.fontPreset).toBe('modern-pixel');
    expect(settings.pet.type).toBe('drone');
    expect(settings.pet.enabled).toBe(true);
    expect(settings.userName).toBe('Mustofa');
    expect(settings.weatherCity).toBe('Bandung');
    expect(settings.boardLocked).toBe(true);
    expect(settings.lowPowerMode).toBe(true);
    expect(settings.language).toBe('en');

    // Verify pet XP & level up progression
    useBoardStore.getState().grantPetXp(90);
    expect(useBoardStore.getState().settings.pet.level).toBe(2);
    expect(useBoardStore.getState().settings.pet.xp).toBe(15);

    cleanup();
    expect(window.livelyPropertyListener).toBeUndefined();
  });

  it('parses ICS calendar data and deduplicates imported events', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);
    const ics = [
      'BEGIN:VCALENDAR',
      'BEGIN:VEVENT',
      'SUMMARY:Cockpit Deploy Review',
      'DTSTART:20261215T093000',
      'DTEND:20261215T103000',
      'DESCRIPTION:Review Lively HUD build',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\n');

    const parsed = parseIcsCalendar(ics);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].date).toBe('2026-12-15');
    expect(parsed[0].startTime).toBe('09:30');

    const firstCount = useBoardStore.getState().importCalendarEvents(parsed);
    const duplicateCount = useBoardStore.getState().importCalendarEvents(parsed);
    expect(firstCount).toBe(1);
    expect(duplicateCount).toBe(0);
  });

  it('handles ambient audio engine state and Google Workspace disconnect safely', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);

    ambientAudioEngine.setVolume(0.4);
    ambientAudioEngine.setTrack('rain');
    expect(ambientAudioEngine.getState().track).toBe('rain');
    expect(ambientAudioEngine.getState().volume).toBe(0.4);
    ambientAudioEngine.setTrack('off');

    useBoardStore.getState().updateSettings({
      integrations: {
        ...useBoardStore.getState().settings.integrations,
        googleConnected: true,
        googleAccountEmail: 'pilot@example.com',
      },
    });
    expect(useBoardStore.getState().settings.integrations.googleConnected).toBe(true);
    useBoardStore.getState().disconnectGoogle();
    expect(useBoardStore.getState().settings.integrations.googleConnected).toBe(false);
    expect(useBoardStore.getState().settings.integrations.googleAccountEmail).toBeUndefined();

    // Verify safe date parsing and lightweight localStorage cache (omits heavy wallpaper DataURL)
    expect(Number.isNaN(safeParseISODate('not-a-date').getTime())).toBe(false);
    useBoardStore.getState().updateSettings({
      customWallpaperDataUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUg==',
    });
    const cachedTheme = readCachedThemeFromLocalStorage();
    expect(cachedTheme?.customWallpaperDataUrl).toBeUndefined();

    // Verify Focus chime runs safely in headless/JSDOM environment and resetAllLayouts resets Pet coordinates
    expect(() => ambientAudioEngine.playChime()).not.toThrow();
    useBoardStore.getState().updateSettings({
      pet: {
        ...useBoardStore.getState().settings.pet,
        x: 920,
        y: 140,
      },
    });
    expect(useBoardStore.getState().settings.pet.x).toBe(920);
    await useBoardStore.getState().resetAllLayouts();
    expect(useBoardStore.getState().settings.pet.x).toBe(640);
    expect(useBoardStore.getState().settings.pet.y).toBe(0);
  });
});
