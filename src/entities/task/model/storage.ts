import type { Task } from './types';

const STORAGE_KEY = 'auradesk_tasks_v1';

const createSeedTasks = (): Task[] => {
  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 3_600_000).toISOString();

  return [
    {
      id: 'seed-task-1',
      title: 'AuraDesk Glassmorphism Tasarım Sistemi',
      description:
        'Renk paleti, cam katman opaklıkları ve tipografi hiyerarşisinin tasarım rehberine uygun şekilde tamamlanması.',
      category: 'Design',
      priority: 'High',
      status: 'Done',
      createdAt: hoursAgo(48),
      updatedAt: hoursAgo(20),
    },
    {
      id: 'seed-task-2',
      title: 'Q4 Ürün Yol Haritası Sunumu',
      description:
        'Paydaş toplantısı için performans metrikleri, kullanıcı geri bildirimleri ve yeni çeyrek hedeflerinin hazırlanması.',
      category: 'Work',
      priority: 'High',
      status: 'In Progress',
      createdAt: hoursAgo(36),
      updatedAt: hoursAgo(6),
    },
    {
      id: 'seed-task-3',
      title: 'Feature-Sliced Design (FSD) Mimari İncelemesi',
      description:
        'Katman izolasyonu, slice sınırları ve public API kurallarının gerçek proje senaryolarıyla dokümante edilmesi.',
      category: 'Study',
      priority: 'Medium',
      status: 'In Progress',
      createdAt: hoursAgo(28),
      updatedAt: hoursAgo(5),
    },
    {
      id: 'seed-task-4',
      title: 'Mikro Etkileşim ve Spring Animasyon Prototipi',
      description:
        'Framer Motion ile kart geçişleri, sayaç animasyonları ve modal fizik parametrelerinin akıcı hale getirilmesi.',
      category: 'Design',
      priority: 'Medium',
      status: 'Done',
      createdAt: hoursAgo(24),
      updatedAt: hoursAgo(12),
    },
    {
      id: 'seed-task-5',
      title: 'Performans ve Erişilebilirlik (Lighthouse) Denetimi',
      description:
        'Klavye navigasyonu, kontrast oranları ve üretim paket boyutunun canlı yayın öncesi optimize edilmesi.',
      category: 'Work',
      priority: 'High',
      status: 'Todo',
      createdAt: hoursAgo(14),
      updatedAt: hoursAgo(14),
    },
    {
      id: 'seed-task-6',
      title: 'Haftalık Odak ve Okuma Listesi Planı',
      description:
        'Derin çalışma bloklarının takvime işlenmesi ve teknik makale okuma hedeflerinin güncellenmesi.',
      category: 'Personal',
      priority: 'Low',
      status: 'Todo',
      createdAt: hoursAgo(4),
      updatedAt: hoursAgo(4),
    },
  ];
};

function isValidTask(item: unknown): item is Task {
  if (typeof item !== 'object' || item === null) return false;
  const record = item as Record<string, unknown>;
  return (
    typeof record.id === 'string' &&
    typeof record.title === 'string' &&
    typeof record.description === 'string' &&
    typeof record.category === 'string' &&
    typeof record.priority === 'string' &&
    typeof record.status === 'string' &&
    typeof record.createdAt === 'string' &&
    typeof record.updatedAt === 'string'
  );
}

export function loadTasks(): Task[] {
  if (typeof window === 'undefined') {
    return createSeedTasks();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = createSeedTasks();
      saveTasks(seeded);
      return seeded;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const seeded = createSeedTasks();
      saveTasks(seeded);
      return seeded;
    }

    const validTasks = parsed.filter(isValidTask);
    if (validTasks.length === 0) {
      const seeded = createSeedTasks();
      saveTasks(seeded);
      return seeded;
    }

    return validTasks;
  } catch {
    const seeded = createSeedTasks();
    saveTasks(seeded);
    return seeded;
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function resetSeedTasks(): Task[] {
  const seeded = createSeedTasks();
  saveTasks(seeded);
  return seeded;
}
