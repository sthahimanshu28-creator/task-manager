
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useTaskStore } from '../../store/taskStore';
import Dashboard from './Dashboard';

describe('Dashboard Component', () => {
  beforeEach(() => {
    useTaskStore.setState({
      tasks: [
        {
          id: 1,
          title: 'Learn React',
          description: 'Learn React fundamentals.',
          dueDate: '2026-12-20',
          priority: 'High',
          category: 'Learning',
          completed: false,
        },
        {
          id: 2,
          title: 'Complete coursework',
          description: 'Finish the coursework.',
          dueDate: '2026-12-22',
          priority: 'Medium',
          category: 'University',
          completed: true,
        },
      ],
    });
  });

  it('displays the dashboard heading', () => {
    render(<Dashboard />);

    expect(
      screen.getByRole('heading', { name: 'Dashboard' })
    ).toBeInTheDocument();
  });

  it('displays the correct total number of tasks', () => {
    render(<Dashboard />);

    expect(screen.getByText('2')).toBeInTheDocument();
  });
});
