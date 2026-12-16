
import { create } from 'zustand';
import type { Task } from '../types/task';
import { getTasks } from '../services/taskService';

// Save tasks in browser localStorage
const saveTasks = (tasks: Task[]) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  addTask: (task: Omit<Task, 'id'>) => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  updateTask: (id: number, updatedTask: Omit<Task, 'id'>) => void;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  loading: false,
  error: null,

  // Load saved tasks or fetch the original JSON data
  fetchTasks: async () => {
    set({ loading: true, error: null });

    try {
      const savedTasks = localStorage.getItem('tasks');

      if (savedTasks !== null) {
        const tasks = JSON.parse(savedTasks) as Task[];

        set({ tasks, loading: false });
      } else {
        const tasks = await getTasks();

        saveTasks(tasks);

        set({ tasks, loading: false });
      }
    } catch {
      set({
        error: 'Unable to load tasks.',
        loading: false,
      });
    }
  },

  // Add a new task
  addTask: (newTask) => {
    set((state) => {
      const updatedTasks = [
        ...state.tasks,
        {
          ...newTask,
          id: Date.now(),
        },
      ];

      saveTasks(updatedTasks);

      return { tasks: updatedTasks };
    });
  },

  // Mark task as completed or pending
  toggleTask: (id) => {
    set((state) => {
      const updatedTasks = state.tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      );

      saveTasks(updatedTasks);

      return { tasks: updatedTasks };
    });
  },

  // Delete a task
  deleteTask: (id) => {
    set((state) => {
      const updatedTasks = state.tasks.filter(
        (task) => task.id !== id
      );

      saveTasks(updatedTasks);

      return { tasks: updatedTasks };
    });
  },

  // Update an existing task
  updateTask: (id, updatedTask) => {
    set((state) => {
      const updatedTasks = state.tasks.map((task) =>
        task.id === id
          ? { ...updatedTask, id }
          : task
      );

      saveTasks(updatedTasks);

      return { tasks: updatedTasks };
    });
  },
}));
