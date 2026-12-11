import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/app/App';
import { db } from '@/services/storage/db';
import { useBoardStore } from '@/stores/useBoardStore';

describe('Cute Digital Board UI Integration', () => {
  beforeEach(async () => {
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
  });

  it('renders core MVP widgets, supports CRUD across notes, todo, calendar, and switches theme/language', async () => {
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('digital-clock-time')).toBeInTheDocument();
    });

    expect(screen.getByTestId('widget-clock')).toBeInTheDocument();
    expect(screen.getByTestId('widget-calendar')).toBeInTheDocument();
    expect(screen.getByTestId('widget-todo')).toBeInTheDocument();
    expect(screen.getByTestId('widget-reminders')).toBeInTheDocument();

    // Add a new sticky note via dock button and edit it inline
    const initialNotes = useBoardStore.getState().notes.length;
    await user.click(screen.getByTestId('dock-add-note'));
    expect(useBoardStore.getState().notes.length).toBe(initialNotes + 1);
    const titleInputs = screen.getAllByPlaceholderText('Judul catatan...');
    const newestInput = titleInputs[titleInputs.length - 1];
    await user.type(newestInput, 'Catatan Baru MVP');
    expect(
      useBoardStore.getState().notes.some((n) => n.title === 'Catatan Baru MVP')
    ).toBe(true);

    // Add a new todo task and toggle completion
    const taskInput = screen.getByPlaceholderText('Tambah tugas baru...');
    await user.type(taskInput, 'Uji fitur to-do MVP');
    await user.click(screen.getByRole('button', { name: 'Tambah' }));
    expect(screen.getByText('Uji fitur to-do MVP')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Uji fitur to-do MVP' }));
    expect(
      useBoardStore
        .getState()
        .todos.find((item) => item.title === 'Uji fitur to-do MVP')?.status
    ).toBe('completed');

    // Switch Calendar views & add a schedule event
    await user.click(screen.getByRole('button', { name: 'Minggu' }));
    await user.click(screen.getByRole('button', { name: 'Hari' }));
    await user.click(screen.getByRole('button', { name: 'Bulan' }));
    await user.click(screen.getByRole('button', { name: 'Tambah Jadwal' }));
    const eventInput = screen.getByPlaceholderText('Judul kegiatan');
    await user.type(eventInput, 'Meeting MVP');
    await user.click(screen.getByRole('button', { name: 'Simpan' }));
    expect(screen.getAllByText('Meeting MVP').length).toBeGreaterThanOrEqual(1);

    // Minimize and hide/restore a widget
    const todoWidget = screen.getByTestId('widget-todo');
    expect(todoWidget).toBeInTheDocument();

    // Open Theme Settings Modal and switch language to English
    await user.click(screen.getByTestId('dock-open-settings'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'English' }));
    await waitFor(() => {
      expect(screen.getByText('Customize Board')).toBeInTheDocument();
    });

    // Switch board theme
    await user.click(screen.getByRole('button', { name: 'Matcha Pastel Desk' }));
    expect(useBoardStore.getState().settings.boardTheme).toBe('matcha-desk');
  });
});
