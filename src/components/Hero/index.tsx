import { motion } from 'framer-motion';
import { HiArrowRight, HiChevronDown } from 'react-icons/hi';
import { TbFileText, TbBrain, TbTargetArrow, TbBriefcase, TbSparkles } from 'react-icons/tb';
import { AnimatedBadge } from '../AnimatedBadge';

interface HeroProps {
  onOpenModal: () => void;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
};

export function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-brand-600/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-brand-400/10 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-32 pt-40 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-7">
            <motion.div variants={itemVariants}>
              <AnimatedBadge color="#60A5FA" delay={0.2}>Powered by AI & NLP</AnimatedBadge>
            </motion.div>

            <motion.h1 variants={itemVariants} className="font-display text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight">
              <span className="text-white">AI Resume</span>
              <br />
              <span className="text-gradient">Matcher</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="font-body text-slate-400 text-lg md:text-xl leading-relaxed max-w-lg">
              Analyze your resume against any job description and discover your match score, missing skills, learning roadmap, and project recommendations powered by AI.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <button onClick={onOpenModal} className="btn-primary group flex items-center gap-2.5 text-base">
                <TbSparkles className="text-lg" />
                Try Now — It's Free
                <HiArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <a href="#how-it-works" className="btn-ghost text-base">
                Learn More <HiChevronDown className="inline ml-2 text-sm" />
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-5 pt-3">
              <div className="flex -space-x-2">
                {['bg-brand-600', 'bg-brand-500', 'bg-brand-400', 'bg-sky-400'].map((bg, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${bg} border-2 border-dark-900 flex items-center justify-center text-white text-xs font-display font-bold`}>
                    {['A', 'S', 'M', 'R'][i]}
                  </div>
                ))}
              </div>
              <p className="text-slate-400 text-sm font-body">
                <span className="text-white font-medium">2,400+ professionals</span> improved their resume this month
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT — Illustration */}
          <div className="relative h-[520px] hidden lg:flex items-center justify-center">
            <div className="absolute w-72 h-72 rounded-full bg-brand-600/20 blur-[60px]" />

            {/* Main resume card — centered */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute glass rounded-2xl p-5 w-64 shadow-2xl"
              style={{ top: 'calc(50% - 40px)', left: '50%', transform: 'translate(-50%, -50%)' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-600/30 flex items-center justify-center">
                  <TbFileText className="text-brand-400 text-xl" />
                </div>
                <div>
                  <p className="text-white font-display font-semibold text-sm">resume_v3.pdf</p>
                  <p className="text-slate-500 text-xs">Uploaded • 156 KB</p>
                </div>
              </div>
              <div className="space-y-2">
                {['React, TypeScript, Node', 'REST APIs, SQL, Git', '2 yrs frontend dev'].map((_, i) => (
                  <div key={i} className="h-2 rounded-full bg-brand-600/30" style={{ width: `${85 - i * 15}%` }} />
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex justify-between text-xs text-slate-500">
                <span>Skills detected</span>
                <span className="text-brand-400 font-medium">12 skills</span>
              </div>
            </motion.div>

            {/* Match Score card */}
            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute glass-blue rounded-2xl p-4 w-44 shadow-xl"
              style={{ top: '12%', right: '8%' }}
            >
              <p className="text-slate-400 text-xs font-body mb-2">Match Score</p>
              <div className="flex items-end gap-1">
                <span className="font-display font-extrabold text-4xl text-gradient">73</span>
                <span className="text-brand-400 font-display font-bold text-lg mb-1">%</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '73%' }}
                  transition={{ delay: 1.2, duration: 1.5, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400"
                />
              </div>
              <p className="text-xs text-slate-500 mt-1.5">Good match</p>
            </motion.div>

            {/* AI Analysis card */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute glass rounded-2xl p-4 w-52 shadow-xl"
              style={{ bottom: '10%', left: '5%' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <TbBrain className="text-brand-400 text-lg" />
                <p className="text-white font-display font-semibold text-sm">AI Analysis</p>
                <span className="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="space-y-2">
                {[
                  { label: 'Skills match', val: '68%', color: '#3B82F6' },
                  { label: 'ATS score', val: '81%', color: '#60A5FA' },
                  { label: 'Keyword density', val: '74%', color: '#93C5FD' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between text-xs">
                    <span className="text-slate-400">{item.label}</span>
                    <span className="font-medium" style={{ color: item.color }}>{item.val}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Job Description card */}
            <motion.div
              animate={{ y: [6, -6, 6] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute glass rounded-xl p-3.5 w-48 shadow-xl"
              style={{ top: '18%', left: '0%' }}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <TbBriefcase className="text-brand-300 text-base" />
                <p className="text-white font-display font-semibold text-xs">Job Description</p>
              </div>
              <div className="space-y-1.5">
                {[90, 70, 80, 55].map((w, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {['Python', 'AWS', 'ML'].map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded-full bg-brand-600/30 text-brand-300 text-[10px] font-display font-medium">{tag}</span>
                ))}
              </div>
            </motion.div>

            {/* Floating badges */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: 'spring', stiffness: 200 }}
              className="absolute glass px-3 py-1.5 rounded-full flex items-center gap-1.5"
              style={{ top: '5%', left: '38%' }}
            >
              <TbTargetArrow className="text-brand-400 text-sm" />
              <span className="text-xs font-display font-semibold text-white">73% Match</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3, type: 'spring', stiffness: 200 }}
              className="absolute glass-blue px-3 py-1.5 rounded-full flex items-center gap-1.5"
              style={{ bottom: '5%', right: '5%' }}
            >
              <TbBrain className="text-brand-400 text-sm" />
              <span className="text-xs font-display font-semibold text-white">AI Powered</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6, type: 'spring', stiffness: 200 }}
              className="absolute glass px-3 py-1.5 rounded-full flex items-center gap-1.5"
              style={{ top: '38%', right: '2%' }}
            >
              <TbFileText className="text-brand-300 text-sm" />
              <span className="text-xs font-display font-semibold text-white">PDF Ready</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-slate-600 text-xs font-body tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-brand-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
