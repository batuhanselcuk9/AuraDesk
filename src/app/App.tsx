import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DashboardPage } from '@/pages/dashboard';
import { TasksPage } from '@/pages/tasks';
import { Sidebar, type ActivePage } from '@/widgets/sidebar';
import { CreateTaskModal } from '@/features/task-create';
import { TaskProvider } from '@/entities/task';

function AuraDeskShell() {
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Warm & Deep Animated Mesh Gradient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#100c1c]"
      >
        {/* Terracotta / Burnt Sienna Top-Left Orb */}
        <div className="animate-mesh-slow absolute -left-24 -top-24 h-[34rem] w-[34rem] rounded-full bg-orange-700/45 blur-[130px]" />

        {/* Deep Warm Amber Top-Right Orb */}
        <div className="animate-mesh-reverse absolute -right-20 top-10 h-[30rem] w-[30rem] rounded-full bg-amber-600/35 blur-[135px]" />

        {/* Soft Royal Purple Bottom-Left Orb */}
        <div className="animate-mesh-reverse absolute -bottom-28 left-1/4 h-[34rem] w-[34rem] rounded-full bg-purple-700/40 blur-[140px]" />

        {/* Deep Midnight Indigo Bottom-Right Anchor */}
        <div className="animate-mesh-pulse absolute -bottom-24 -right-24 h-[36rem] w-[36rem] rounded-full bg-indigo-900/65 blur-[130px]" />

        {/* Subtle warm center glow */}
        <div className="absolute left-1/2 top-1/3 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-700/20 blur-[120px]" />

        {/* Delicate dot/grain shimmer overlay for tactile frosted glass depth */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* Main Application Layout */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-4 py-5 sm:px-6 lg:flex-row lg:gap-6 lg:px-8 lg:py-6">
        <Sidebar
          activePage={activePage}
          onNavigate={setActivePage}
          onOpenCreateModal={() => setIsCreateModalOpen(true)}
        />

        <main className="min-w-0 flex-1 pb-10">
          <AnimatePresence mode="wait">
            {activePage === 'dashboard' ? (
              <motion.div
                key="dashboard-page"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <DashboardPage
                  onOpenCreateModal={() => setIsCreateModalOpen(true)}
                  onNavigateToTasks={() => setActivePage('tasks')}
                />
              </motion.div>
            ) : (
              <motion.div
                key="tasks-page"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <TasksPage
                  onOpenCreateModal={() => setIsCreateModalOpen(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <CreateTaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <TaskProvider>
      <AuraDeskShell />
    </TaskProvider>
  );
}

export default App;
