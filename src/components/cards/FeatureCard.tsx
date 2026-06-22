import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  color: string;
  gradient: string;
  index: number;
}

export function FeatureCard({
  icon,
  title,
  description,
  color,
  gradient,
  index,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`relative glass rounded-2xl p-7 group cursor-default overflow-hidden`}
    >
      {/* Gradient bg on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
      />

      {/* Top border glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />

      <div className="relative z-10">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5 transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `rgba(${hexToRgb(color)}, 0.12)`,
            color: color,
          }}
        >
          {icon}
        </div>

        <h3 className="font-display font-bold text-lg text-white mb-2.5 group-hover:text-gradient transition-all duration-300">
          {title}
        </h3>
        <p className="font-body text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '59, 130, 246';
}
