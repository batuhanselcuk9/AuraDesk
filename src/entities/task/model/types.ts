export type TaskCategory = 'Work' | 'Personal' | 'Study' | 'Design';

export type TaskPriority = 'Low' | 'Medium' | 'High';

export type TaskStatus = 'Todo' | 'In Progress' | 'Done';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export type CreateTaskInput = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateTaskInput = Partial<CreateTaskInput>;

export const TASK_CATEGORIES: readonly TaskCategory[] = [
  'Work',
  'Personal',
  'Study',
  'Design',
] as const;

export const TASK_PRIORITIES: readonly TaskPriority[] = [
  'Low',
  'Medium',
  'High',
] as const;

export const TASK_STATUSES: readonly TaskStatus[] = [
  'Todo',
  'In Progress',
  'Done',
] as const;
