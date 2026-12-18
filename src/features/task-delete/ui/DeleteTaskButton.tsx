import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { useTasks } from '@/entities/task';
import { cn } from '@/shared/lib';

export interface DeleteTaskButtonProps {
  taskId: string;
  taskTitle?: string;
  className?: string;
}

export function DeleteTaskButton({
  taskId,
  taskTitle,
  className,
}: DeleteTaskButtonProps) {
  const { deleteTask } = useTasks();

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => deleteTask(taskId)}
      aria-label={taskTitle ? `"${taskTitle}" görevini sil` : 'Görevi sil'}
      title="Görevi sil"
      className={cn(
        'flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/70 transition-colors cursor-pointer',
        'hover:border-rose-400/50 hover:bg-rose-500/25 hover:text-rose-200',
        className,
      )}
    >
      <Trash2 className="h-3.5 w-3.5" />
    </motion.button>
  );
}
