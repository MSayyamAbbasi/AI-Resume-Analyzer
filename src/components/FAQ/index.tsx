import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TbChevronDown } from 'react-icons/tb';
import { SectionTitle } from '../SectionTitle';
import { FAQ_ITEMS } from '../../data';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  return (
    <section id="faq" className="section-padding relative">
      <div className="absolute inset-0 bg-dark-900/60" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-3xl mx-auto">
        <SectionTitle
          eyebrow="FAQ"
          title="Common"
          highlight="Questions"
          subtitle="Everything you need to know about AI Resume Matcher."
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                openId === item.id
                  ? 'glass-blue border-brand-600/30'
                  : 'glass border-white/5 hover:border-white/10'
              }`}
            >
              <button
                aria-expanded={openId === item.id}
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display font-semibold text-white text-base">
                  {item.question}
                </span>
                <motion.span
                  animate={{ rotate: openId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-300 ${
                    openId === item.id ? 'bg-brand-600 text-white' : 'bg-white/5 text-slate-400'
                  }`}
                >
                  <TbChevronDown className="text-sm" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <div className="px-6 pb-5">
                      <div className="h-px bg-white/5 mb-4" />
                      <p className="font-body text-slate-400 text-sm leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
