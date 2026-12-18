import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { loadTasks, resetSeedTasks, saveTasks } from './storage';
import type { CreateTaskInput, Task, UpdateTaskInput } from './types';

interface TaskContextValue {
  tasks: Task[];
  addTask: (input: CreateTaskInput) => void;
  updateTask: (id: string, updates: UpdateTaskInput) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
  resetToSeedTasks: () => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

function generateTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = useCallback((input: CreateTaskInput) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      id: generateTaskId(),
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category,
      priority: input.priority,
      status: input.status,
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const updateTask = useCallback((id: string, updates: UpdateTaskInput) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              ...updates,
              title:
                updates.title !== undefined ? updates.title.trim() : task.title,
              description:
                updates.description !== undefined
                  ? updates.description.trim()
                  : task.description,
              updatedAt: now,
            }
          : task,
      ),
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const toggleTaskStatus = useCallback((id: string) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'Done' ? 'Todo' : 'Done',
              updatedAt: now,
            }
          : task,
      ),
    );
  }, []);

  const resetToSeedTasks = useCallback(() => {
    const freshSeed = resetSeedTasks();
    setTasks(freshSeed);
  }, []);

  const value = useMemo<TaskContextValue>(
    () => ({
      tasks,
      addTask,
      updateTask,
      deleteTask,
      toggleTaskStatus,
      resetToSeedTasks,
    }),
    [tasks, addTask, updateTask, deleteTask, toggleTaskStatus, resetToSeedTasks],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks(): TaskContextValue {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
