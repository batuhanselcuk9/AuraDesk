import { motion } from 'framer-motion';
import {
  CheckSquare,
  LayoutDashboard,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useTasks } from '@/entities/task';
import { GlassCard } from '@/shared/ui';
import { cn } from '@/shared/lib';

export type ActivePage = 'dashboard' | 'tasks';

export interface SidebarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  onOpenCreateModal: () => void;
}

export function Sidebar({
  activePage,
  onNavigate,
  onOpenCreateModal,
}: SidebarProps) {
  const { tasks, resetToSeedTasks } = useTasks();

  const pendingCount = tasks.filter((task) => task.status !== 'Done').length;
  const doneCount = tasks.length - pendingCount;
  const completionRate =
    tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  const navItems: {
    id: ActivePage;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'tasks',
      label: 'Tasks',
      icon: CheckSquare,
      badge: pendingCount,
    },
  ];

  return (
    <>
      {/* Mobile & Tablet Top Glass Bar */}
      <header className="sticky top-0 z-30 mb-5 lg:hidden">
        <GlassCard
          hoverEffect={false}
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-purple-600 shadow-lg shadow-orange-500/30">
              <Sparkles className="h-4.5 w-4.5 text-white" />
            </div>
            <div>
              <span className="block text-base font-extrabold tracking-tight text-white">
                AuraDesk
              </span>
              <span className="block text-[11px] font-medium text-white/60">
                Productivity OS
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-1.5" aria-label="Ana menü">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={cn(
                    'relative flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer',
                    isActive ? 'text-white' : 'text-white/70 hover:text-white',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-white/30 bg-white/20"
                    />
                  )}
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && (
                    <span className="rounded-full bg-amber-400/25 px-1.5 py-0.5 text-[10px] font-bold text-amber-100 tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={onOpenCreateModal}
              aria-label="Yeni Görev Ekle"
              className="ml-1 flex items-center gap-1.5 rounded-xl border border-amber-300/40 bg-gradient-to-r from-amber-500/85 to-orange-600/85 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-orange-500/25 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Yeni Görev</span>
            </motion.button>
          </nav>
        </GlassCard>
      </header>

      {/* Desktop Sticky Glass Sidebar */}
      <aside className="hidden lg:block lg:w-72 lg:shrink-0">
        <div className="sticky top-6">
          <GlassCard
            hoverEffect={false}
            className="flex min-h-[calc(100vh-3rem)] flex-col justify-between p-5"
          >
            <div>
              {/* Brand */}
              <div className="flex items-center gap-3 px-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-purple-600 shadow-lg shadow-orange-500/35 ring-1 ring-white/30">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-extrabold tracking-tight text-white">
                    AuraDesk
                  </h1>
                  <p className="text-xs font-medium text-white/60">
                    Glass Productivity Studio
                  </p>
                </div>
              </div>

              {/* Primary Create CTA */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenCreateModal}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300/40 bg-gradient-to-r from-amber-500/90 via-orange-500/90 to-purple-600/90 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-shadow hover:shadow-orange-500/40 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Yeni Görev Ekle
              </motion.button>

              {/* Navigation */}
              <nav className="mt-7 space-y-1.5" aria-label="Ana menü">
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-widest text-white/45">
                  Çalışma Alanı
                </p>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className={cn(
                        'relative flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors cursor-pointer',
                        isActive
                          ? 'text-white'
                          : 'text-white/65 hover:bg-white/10 hover:text-white',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="sidebar-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 360,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-xl border border-white/30 bg-white/20 shadow-md"
                        />
                      )}
                      <span className="flex items-center gap-3">
                        <Icon
                          className={cn(
                            'h-4.5 w-4.5',
                            isActive ? 'text-amber-300' : 'text-white/60',
                          )}
                        />
                        {item.label}
                      </span>
                      {typeof item.badge === 'number' && (
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-xs font-bold tabular-nums',
                            isActive
                              ? 'bg-amber-400/30 text-amber-100'
                              : 'bg-white/10 text-white/70',
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Summary & Reset */}
            <div className="space-y-3 border-t border-white/15 pt-5">
              <div className="rounded-xl border border-white/15 bg-white/10 p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-white/75">Günlük İlerleme</span>
                  <span className="text-amber-200 tabular-nums">
                    %{completionRate}
                  </span>
                </div>
                <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${completionRate}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-purple-500"
                  />
                </div>
                <p className="mt-2 text-[11px] text-white/55">
                  {doneCount} / {tasks.length} görev tamamlandı
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={resetToSeedTasks}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-xs font-medium text-white/70 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Örnek Verileri Sıfırla
              </motion.button>
            </div>
          </GlassCard>
        </div>
      </aside>
    </>
  );
}
