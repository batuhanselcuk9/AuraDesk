import { motion } from 'framer-motion';
import { ListTodo, Plus } from 'lucide-react';
import { TaskBoard } from '@/widgets/task-board';
import { useTasks } from '@/entities/task';
import { GlassCard } from '@/shared/ui';

export interface TasksPageProps {
  onOpenCreateModal: () => void;
}

export function TasksPage({ onOpenCreateModal }: TasksPageProps) {
  const { tasks } = useTasks();
  const activeCount = tasks.filter((t) => t.status !== 'Done').length;

  return (
    <div className="space-y-6">
      <GlassCard
        hoverEffect={false}
        className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amber-300/30 bg-gradient-to-br from-amber-400/30 to-purple-500/30 text-amber-200">
            <ListTodo className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Görev Yönetimi
            </h1>
            <p className="mt-1 text-sm text-white/70">
              Toplam <span className="font-semibold text-white">{tasks.length}</span>{' '}
              görevden{' '}
              <span className="font-semibold text-amber-200">{activeCount}</span>{' '}
              tanesi aktif olarak takip ediliyor.
            </p>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenCreateModal}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-300/40 bg-gradient-to-r from-amber-500/90 via-orange-500/90 to-purple-600/90 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-shadow hover:shadow-orange-500/40 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Yeni Görev Ekle
        </motion.button>
      </GlassCard>

      <TaskBoard onOpenCreateModal={onOpenCreateModal} />
    </div>
  );
}
