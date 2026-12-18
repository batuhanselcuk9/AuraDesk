import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Flame, Pencil, Plus } from 'lucide-react';
import { StatsOverview } from '@/widgets/stats-overview';
import { DeleteTaskButton } from '@/features/task-delete';
import { EditTaskModal } from '@/features/task-edit';
import { TaskCard, useTasks, type Task } from '@/entities/task';
import { GlassCard } from '@/shared/ui';

export interface DashboardPageProps {
  onOpenCreateModal: () => void;
  onNavigateToTasks: () => void;
}

const PRIORITY_WEIGHT = { High: 3, Medium: 2, Low: 1 } as const;

export function DashboardPage({
  onOpenCreateModal,
  onNavigateToTasks,
}: DashboardPageProps) {
  const { tasks, toggleTaskStatus } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const formattedDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('tr-TR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date());
    } catch {
      return '';
    }
  }, []);

  const focusTasks = useMemo(() => {
    return [...tasks]
      .sort((a, b) => {
        if (a.status === 'Done' && b.status !== 'Done') return 1;
        if (a.status !== 'Done' && b.status === 'Done') return -1;
        return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      })
      .slice(0, 4);
  }, [tasks]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassCard
        hoverEffect={false}
        className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-300/90">
            {formattedDate}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Verimlilik Özeti
          </h1>
          <p className="mt-1 text-sm text-white/70">
            Görev ilerlemeni, öncelik dağılımını ve aktif odak kalemlerini tek ekrandan yönet.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenCreateModal}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-amber-300/40 bg-gradient-to-r from-amber-500/90 via-orange-500/90 to-purple-600/90 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-shadow hover:shadow-orange-500/40 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Yeni Görev
        </motion.button>
      </GlassCard>

      {/* KPIs + SVG Completion Ring + Mini Column Charts */}
      <StatsOverview />

      {/* Active / Focus Tasks Preview */}
      <section aria-label="Öncelikli ve Son Görevler" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-orange-300/30 bg-orange-500/20 text-orange-200">
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                Odak & Öncelikli Görevler
              </h2>
              <p className="text-xs text-white/60">
                Tek tıkla tamamla, düzenle veya tüm görev panosuna geç
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNavigateToTasks}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
          >
            Tüm Görevleri Yönet
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {focusTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleStatus={toggleTaskStatus}
                actions={
                  <>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setEditingTask(task)}
                      aria-label={`"${task.title}" görevini düzenle`}
                      title="Görevi düzenle"
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/70 transition-colors hover:border-amber-300/50 hover:bg-amber-500/25 hover:text-amber-100 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </motion.button>
                    <DeleteTaskButton
                      taskId={task.id}
                      taskTitle={task.title}
                    />
                  </>
                }
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <EditTaskModal
        task={editingTask}
        isOpen={editingTask !== null}
        onClose={() => setEditingTask(null)}
      />
    </div>
  );
}
