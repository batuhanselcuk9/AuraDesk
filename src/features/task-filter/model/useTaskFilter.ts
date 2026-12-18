import { useCallback, useMemo, useState } from 'react';
import type {
  Task,
  TaskCategory,
  TaskPriority,
  TaskStatus,
} from '@/entities/task';

export type StatusFilter = 'All' | TaskStatus;
export type PriorityFilter = 'All' | TaskPriority;
export type CategoryFilter = 'All' | TaskCategory;

export function useTaskFilter(tasks: Task[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('All');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');

  const filteredTasks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return tasks.filter((task) => {
      if (statusFilter !== 'All' && task.status !== statusFilter) {
        return false;
      }
      if (priorityFilter !== 'All' && task.priority !== priorityFilter) {
        return false;
      }
      if (categoryFilter !== 'All' && task.category !== categoryFilter) {
        return false;
      }
      if (normalizedQuery) {
        const matchesTitle = task.title.toLowerCase().includes(normalizedQuery);
        const matchesDescription = task.description
          .toLowerCase()
          .includes(normalizedQuery);
        const matchesCategory = task.category
          .toLowerCase()
          .includes(normalizedQuery);
        if (!matchesTitle && !matchesDescription && !matchesCategory) {
          return false;
        }
      }
      return true;
    });
  }, [tasks, searchQuery, statusFilter, priorityFilter, categoryFilter]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    statusFilter !== 'All' ||
    priorityFilter !== 'All' ||
    categoryFilter !== 'All';

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setStatusFilter('All');
    setPriorityFilter('All');
    setCategoryFilter('All');
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    categoryFilter,
    setCategoryFilter,
    filteredTasks,
    hasActiveFilters,
    resetFilters,
  };
}
