import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedBadgeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  color?: string;
}

export function AnimatedBadge({
  children,
  className = '',
  delay = 0,
  color = '#3B82F6',
}: AnimatedBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-display text-xs font-semibold tracking-wide ${className}`}
      style={{
        background: `rgba(${hexToRgb(color)}, 0.15)`,
        border: `1px solid rgba(${hexToRgb(color)}, 0.3)`,
        color: color,
      }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full animate-pulse"
        style={{ backgroundColor: color }}
      />
      {children}
    </motion.div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '59, 130, 246';
}
