
import { create } from 'zustand';
import type { Task } from '../types/task';
import { getTasks } from '../services/taskService';

const saveTasks = (tasks: Task[]) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  hasLoaded: boolean;

  fetchTasks: () => Promise<void>;
  addTask: (task: Omit<Task, 'id'>) => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  updateTask: (id: number, updatedTask: Omit<Task, 'id'>) => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  loading: false,
  error: null,
  hasLoaded: false,

  // Load tasks only once, unless a previous fetch failed
  fetchTasks: async () => {
    if (get().hasLoaded || get().loading) {
      return;
    }

    set({ loading: true, error: null });

    try {
      const savedTasks = localStorage.getItem('tasks');

      let tasks: Task[];

      if (savedTasks !== null) {
        // Existing browser data is authoritative.
        // This prevents deleted tasks from reappearing.
        tasks = JSON.parse(savedTasks) as Task[];
      } else {
        // First visit: load the JSON file
        tasks = await getTasks();
        saveTasks(tasks);
      }

      set({
        tasks,
        loading: false,
        error: null,
        hasLoaded: true,
      });
    } catch {
      set({
        loading: false,
        error: 'Unable to load tasks. Please try again.',
        hasLoaded: false,
      });
    }
  },

  // CREATE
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

  // UPDATE completion status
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

  // DELETE
  deleteTask: (id) => {
    set((state) => {
      const updatedTasks = state.tasks.filter(
        (task) => task.id !== id
      );

      saveTasks(updatedTasks);

      return { tasks: updatedTasks };
    });
  },

  // UPDATE task details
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
