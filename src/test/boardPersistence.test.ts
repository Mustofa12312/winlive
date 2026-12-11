import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '@/services/storage/db';
import { useBoardStore } from '@/stores/useBoardStore';
import { applyLivelyProperty, registerLivelyBridge } from '@/services/lively/livelyBridge';
import { computeDefaultWidgets } from '@/utils/layout';

async function resetDbAndStore() {
  await db.transaction(
    'rw',
    [db.notes, db.todos, db.events, db.widgets, db.settings],
    async () => {
      await db.notes.clear();
      await db.todos.clear();
      await db.events.clear();
      await db.widgets.clear();
      await db.settings.clear();
    }
  );
  localStorage.clear();
  useBoardStore.setState({
    hydrated: false,
    widgets: [],
    notes: [],
    todos: [],
    events: [],
    isSettingsOpen: false,
  });
}

describe('Board Store & IndexedDB Persistence', () => {
  beforeEach(async () => {
    await resetDbAndStore();
  });

  it('hydrates sample data on first run and persists across re-hydration', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);

    const initialState = useBoardStore.getState();
    expect(initialState.hydrated).toBe(true);
    expect(initialState.notes.length).toBeGreaterThanOrEqual(3);
    expect(initialState.todos.length).toBeGreaterThanOrEqual(3);
    expect(initialState.events.length).toBeGreaterThanOrEqual(3);
    expect(initialState.widgets.length).toBeGreaterThanOrEqual(4);

    // Mutate note, todo, widget layout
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

    // Allow async IndexedDB puts to flush
    await new Promise((r) => setTimeout(r, 30));

    // Simulate reload by clearing in-memory Zustand state and re-hydrating from IndexedDB
    useBoardStore.setState({
      hydrated: false,
      widgets: [],
      notes: [],
      todos: [],
      events: [],
    });

    await useBoardStore.getState().hydrate(1920, 1080);
    const reloaded = useBoardStore.getState();

    const persistedNote = reloaded.notes.find((n) => n.id === createdNote.id);
    expect(persistedNote).toBeDefined();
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

  it('supports Todo CRUD and daily progress updates', async () => {
    await useBoardStore.getState().hydrate(1366, 768);
    const store = useBoardStore.getState();
    const beforeCount = store.todos.length;

    const item = store.addTodo({
      title: 'Finish Lively packaging',
      category: 'Proyek',
      priority: 'high',
      status: 'pending',
      deadline: '2026-12-15',
    });

    expect(useBoardStore.getState().todos.length).toBe(beforeCount + 1);

    useBoardStore.getState().toggleTodoStatus(item.id);
    expect(
      useBoardStore.getState().todos.find((t) => t.id === item.id)?.status
    ).toBe('completed');

    useBoardStore.getState().deleteTodo(item.id);
    expect(useBoardStore.getState().todos.find((t) => t.id === item.id)).toBeUndefined();
  });

  it('supports Calendar Event CRUD', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);
    const evt = useBoardStore.getState().addEvent({
      title: 'Design Review',
      date: '2026-12-20',
      startTime: '14:00',
      endTime: '15:00',
      color: 'lavender',
      reminderMinutes: 15,
    });

    useBoardStore.getState().updateEvent(evt.id, { title: 'Updated Review' });
    expect(
      useBoardStore.getState().events.find((e) => e.id === evt.id)?.title
    ).toBe('Updated Review');

    useBoardStore.getState().deleteEvent(evt.id);
    expect(
      useBoardStore.getState().events.find((e) => e.id === evt.id)
    ).toBeUndefined();
  });

  it('computes non-overlapping responsive layouts across 1366x768, 1920x1080, and 2560x1440', () => {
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
      expect(clock.y + clock.height).toBeLessThan(todo.y);
      expect(cal.x + cal.width).toBeLessThan(todo.x);
      expect(todo.y + todo.height).toBeLessThan(reminders.y);
      expect(reminders.y + reminders.height).toBeLessThanOrEqual(vh - 70);
    }
  });

  it('applies Lively Wallpaper property updates via livelyPropertyListener', async () => {
    await useBoardStore.getState().hydrate(1920, 1080);
    const cleanup = registerLivelyBridge();

    expect(typeof window.livelyPropertyListener).toBe('function');
    applyLivelyProperty('boardTheme', 3);
    applyLivelyProperty('userName', 'Mustofa');
    applyLivelyProperty('language', 1);
    applyLivelyProperty('widgetOpacity', 85);

    const settings = useBoardStore.getState().settings;
    expect(settings.boardTheme).toBe('matcha-desk');
    expect(settings.userName).toBe('Mustofa');
    expect(settings.language).toBe('en');
    expect(settings.widgetOpacity).toBe(85);

    cleanup();
    expect(window.livelyPropertyListener).toBeUndefined();
  });
});
