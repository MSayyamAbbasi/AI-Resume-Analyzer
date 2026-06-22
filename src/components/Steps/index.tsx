import { motion } from 'framer-motion';
import {
  TbClipboardText,
  TbUpload,
  TbBrain,
  TbReportAnalytics,
  TbArrowRight,
  TbCheck,
} from 'react-icons/tb';
import { SectionTitle } from '../SectionTitle';
import { HOW_IT_WORKS_STEPS } from '../../data';

const STEP_ICONS = [
  <TbClipboardText className="text-2xl" />,
  <TbUpload className="text-2xl" />,
  <TbBrain className="text-2xl" />,
  <TbReportAnalytics className="text-2xl" />,
];

export function Steps() {
  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-dark-800/30" />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-brand-600/8 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Process"
          title="How It"
          highlight="Works"
          subtitle="Four simple steps from resume upload to actionable career insights."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT: Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-brand-600 via-brand-400/50 to-transparent" />

            <div className="space-y-8">
              {HOW_IT_WORKS_STEPS.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: i * 0.15, duration: 0.6 }}
                  className="flex gap-5 group"
                >
                  {/* Step number / icon */}
                  <div className="relative flex-shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center text-white font-display font-bold text-sm shadow-lg glow-blue-sm z-10 relative"
                    >
                      {step.id}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="glass rounded-2xl p-5 flex-1 group-hover:border-brand-600/30 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-brand-400">{STEP_ICONS[i]}</span>
                      <h4 className="font-display font-bold text-white">{step.title}</h4>
                    </div>
                    <p className="font-body text-slate-400 text-sm leading-relaxed">
                      {step.description}
                    </p>

                    {i < HOW_IT_WORKS_STEPS.length - 1 && (
                      <div className="flex items-center gap-1 mt-3 text-brand-400/60 text-xs font-body">
                        <span>Continue to step {step.id + 1}</span>
                        <TbArrowRight className="text-xs" />
                      </div>
                    )}
                    {i === HOW_IT_WORKS_STEPS.length - 1 && (
                      <div className="flex items-center gap-1.5 mt-3 text-green-400 text-xs font-body">
                        <TbCheck />
                        <span>Analysis complete — results ready!</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: Workflow visualization */}
          <div className="relative h-[480px] hidden lg:block">
            {/* Center orb */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-brand-600/20 blur-[40px]" />
            </div>

            {/* Central AI node */}
            <motion.div
              animate={{ scale: [1, 1.05, 1], rotate: [0, 3, 0, -3, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-2xl glass-blue flex flex-col items-center justify-center gap-1 z-10"
            >
              <TbBrain className="text-brand-400 text-3xl" />
              <span className="text-white font-display font-bold text-xs">AI Engine</span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </motion.div>

            {/* Corner cards */}
            {[
              {
                icon: <TbClipboardText className="text-xl text-brand-400" />,
                label: 'Job Description',
                pos: 'top-4 left-4',
                delay: 0,
              },
              {
                icon: <TbUpload className="text-xl text-brand-300" />,
                label: 'Resume PDF',
                pos: 'top-4 right-4',
                delay: 0.5,
              },
              {
                icon: <TbReportAnalytics className="text-xl text-sky-400" />,
                label: 'Match Report',
                pos: 'bottom-4 left-4',
                delay: 1,
              },
              {
                icon: <TbCheck className="text-xl text-green-400" />,
                label: 'Action Plan',
                pos: 'bottom-4 right-4',
                delay: 1.5,
              },
            ].map((card) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: card.delay, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className={`absolute ${card.pos} glass rounded-xl p-4 flex flex-col items-center gap-2 w-32`}
              >
                {card.icon}
                <span className="text-white font-display font-semibold text-xs text-center">{card.label}</span>
              </motion.div>
            ))}

            {/* Animated connection lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 480">
              {[
                { x1: 80, y1: 80, x2: 200, y2: 220 },
                { x1: 320, y1: 80, x2: 200, y2: 220 },
                { x1: 80, y1: 400, x2: 200, y2: 260 },
                { x1: 320, y1: 400, x2: 200, y2: 260 },
              ].map((line, i) => (
                <motion.line
                  key={i}
                  x1={line.x1} y1={line.y1}
                  x2={line.x2} y2={line.y2}
                  stroke="#3B82F6"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.2, duration: 0.8 }}
                />
              ))}

              {/* Animated dots on lines */}
              {[0, 1, 2, 3].map((i) => (
                <motion.circle
                  key={`dot-${i}`}
                  r="3"
                  fill="#60A5FA"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    cx: [
                      [80, 320, 80, 320][i],
                      [200, 200, 200, 200][i],
                    ],
                    cy: [
                      [80, 80, 400, 400][i],
                      [220, 220, 260, 260][i],
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.5 + 1,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </svg>

            {/* Score display in center-bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-16 left-1/2 -translate-x-1/2 glass-blue rounded-xl px-5 py-2.5 flex items-center gap-3"
            >
              <div className="text-center">
                <p className="text-slate-400 text-[10px] font-body">Match Score</p>
                <p className="font-display font-extrabold text-xl text-gradient">73%</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <p className="text-slate-400 text-[10px] font-body">ATS Score</p>
                <p className="font-display font-extrabold text-xl text-white">81%</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
