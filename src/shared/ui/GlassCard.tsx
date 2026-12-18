import { forwardRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../lib/cn';

export interface GlassCardProps extends HTMLMotionProps<'div'> {
  hoverEffect?: boolean;
  children: ReactNode;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  function GlassCard(
    { hoverEffect = true, className, children, whileHover, transition, ...props },
    ref,
  ) {
    return (
      <motion.div
        ref={ref}
        whileHover={
          whileHover ?? (hoverEffect ? { y: -4, scale: 1.008 } : undefined)
        }
        transition={
          transition ?? {
            type: 'spring',
            stiffness: 320,
            damping: 24,
          }
        }
        className={cn(
          'relative overflow-hidden bg-white/15 backdrop-blur-xl border border-white/25 shadow-xl rounded-2xl',
          'before:pointer-events-none before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/15 before:via-transparent before:to-transparent',
          hoverEffect &&
            'transition-[background-color,border-color,box-shadow] duration-300 hover:bg-white/20 hover:border-white/40 hover:shadow-2xl hover:shadow-amber-500/10',
          className,
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);
