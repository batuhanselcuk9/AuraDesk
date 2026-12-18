import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Inbox, Pencil, Plus, RotateCcw } from 'lucide-react';
import { TaskCard, useTasks, type Task } from '@/entities/task';
import { DeleteTaskButton } from '@/features/task-delete';
import { EditTaskModal } from '@/features/task-edit';
import { TaskFilterBar, useTaskFilter } from '@/features/task-filter';
import { GlassCard } from '@/shared/ui';

export interface TaskBoardProps {
  onOpenCreateModal?: () => void;
}

export function TaskBoard({ onOpenCreateModal }: TaskBoardProps) {
  const { tasks, toggleTaskStatus } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    filteredTasks,
    hasActiveFilters,
    resetFilters,
  } = useTaskFilter(tasks);

  return (
    <div className="space-y-5">
      <TaskFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
        resultCount={filteredTasks.length}
        totalCount={tasks.length}
      />

      {filteredTasks.length === 0 ? (
        <GlassCard
          hoverEffect={false}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center px-6 py-16 text-center"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-amber-300">
            <Inbox className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-white">
            {hasActiveFilters
              ? 'Filtreye uygun görev bulunamadı'
              : 'Henüz görev bulunmuyor'}
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-white/65">
            {hasActiveFilters
              ? 'Arama metnini veya seçili durum/öncelik filtrelerini temizleyerek tüm görevleri görüntüleyebilirsin.'
              : 'Yeni bir görev oluşturarak AuraDesk verimlilik panonu hemen doldurmaya başla.'}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {hasActiveFilters && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/25 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Filtreleri Temizle
              </motion.button>
            )}
            {onOpenCreateModal && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={onOpenCreateModal}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-gradient-to-r from-amber-500/85 to-orange-600/85 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Yeni Görev Oluştur
              </motion.button>
            )}
          </div>
        </GlassCard>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 xl:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredTasks.map((task) => (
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
      )}

      <EditTaskModal
        task={editingTask}
        isOpen={editingTask !== null}
        onClose={() => setEditingTask(null)}
      />
    </div>
  );
}
