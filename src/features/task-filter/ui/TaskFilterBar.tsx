import { motion } from 'framer-motion';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { TASK_PRIORITIES, TASK_STATUSES } from '@/entities/task';
import { GlassCard } from '@/shared/ui';
import { cn } from '@/shared/lib';
import type { PriorityFilter, StatusFilter } from '../model/useTaskFilter';

export interface TaskFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: (status: StatusFilter) => void;
  priorityFilter: PriorityFilter;
  onPriorityChange: (priority: PriorityFilter) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  resultCount: number;
  totalCount: number;
}

const STATUS_OPTIONS: readonly StatusFilter[] = ['All', ...TASK_STATUSES];
const PRIORITY_OPTIONS: readonly PriorityFilter[] = ['All', ...TASK_PRIORITIES];

export function TaskFilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  hasActiveFilters,
  onResetFilters,
  resultCount,
  totalCount,
}: TaskFilterBarProps) {
  return (
    <GlassCard hoverEffect={false} className="p-4 sm:p-5">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/55" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Görev başlığı, açıklama veya kategori ara..."
              aria-label="Görev ara"
              className="w-full rounded-xl border border-white/20 bg-white/10 py-2.5 pl-10 pr-10 text-sm text-white placeholder-white/50 backdrop-blur-md transition-colors focus:border-amber-400/60 focus:bg-white/15 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Aramayı temizle"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-white/60 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white/80">
              <SlidersHorizontal className="h-3.5 w-3.5 text-amber-300" />
              <span className="tabular-nums font-semibold text-white">
                {resultCount}
              </span>
              <span className="text-white/55">/ {totalCount} görev</span>
            </span>

            {hasActiveFilters && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/30 bg-amber-500/20 px-3 py-2 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-500/30 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Sıfırla
              </motion.button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/15 pt-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1.5 text-xs font-semibold uppercase tracking-wider text-white/55">
              Durum:
            </span>
            {STATUS_OPTIONS.map((status) => {
              const isActive = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => onStatusChange(status)}
                  className={cn(
                    'relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    isActive ? 'text-white' : 'text-white/65 hover:text-white',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-status-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-white/30 bg-white/20 shadow-sm"
                    />
                  )}
                  {status === 'All' ? 'Tümü' : status}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1.5 text-xs font-semibold uppercase tracking-wider text-white/55">
              Öncelik:
            </span>
            {PRIORITY_OPTIONS.map((priority) => {
              const isActive = priorityFilter === priority;
              return (
                <button
                  key={priority}
                  type="button"
                  onClick={() => onPriorityChange(priority)}
                  className={cn(
                    'relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    isActive ? 'text-white' : 'text-white/65 hover:text-white',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-priority-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-amber-300/40 bg-amber-500/25 shadow-sm"
                    />
                  )}
                  {priority === 'All' ? 'Tümü' : priority}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
