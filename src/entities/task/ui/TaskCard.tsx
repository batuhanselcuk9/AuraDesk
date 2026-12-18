import { forwardRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Circle, Clock } from 'lucide-react';
import { GlassCard } from '@/shared/ui';
import { cn } from '@/shared/lib';
import type { Task, TaskCategory, TaskPriority, TaskStatus } from '../model/types';

export interface TaskCardProps {
  task: Task;
  onToggleStatus: (id: string) => void;
  actions?: ReactNode;
  className?: string;
}

const CATEGORY_STYLES: Record<TaskCategory, string> = {
  Work: 'bg-amber-500/20 text-amber-200 border-amber-400/30',
  Personal: 'bg-rose-500/20 text-rose-200 border-rose-400/30',
  Study: 'bg-violet-500/20 text-violet-200 border-violet-400/30',
  Design: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/30',
};

const PRIORITY_STYLES: Record<TaskPriority, { badge: string; dot: string }> = {
  High: {
    badge: 'bg-red-500/20 text-red-200 border-red-400/30',
    dot: 'bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.8)]',
  },
  Medium: {
    badge: 'bg-amber-500/20 text-amber-200 border-amber-400/30',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
  },
  Low: {
    badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
    dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]',
  },
};

const STATUS_STYLES: Record<TaskStatus, string> = {
  Todo: 'bg-white/10 text-white/75 border-white/20',
  'In Progress': 'bg-orange-500/20 text-orange-200 border-orange-400/30',
  Done: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
};

function formatShortDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: 'numeric',
      month: 'short',
    }).format(new Date(isoDate));
  } catch {
    return '';
  }
}

export const TaskCard = forwardRef<HTMLDivElement, TaskCardProps>(
  function TaskCard({ task, onToggleStatus, actions, className }, ref) {
    const isDone = task.status === 'Done';
    const isInProgress = task.status === 'In Progress';
    const priorityStyle = PRIORITY_STYLES[task.priority];

    return (
      <GlassCard
        ref={ref}
        layout
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.18 } }}
        transition={{
          layout: { type: 'spring', stiffness: 350, damping: 30 },
          type: 'spring',
          stiffness: 350,
          damping: 28,
        }}
        className={cn(
          'group flex flex-col justify-between gap-4 p-5',
          isDone && 'bg-white/10 border-white/20',
          className,
        )}
      >
        <div className="flex items-start gap-3.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => onToggleStatus(task.id)}
            aria-label={
              isDone
                ? `"${task.title}" görevini yapılacak olarak işaretle`
                : `"${task.title}" görevini tamamlandı olarak işaretle`
            }
            title={isDone ? 'Yapılacaklara geri al' : 'Tamamlandı olarak işaretle'}
            className={cn(
              'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all cursor-pointer',
              isDone
                ? 'border-emerald-400/50 bg-emerald-500/25 text-emerald-300 shadow-[0_0_14px_rgba(52,211,153,0.35)]'
                : isInProgress
                  ? 'border-orange-400/40 bg-orange-500/15 text-orange-200 hover:border-emerald-400/50 hover:bg-emerald-500/20 hover:text-emerald-200'
                  : 'border-white/25 bg-white/10 text-white/60 hover:border-emerald-400/50 hover:bg-emerald-500/20 hover:text-emerald-200',
            )}
          >
            {isDone ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : isInProgress ? (
              <Clock className="h-4 w-4" />
            ) : (
              <Circle className="h-4 w-4" />
            )}
          </motion.button>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3
                className={cn(
                  'text-base font-semibold leading-snug text-white transition-colors',
                  isDone && 'line-through text-white/55',
                )}
              >
                {task.title}
              </h3>
            </div>

            {task.description && (
              <p
                className={cn(
                  'mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/70',
                  isDone && 'text-white/45',
                )}
              >
                {task.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
                CATEGORY_STYLES[task.category],
              )}
            >
              {task.category}
            </span>

            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
                priorityStyle.badge,
              )}
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', priorityStyle.dot)} />
              {task.priority}
            </span>

            <span
              className={cn(
                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
                STATUS_STYLES[task.status],
              )}
            >
              {task.status}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-white/55">
              <Calendar className="h-3.5 w-3.5" />
              {formatShortDate(task.updatedAt)}
            </span>

            {actions && (
              <div className="ml-1 flex items-center gap-1.5">{actions}</div>
            )}
          </div>
        </div>
      </GlassCard>
    );
  },
);
