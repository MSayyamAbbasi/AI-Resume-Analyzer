import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  center = true,
}: SectionTitleProps) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      className={`mb-14 ${center ? 'text-center' : ''}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-blue text-brand-300 text-sm font-display font-medium tracking-widest uppercase mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
          {eyebrow}
        </span>
      )}

      <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight text-white mb-5">
        {parts[0]}
        {highlight && (
          <span className="text-gradient"> {highlight} </span>
        )}
        {parts[1]}
      </h2>

      {subtitle && (
        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed font-body">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
