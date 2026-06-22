import { motion } from 'framer-motion';
import {
  TbShieldCheck,
  TbTrendingUp,
  TbBriefcase,
  TbCode,
  TbTargetArrow,
  TbChartBar,
  TbUsers,
  TbStar,
} from 'react-icons/tb';
import { SectionTitle } from '../SectionTitle';
import { STATS } from '../../data';

const ABOUT_POINTS = [
  {
    icon: <TbShieldCheck />,
    title: 'Better Interview Preparation',
    description:
      'Know exactly which skills to study before every interview. Our AI pinpoints the gaps between your profile and the role.',
    color: '#60A5FA',
  },
  {
    icon: <TbTrendingUp />,
    title: 'Resume Optimization',
    description:
      'Optimize your resume for ATS systems and human reviewers simultaneously with actionable keyword recommendations.',
    color: '#3B82F6',
  },
  {
    icon: <TbBriefcase />,
    title: 'Career Growth',
    description:
      'Track your improvement over time as you acquire new skills and build projects aligned with your career goals.',
    color: '#93C5FD',
  },
  {
    icon: <TbCode />,
    title: 'Skill Development',
    description:
      'Get a clear, prioritized skill development roadmap with the best online courses and portfolio projects to build.',
    color: '#BFDBFE',
  },
];

const STAT_ICONS = [
  <TbTargetArrow className="text-xl" />,
  <TbChartBar className="text-xl" />,
  <TbCode className="text-xl" />,
  <TbStar className="text-xl" />,
];

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-brand-600/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT: Content */}
          <div>
            <SectionTitle
              eyebrow="Why Choose Us"
              title="Why AI Resume"
              highlight="Matcher?"
              center={false}
              subtitle="Built for students, fresh graduates, and professionals who want to compete smarter — not harder."
            />

            <div className="space-y-5">
              {ABOUT_POINTS.map((point, i) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="flex gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center text-lg transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `rgba(59,130,246,0.12)`,
                      color: point.color,
                    }}
                  >
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-white mb-1">
                      {point.title}
                    </h4>
                    <p className="font-body text-slate-400 text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: Illustration + Stats */}
          <div className="relative">
            {/* Background card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass rounded-3xl p-8 relative overflow-hidden"
            >
              {/* Decorative glow */}
              <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-brand-600/15 blur-[60px]" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-slate-400 text-sm font-body">Overall Profile Score</p>
                    <p className="font-display font-extrabold text-5xl text-gradient mt-1">84<span className="text-2xl text-brand-400">%</span></p>
                  </div>
                  <div className="w-20 h-20 relative">
                    <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                      <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                      <motion.circle
                        cx="40" cy="40" r="32"
                        fill="none"
                        stroke="url(#scoreGrad)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 32}`}
                        strokeDashoffset={`${2 * Math.PI * 32 * (1 - 0.84)}`}
                        initial={{ strokeDashoffset: `${2 * Math.PI * 32}` }}
                        whileInView={{ strokeDashoffset: `${2 * Math.PI * 32 * (1 - 0.84)}` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                      />
                      <defs>
                        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="100%" stopColor="#60A5FA" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-4">
                  {STATS.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="glass-blue rounded-xl p-4 text-center"
                    >
                      <div className="flex justify-center mb-2 text-brand-400">
                        {STAT_ICONS[i]}
                      </div>
                      <p className="font-display font-extrabold text-2xl text-white">{stat.value}</p>
                      <p className="text-slate-500 text-xs font-body mt-0.5">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* User avatars */}
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {['bg-brand-600', 'bg-brand-500', 'bg-sky-500', 'bg-indigo-500', 'bg-brand-400'].map((bg, i) => (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded-full ${bg} border-2 border-dark-900`}
                      />
                    ))}
                  </div>
                  <div className="text-right">
                    <p className="font-display font-semibold text-white text-sm">2,400+ Users</p>
                    <div className="flex items-center gap-1 justify-end mt-0.5">
                      {Array(5).fill(0).map((_, i) => (
                        <TbStar key={i} className="text-yellow-400 text-xs fill-yellow-400" />
                      ))}
                      <span className="text-slate-400 text-xs ml-1">4.9/5</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating users badge */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-5 -left-5 glass-blue rounded-xl px-4 py-2.5 flex items-center gap-2"
            >
              <TbUsers className="text-brand-400 text-sm" />
              <span className="text-white font-display font-semibold text-sm">Active Now</span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
