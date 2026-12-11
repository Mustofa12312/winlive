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

  it('renders core MVP widgets, adds a sticky note and task, and switches theme/language', async () => {
    const user = userEvent.setup();
    render(<App />);

    await waitFor(() => {
      expect(screen.getByTestId('digital-clock-time')).toBeInTheDocument();
    });

    expect(screen.getByTestId('widget-clock')).toBeInTheDocument();
    expect(screen.getByTestId('widget-calendar')).toBeInTheDocument();
    expect(screen.getByTestId('widget-todo')).toBeInTheDocument();
    expect(screen.getByTestId('widget-reminders')).toBeInTheDocument();

    // Add a new sticky note via dock button
    const initialNotes = useBoardStore.getState().notes.length;
    await user.click(screen.getByTestId('dock-add-note'));
    expect(useBoardStore.getState().notes.length).toBe(initialNotes + 1);

    // Add a new todo task
    const taskInput = screen.getByPlaceholderText('Tambah tugas baru...');
    await user.type(taskInput, 'Uji fitur to-do MVP');
    await user.click(screen.getByRole('button', { name: 'Tambah' }));
    expect(screen.getByText('Uji fitur to-do MVP')).toBeInTheDocument();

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
