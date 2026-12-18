import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Plus, Sparkles } from 'lucide-react';
import {
  TASK_CATEGORIES,
  TASK_PRIORITIES,
  TASK_STATUSES,
  useTasks,
  type TaskCategory,
  type TaskPriority,
  type TaskStatus,
} from '@/entities/task';
import { Modal } from '@/shared/ui';
import { cn } from '@/shared/lib';

export interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRIORITY_DOTS: Record<TaskPriority, string> = {
  Low: 'bg-emerald-400',
  Medium: 'bg-amber-400',
  High: 'bg-red-400',
};

export function CreateTaskModal({ isOpen, onClose }: CreateTaskModalProps) {
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Work');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [status, setStatus] = useState<TaskStatus>('Todo');
  const [error, setError] = useState('');

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('Work');
    setPriority('Medium');
    setStatus('Todo');
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) {
      setError('Lütfen bir görev başlığı girin.');
      return;
    }

    addTask({
      title,
      description,
      category,
      priority,
      status,
    });

    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Yeni Görev Oluştur"
      subtitle="Kategori, öncelik ve durum seçerek çalışma alanına görev ekle."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="create-task-title"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/75"
          >
            Görev Başlığı <span className="text-amber-300">*</span>
          </label>
          <input
            id="create-task-title"
            type="text"
            autoFocus
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError('');
            }}
            placeholder="Örn: Sprint değerlendirme raporunu tamamla"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/45 backdrop-blur-md transition-colors focus:border-amber-400/60 focus:bg-white/15 focus:outline-none"
          />
          {error && (
            <p className="mt-1.5 text-xs font-medium text-rose-300">{error}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="create-task-description"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/75"
          >
            Açıklama
          </label>
          <textarea
            id="create-task-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Görev detayları, notlar veya teslim kriterleri..."
            className="w-full resize-none rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/45 backdrop-blur-md transition-colors focus:border-amber-400/60 focus:bg-white/15 focus:outline-none"
          />
        </div>

        <div>
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/75">
            Kategori
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TASK_CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={cn(
                    'rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer',
                    active
                      ? 'border-amber-300/60 bg-amber-500/25 text-white shadow-[0_0_16px_rgba(245,158,11,0.25)]'
                      : 'border-white/15 bg-white/8 text-white/70 hover:bg-white/15 hover:text-white',
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/75">
              Öncelik
            </span>
            <div className="grid grid-cols-3 gap-2">
              {TASK_PRIORITIES.map((item) => {
                const active = priority === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPriority(item)}
                    className={cn(
                      'flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all cursor-pointer',
                      active
                        ? 'border-white/45 bg-white/20 text-white shadow-lg'
                        : 'border-white/15 bg-white/8 text-white/70 hover:bg-white/15 hover:text-white',
                    )}
                  >
                    <span
                      className={cn('h-1.5 w-1.5 rounded-full', PRIORITY_DOTS[item])}
                    />
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/75">
              Durum
            </span>
            <div className="grid grid-cols-3 gap-2">
              {TASK_STATUSES.map((item) => {
                const active = status === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setStatus(item)}
                    className={cn(
                      'rounded-xl border px-2 py-2 text-xs font-semibold transition-all cursor-pointer truncate',
                      active
                        ? 'border-violet-300/60 bg-violet-500/30 text-white shadow-[0_0_16px_rgba(139,92,246,0.25)]'
                        : 'border-white/15 bg-white/8 text-white/70 hover:bg-white/15 hover:text-white',
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-white/15 pt-4">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
          >
            Vazgeç
          </button>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-300/40 bg-gradient-to-r from-amber-500/85 via-orange-500/85 to-purple-600/85 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-shadow hover:shadow-orange-500/40 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Görevi Ekle
            <Sparkles className="h-3.5 w-3.5 opacity-80" />
          </motion.button>
        </div>
      </form>
    </Modal>
  );
}
