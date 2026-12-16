import type { Task } from '../types/task';

export async function getTasks(): Promise<Task[]> {
  const response = await fetch('/data/tasks.json');

  if (!response.ok) {
    throw new Error('Failed to fetch tasks');
  }

  return response.json() as Promise<Task[]>;
}