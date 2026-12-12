import { beforeEach, describe, expect, it } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/app/App';
import { db } from '@/services/storage/db';
import { useBoardStore } from '@/stores/useBoardStore';

describe('Tactical Pixel HUD UI Integration', () => {
  beforeEach(async () => {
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
  });

  it('renders Tactical Pixel HUD modules, supports CRUD, Kanban toggle, Lock Mode, and Theme switching', async () => {
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('digital-clock-time')).toBeInTheDocument();
    });

    expect(screen.getByTestId('digital-board-root').className).toContain(
      'ui-style-cockpit'
    );
    expect(screen.getByTestId('widget-clock')).toBeInTheDocument();
    expect(screen.getByTestId('widget-calendar')).toBeInTheDocument();
    expect(screen.getByTestId('widget-todo')).toBeInTheDocument();
    expect(screen.getByTestId('widget-reminders')).toBeInTheDocument();

    // Add a new sticky note via dock button and edit it inline
    const initialNotes = useBoardStore.getState().notes.length;
    await user.click(screen.getByTestId('dock-add-note'));
    expect(useBoardStore.getState().notes.length).toBe(initialNotes + 1);
    const titleInputs = screen.getAllByPlaceholderText('Judul catatan...');
    await user.type(titleInputs[titleInputs.length - 1], 'Mission Note');
    expect(
      useBoardStore.getState().notes.some((n) => n.title === 'Mission Note')
    ).toBe(true);

    // Add a new todo task and toggle completion
    const taskInput = screen.getByPlaceholderText('Tambah tugas baru...');
    await user.type(taskInput, 'Deploy Tactical HUD');
    await user.click(screen.getByRole('button', { name: '+ Tambah' }));
    expect(screen.getByText('Deploy Tactical HUD')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Deploy Tactical HUD' }));
    expect(
      useBoardStore
        .getState()
        .todos.find((item) => item.title === 'Deploy Tactical HUD')?.status
    ).toBe('completed');

    // Switch Calendar to Day timeline view
    await user.click(screen.getByRole('button', { name: 'Hari' }));
    expect(screen.getByTestId('calendar-day-timeline')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Bulan' }));

    // Toggle Kanban widget from Dock Widget Manager
    await user.click(screen.getByTestId('dock-manage-widgets'));
    await user.click(screen.getByRole('button', { name: 'Papan Kanban' }));
    await waitFor(() => {
      expect(screen.getByTestId('widget-kanban')).toBeInTheDocument();
    });

    // Verify Tactical Pet renders and responds to click & Dock switcher
    expect(screen.getByTestId('tactical-pet')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /REX-01/i }));
    expect(screen.getByTestId('pet-speech-bubble')).toBeInTheDocument();

    await user.click(screen.getByTestId('dock-pet-menu'));
    await user.click(screen.getByRole('button', { name: /Recon/i }));
    expect(useBoardStore.getState().settings.pet.type).toBe('drone');

    // Lock Board button toggles boardLocked
    await user.click(screen.getByTestId('dock-lock-board'));
    expect(useBoardStore.getState().settings.boardLocked).toBe(true);

    // Open Tactical HUD Settings Modal and switch language + theme
    await user.click(screen.getByTestId('dock-open-settings'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'English' }));
    await waitFor(() => {
      expect(screen.getByText('Tactical HUD Settings')).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Olive Bunker' }));
    expect(useBoardStore.getState().settings.boardTheme).toBe('olive-bunker');

    // Switch font preset inside Settings Modal
    await user.click(screen.getByRole('button', { name: /Sleek Developer Terminal/i }));
    expect(useBoardStore.getState().settings.fontPreset).toBe('sleek-terminal');
    expect(screen.getByTestId('digital-board-root').className).toContain(
      'font-preset-sleek-terminal'
    );

    // Switch HUD visual style between Modern Sci-Fi Cockpit and Tactical Pixel (16-Bit)
    await user.click(screen.getByTestId('ui-style-option-tactical-pixel'));
    expect(useBoardStore.getState().settings.uiStyle).toBe('tactical-pixel');
    expect(screen.getByTestId('digital-board-root').className).toContain('ui-style-pixel');

    await user.click(screen.getByTestId('ui-style-option-sci-fi-cockpit'));
    expect(useBoardStore.getState().settings.uiStyle).toBe('sci-fi-cockpit');
    expect(screen.getByTestId('digital-board-root').className).toContain('ui-style-cockpit');

    // Toggle Low-GPU mode inside Settings Appearance tab and verify desktop notifications control
    await user.click(screen.getByTestId('toggle-low-power'));
    expect(useBoardStore.getState().settings.lowPowerMode).toBe(true);
    expect(screen.getByTestId('digital-board-root').className).toContain('ui-low-gpu');
    expect(screen.getByTestId('request-desktop-notif-btn')).toBeInTheDocument();

    // Verify Backup Reset confirmation guard requires two steps
    await user.click(screen.getByRole('button', { name: 'Backup' }));
    await user.click(screen.getByTestId('backup-reset-sample-btn'));
    expect(screen.getByTestId('confirm-reset-sample-box')).toBeInTheDocument();
    await user.keyboard('{Escape}');

    // Verify Focus Timer inside RemindersWidget
    expect(screen.getByTestId('focus-timer-display').textContent).toBe('25:00');
    await user.click(screen.getByRole('button', { name: '50m' }));
    expect(screen.getByTestId('focus-timer-display').textContent).toBe('50:00');

    // Verify Quick Checklist insert (+[ ]) & Interactive Checklist toggle on StickyNoteCard
    const latestNote = useBoardStore.getState().notes[useBoardStore.getState().notes.length - 1];
    act(() => {
      useBoardStore.getState().updateNote(latestNote.id, { content: '- [ ] Check telemetry' });
    });
    const insertChecklistButtons = screen.getAllByRole('button', {
      name: 'Insert checklist item (- [ ])',
    });
    await user.click(insertChecklistButtons[insertChecklistButtons.length - 1]);
    expect(
      useBoardStore.getState().notes.find((n) => n.id === latestNote.id)?.content
    ).toBe('- [ ] Check telemetry\n- [ ] ');
    await user.click(screen.getByTestId(`toggle-checklist-${latestNote.id}`));
    await user.click(screen.getByRole('button', { name: 'Check telemetry' }));
    expect(
      useBoardStore.getState().notes.find((n) => n.id === latestNote.id)?.content
    ).toContain('- [x] Check telemetry');

    // Verify Kanban Card inline Edit functionality
    const editButtons = screen.getAllByRole('button', { name: 'Edit card' });
    await user.click(editButtons[0]);
    const kanbanTitleInput = screen.getByPlaceholderText('Mission title...');
    await user.clear(kanbanTitleInput);
    await user.type(kanbanTitleInput, 'Updated Kanban Ops');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByText('Updated Kanban Ops')).toBeInTheDocument();

    // Open Ambient Audio control popover via Dock trigger
    await user.click(screen.getByTestId('dock-audio-menu'));
    expect(screen.getByTestId('dock-audio-popover')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Cockpit Hum' }));
    expect(useBoardStore.getState().ambientTrack).toBe('cockpit-hum');

    // Open Command Palette via Dock trigger
    await user.click(screen.getByTestId('dock-command-palette'));
    expect(screen.getByTestId('command-palette-overlay')).toBeInTheDocument();
  });
});
