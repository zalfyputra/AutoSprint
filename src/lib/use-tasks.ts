'use client';

import { useSyncExternalStore } from 'react';
import {
  INITIAL_TASKS,
  breakdownSteps,
  type Comment,
  type Priority,
  type Status,
  type Task,
  uid,
} from '@/lib/tasks';

const STORAGE_KEY = 'autosprint.tasks.v1';
const SERVER_SNAPSHOT = INITIAL_TASKS;

let snapshot: Task[] | null = null;
const listeners = new Set<() => void>();

function read(): Task[] {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;
  if (snapshot) return snapshot;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    snapshot = Array.isArray(parsed) ? (parsed as Task[]) : SERVER_SNAPSHOT;
  } catch {
    snapshot = SERVER_SNAPSHOT;
  }
  return snapshot;
}

function write(next: Task[]) {
  snapshot = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage may be unavailable; the app still works in memory.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useTasks() {
  const tasks = useSyncExternalStore(
    subscribe,
    read,
    () => SERVER_SNAPSHOT,
  );

  function addTask(input: {
    title: string;
    description?: string;
    status?: Status;
    priority?: Priority;
    assignee?: string;
    dueDate?: string;
  }) {
    const task: Task = {
      id: uid(),
      title: input.title.trim(),
      description: input.description?.trim() ?? '',
      status: input.status ?? 'todo',
      priority: input.priority ?? 'medium',
      assignee: input.assignee?.trim().toUpperCase() || undefined,
      dueDate: input.dueDate || undefined,
      comments: [],
      subtasks: [],
    };
    write([task, ...read()]);
    return task;
  }

  function updateTask(id: string, patch: Partial<Task>) {
    write(read().map((task) => (task.id === id ? { ...task, ...patch } : task)));
  }

  function moveTask(id: string, status: Status) {
    updateTask(id, { status });
  }

  function deleteTask(id: string) {
    write(read().filter((task) => task.id !== id));
  }

  function addComment(id: string, body: string) {
    const comment: Comment = {
      id: uid(),
      author: 'You',
      body: body.trim(),
      at: new Date().toISOString(),
    };
    write(
      read().map((task) =>
        task.id === id
          ? { ...task, comments: [...task.comments, comment] }
          : task,
      ),
    );
  }

  function breakDown(id: string) {
    write(
      read().map((task) =>
        task.id === id
          ? { ...task, subtasks: breakdownSteps(task.title) }
          : task,
      ),
    );
  }

  function toggleSubtask(taskId: string, subtaskId: string) {
    write(
      read().map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks.map((subtask) =>
                subtask.id === subtaskId
                  ? { ...subtask, done: !subtask.done }
                  : subtask,
              ),
            }
          : task,
      ),
    );
  }

  function reset() {
    write(SERVER_SNAPSHOT);
  }

  return {
    tasks,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
    addComment,
    breakDown,
    toggleSubtask,
    reset,
  };
}
