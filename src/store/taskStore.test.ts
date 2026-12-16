
import { describe, it, expect, beforeEach } from 'vitest';
import { useTaskStore } from './taskStore';

const sampleTask = {
  title: 'Learn React',
  description: 'Learn React fundamentals.',
  dueDate: '2026-12-20',
  priority: 'High' as const,
  category: 'Learning',
  completed: false,
};

describe('Task Store', () => {
  beforeEach(() => {
    localStorage.clear();

    useTaskStore.setState({
      tasks: [],
      loading: false,
      error: null,
    });
  });

  it('adds a new task', () => {
    useTaskStore.getState().addTask(sampleTask);

    expect(useTaskStore.getState().tasks).toHaveLength(1);
    expect(useTaskStore.getState().tasks[0].title).toBe('Learn React');
  });

  it('marks a task as completed', () => {
    useTaskStore.setState({
      tasks: [{ ...sampleTask, id: 1 }],
    });

    useTaskStore.getState().toggleTask(1);

    expect(useTaskStore.getState().tasks[0].completed).toBe(true);
  });

  it('deletes a task', () => {
    useTaskStore.setState({
      tasks: [{ ...sampleTask, id: 1 }],
    });

    useTaskStore.getState().deleteTask(1);

    expect(useTaskStore.getState().tasks).toHaveLength(0);
  });

  it('updates an existing task', () => {
    useTaskStore.setState({
      tasks: [{ ...sampleTask, id: 1 }],
    });

    useTaskStore.getState().updateTask(1, {
      ...sampleTask,
      title: 'Learn TypeScript',
    });

    expect(useTaskStore.getState().tasks[0].title).toBe(
      'Learn TypeScript'
    );
  });
});
