import { motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Layers,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  TASK_CATEGORIES,
  useTasks,
  type TaskCategory,
  type TaskPriority,
} from '@/entities/task';
import { AnimatedCounter, GlassCard } from '@/shared/ui';
import { cn } from '@/shared/lib';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 280,
      damping: 22,
    },
  },
};

const CATEGORY_BAR_COLORS: Record<TaskCategory, string> = {
  Work: 'from-amber-400 to-orange-500',
  Personal: 'from-rose-400 to-pink-500',
  Study: 'from-violet-400 to-purple-500',
  Design: 'from-cyan-400 to-teal-500',
};

const PRIORITY_BAR_COLORS: Record<TaskPriority, string> = {
  High: 'from-rose-500 to-red-400',
  Medium: 'from-amber-500 to-yellow-400',
  Low: 'from-emerald-500 to-teal-400',
};

export function StatsOverview() {
  const { tasks } = useTasks();

  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.status === 'Done').length;
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const todoCount = tasks.filter((t) => t.status === 'Todo').length;
  const completionPercentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const kpiCards = [
    {
      label: 'Toplam Görev',
      value: totalCount,
      suffix: '',
      hint: 'Tüm aktif kayıtlar',
      icon: Layers,
      accent: 'from-amber-400/30 to-orange-500/20 text-amber-200 border-amber-300/30',
    },
    {
      label: 'Tamamlanan',
      value: completedCount,
      suffix: '',
      hint: 'Başarıyla bitirilen',
      icon: CheckCircle2,
      accent:
        'from-emerald-400/30 to-teal-500/20 text-emerald-200 border-emerald-300/30',
    },
    {
      label: 'Devam Eden',
      value: inProgressCount,
      suffix: '',
      hint: 'Şu an üzerinde çalışılan',
      icon: Clock,
      accent:
        'from-orange-400/30 to-rose-500/20 text-orange-200 border-orange-300/30',
    },
    {
      label: 'Tamamlanma Oranı',
      value: completionPercentage,
      suffix: '%',
      hint: `${todoCount} görev beklemede`,
      icon: TrendingUp,
      accent:
        'from-violet-400/30 to-purple-500/20 text-violet-200 border-violet-300/30',
    },
  ];

  // SVG Ring geometry
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (completionPercentage / 100) * circumference;

  // Distributions
  const categoryStats = TASK_CATEGORIES.map((category) => ({
    label: category,
    count: tasks.filter((t) => t.category === category).length,
    gradient: CATEGORY_BAR_COLORS[category],
  }));
  const maxCategoryCount = Math.max(1, ...categoryStats.map((c) => c.count));

  const priorityStats = (['High', 'Medium', 'Low'] as const).map((priority) => ({
    label: priority,
    count: tasks.filter((t) => t.priority === priority).length,
    gradient: PRIORITY_BAR_COLORS[priority],
  }));
  const maxPriorityCount = Math.max(1, ...priorityStats.map((p) => p.count));

  return (
    <section aria-label="Verimlilik Özeti" className="space-y-5">
      {/* Row 1: 4 Animated KPI Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <GlassCard
              key={kpi.label}
              variants={itemVariants}
              className="flex flex-col justify-between p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/65">
                    {kpi.label}
                  </p>
                  <div className="mt-2.5 text-3xl font-extrabold tracking-tight text-white">
                    <AnimatedCounter value={kpi.value} suffix={kpi.suffix} />
                  </div>
                </div>
                <div
                  className={cn(
                    'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br shadow-inner',
                    kpi.accent,
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-white/55">{kpi.hint}</p>
            </GlassCard>
          );
        })}
      </motion.div>

      {/* Row 2: Completion Ring + Category & Priority Mini Column Charts */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-4 xl:grid-cols-12"
      >
        {/* SVG Animated Completion Ring */}
        <GlassCard
          variants={itemVariants}
          hoverEffect={false}
          className="flex flex-col justify-between p-6 xl:col-span-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">
                Tamamlanma Halkası
              </h2>
              <p className="mt-0.5 text-xs text-white/60">
                Genel hedef ilerleme yüzdesi
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-amber-300">
              <Target className="h-4.5 w-4.5" />
            </div>
          </div>

          <div className="my-4 flex flex-col items-center justify-around gap-6 sm:flex-row">
            <div className="relative flex h-44 w-44 items-center justify-center">
              <svg
                viewBox="0 0 180 180"
                className="h-full w-full -rotate-90 drop-shadow-[0_0_16px_rgba(249,115,22,0.28)]"
                aria-label={`Tamamlanma oranı yüzde ${completionPercentage}`}
              >
                <defs>
                  <linearGradient
                    id="auradesk-ring-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="50%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>

                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth="14"
                />

                <motion.circle
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke="url(#auradesk-ring-gradient)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ type: 'spring', stiffness: 80, damping: 18 }}
                />
              </svg>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold tracking-tight text-white">
                  <AnimatedCounter value={completionPercentage} suffix="%" />
                </span>
                <span className="mt-0.5 text-xs font-medium text-white/60">
                  Tamamlandı
                </span>
              </div>
            </div>

            <div className="w-full max-w-[190px] space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <span className="flex items-center gap-2 text-xs font-medium text-white/80">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  Done
                </span>
                <span className="text-sm font-bold text-white tabular-nums">
                  <AnimatedCounter value={completedCount} />
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <span className="flex items-center gap-2 text-xs font-medium text-white/80">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.8)]" />
                  In Progress
                </span>
                <span className="text-sm font-bold text-white tabular-nums">
                  <AnimatedCounter value={inProgressCount} />
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5">
                <span className="flex items-center gap-2 text-xs font-medium text-white/80">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/60" />
                  Todo
                </span>
                <span className="text-sm font-bold text-white tabular-nums">
                  <AnimatedCounter value={todoCount} />
                </span>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Category & Priority Mini Column Chart */}
        <GlassCard
          variants={itemVariants}
          hoverEffect={false}
          className="flex flex-col justify-between p-6 xl:col-span-7"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">
                Kategori & Öncelik Dağılımı
              </h2>
              <p className="mt-0.5 text-xs text-white/60">
                Görev yoğunluğunun kategori ve öncelik bazlı analizi
              </p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-violet-200">
              <BarChart3 className="h-4.5 w-4.5" />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Category Mini Bar Chart */}
            <div className="rounded-xl border border-white/15 bg-white/8 p-4">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/65">
                Kategoriler
              </p>
              <div className="flex h-36 items-end justify-around gap-3">
                {categoryStats.map((item) => {
                  const heightPercent =
                    item.count > 0
                      ? Math.max(18, Math.round((item.count / maxCategoryCount) * 100))
                      : 6;
                  return (
                    <div
                      key={item.label}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span className="text-xs font-bold text-white tabular-nums">
                        {item.count}
                      </span>
                      <div className="flex h-24 w-full max-w-[38px] items-end rounded-xl bg-white/10 p-1">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPercent}%` }}
                          transition={{
                            type: 'spring',
                            stiffness: 180,
                            damping: 20,
                          }}
                          className={cn(
                            'w-full rounded-lg bg-gradient-to-t shadow-md',
                            item.gradient,
                            item.count === 0 && 'opacity-25',
                          )}
                        />
                      </div>
                      <span className="text-[11px] font-medium text-white/75">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Priority Mini Bar Chart */}
            <div className="rounded-xl border border-white/15 bg-white/8 p-4">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/65">
                Öncelikler
              </p>
              <div className="flex h-36 items-end justify-around gap-4">
                {priorityStats.map((item) => {
                  const heightPercent =
                    item.count > 0
                      ? Math.max(18, Math.round((item.count / maxPriorityCount) * 100))
                      : 6;
                  return (
                    <div
                      key={item.label}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span className="text-xs font-bold text-white tabular-nums">
                        {item.count}
                      </span>
                      <div className="flex h-24 w-full max-w-[44px] items-end rounded-xl bg-white/10 p-1">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPercent}%` }}
                          transition={{
                            type: 'spring',
                            stiffness: 180,
                            damping: 20,
                          }}
                          className={cn(
                            'w-full rounded-lg bg-gradient-to-t shadow-md',
                            item.gradient,
                            item.count === 0 && 'opacity-25',
                          )}
                        />
                      </div>
                      <span className="text-[11px] font-medium text-white/75">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}
