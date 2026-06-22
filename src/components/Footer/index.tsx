import { motion } from 'framer-motion';
import {
  TbBrandGithub,
  TbBrandTwitter,
  TbBrandLinkedin,
  TbBrain,
  TbMail,
  TbArrowRight,
} from 'react-icons/tb';

const FOOTER_LINKS = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#' },
    { label: 'Changelog', href: '#' },
  ],
  company: [
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  resources: [
    { label: 'FAQs', href: '#faq' },
    { label: 'API Docs', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

const SOCIALS = [
  { icon: <TbBrandGithub />, href: '#', label: 'GitHub' },
  { icon: <TbBrandTwitter />, href: '#', label: 'Twitter' },
  { icon: <TbBrandLinkedin />, href: '#', label: 'LinkedIn' },
  { icon: <TbMail />, href: '#', label: 'Email' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-dark-900" />
      <div className="absolute top-0 left-1/3 w-[400px] h-[200px] rounded-full bg-brand-600/5 blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center glow-blue-sm">
                <TbBrain className="text-white text-xl" />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                AI<span className="text-brand-400">Resume</span> Matcher
              </span>
            </a>
            <p className="font-body text-slate-500 text-sm leading-relaxed max-w-xs mb-6">
              The intelligent resume analysis platform built for modern job seekers. Powered by AI, NLP, and machine learning.
            </p>

            {/* Newsletter */}
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 glass rounded-xl px-4 py-2.5 text-sm font-body text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-600/50 border border-transparent transition-colors"
              />
              <button className="btn-primary text-sm py-2.5 px-4 flex items-center gap-1.5">
                <TbArrowRight />
              </button>
            </div>
            <p className="text-slate-600 text-xs font-body mt-2">
              Get AI career tips. No spam.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-display font-semibold text-white text-sm mb-4 capitalize">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-slate-500 text-sm hover:text-brand-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-slate-600 text-sm">
            © 2026 AI Resume Matcher. All Rights Reserved.
          </p>

          <div className="flex items-center gap-2">
            {SOCIALS.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                whileHover={{ y: -2, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 400 }}
                className="w-9 h-9 glass rounded-xl flex items-center justify-center text-slate-500 hover:text-brand-400 hover:border-brand-600/30 transition-colors duration-200 text-lg"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
