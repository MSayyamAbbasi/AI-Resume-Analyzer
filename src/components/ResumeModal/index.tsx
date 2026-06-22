import { useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TbX,
  TbUpload,
  TbFileText,
  TbBrain,
  TbSparkles,
  TbCheck,
  TbAlertCircle,
  TbLoader2,
  TbTargetArrow,
  TbBulb,
  TbCode,
  TbExternalLink,
  TbRefresh,
  TbShield,
} from 'react-icons/tb';
import { useAnalysis } from '../../hooks/useAnalysis';
import { AnalysisResult, Skill } from '../../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { state, handleJobDescriptionChange, handleFileUpload, handleAnalyze, handleReset } =
    useAnalysis();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'application/pdf' || file.name.endsWith('.docx'))) {
      handleFileUpload(file);
    }
  }, [handleFileUpload]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };

  const handleClose = () => {
    onClose();
    setTimeout(handleReset, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.34, 1.2, 0.64, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Analyze Resume"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl glass-dark border border-white/8 shadow-2xl pointer-events-auto"
              style={{ boxShadow: '0 0 80px rgba(37,99,235,0.2), 0 40px 80px rgba(0,0,0,0.6)' }}
            >
              {/* Header */}
              <div className="sticky top-0 z-10 glass-dark border-b border-white/5 px-7 py-5 flex items-center justify-between rounded-t-3xl">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center glow-blue-sm">
                    <TbBrain className="text-white text-lg" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-white text-lg">
                      {state.isComplete ? 'Analysis Complete' : 'Analyze Your Resume'}
                    </h2>
                    <p className="text-slate-500 text-xs font-body">
                      {state.isComplete
                        ? 'Your AI-powered career insights are ready'
                        : 'Powered by NLP & Machine Learning'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                >
                  <TbX />
                </button>
              </div>

              <div className="p-7">
                {/* ─── FORM STATE ─── */}
                {!state.isComplete && !state.isAnalyzing && (
                  <ModalForm
                    state={state}
                    fileInputRef={fileInputRef}
                    dropZoneRef={dropZoneRef}
                    onJobDescChange={handleJobDescriptionChange}
                    onDrop={handleDrop}
                    onFileChange={handleFileChange}
                    onAnalyze={handleAnalyze}
                  />
                )}

                {/* ─── ANALYZING STATE ─── */}
                {state.isAnalyzing && <AnalyzingView />}

                {/* ─── RESULTS STATE ─── */}
                {state.isComplete && state.result && (
                  <ResultsView result={state.result} onReset={() => { handleReset(); }} />
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Form Component ────────────────────────────────────────────

interface ModalFormProps {
  state: ReturnType<typeof useAnalysis>['state'];
  fileInputRef: React.RefObject<HTMLInputElement>;
  dropZoneRef: React.RefObject<HTMLDivElement>;
  onJobDescChange: (v: string) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAnalyze: () => void;
}

function ModalForm({ state, fileInputRef, dropZoneRef, onJobDescChange, onDrop, onFileChange, onAnalyze }: ModalFormProps) {
  return (
    <div className="space-y-6">
      {/* Job Description */}
      <div>
        <label className="block font-display font-semibold text-white text-sm mb-2.5">
          Job Description
          <span className="ml-2 text-brand-400 font-normal">*</span>
        </label>
        <textarea
          value={state.jobDescription}
          onChange={(e) => onJobDescChange(e.target.value)}
          placeholder="Paste the full job description or internship requirements here..."
          rows={6}
          className="w-full glass rounded-xl px-4 py-3.5 text-sm font-body text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-600/40 border border-transparent transition-colors resize-none"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        />
        <p className="text-slate-600 text-xs mt-1.5 font-body">
          {state.jobDescription.length} characters
        </p>
      </div>

      {/* Resume Upload */}
      <div>
        <label className="block font-display font-semibold text-white text-sm mb-2.5">
          Resume PDF
          <span className="ml-2 text-brand-400 font-normal">*</span>
        </label>

        {!state.resume.isUploaded ? (
          <div
            ref={dropZoneRef}
            onDrop={onDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="glass rounded-xl p-8 border-2 border-dashed border-white/10 hover:border-brand-600/40 transition-colors cursor-pointer group text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-600/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <TbUpload className="text-brand-400 text-2xl" />
            </div>
            <p className="font-display font-semibold text-white text-sm mb-1">
              Drop your resume here
            </p>
            <p className="font-body text-slate-500 text-xs">
              or click to browse — PDF or DOCX, max 5MB
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx"
              onChange={onFileChange}
              className="hidden"
              aria-label="Upload resume file"
            />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-blue rounded-xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-600/30 flex items-center justify-center">
                <TbFileText className="text-brand-400 text-xl" />
              </div>
              <div>
                <p className="font-display font-semibold text-white text-sm">{state.resume.fileName}</p>
                <p className="text-slate-500 text-xs font-body">{state.resume.fileSize}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                <TbCheck className="text-green-400 text-xs" />
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-slate-500 hover:text-brand-400 transition-colors text-xs font-body"
              >
                Change
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.docx"
                onChange={onFileChange}
                className="hidden"
                aria-label="Change resume file"
              />
            </div>
          </motion.div>
        )}
      </div>

      {/* Error */}
      {state.error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20"
        >
          <TbAlertCircle className="text-red-400 text-base flex-shrink-0" />
          <p className="text-red-300 text-sm font-body">{state.error}</p>
        </motion.div>
      )}

      {/* CTA */}
      <button
        onClick={onAnalyze}
        disabled={!state.jobDescription.trim() || !state.resume.isUploaded}
        className="w-full btn-primary flex items-center justify-center gap-2.5 py-4 text-base disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
      >
        <TbSparkles className="text-lg" />
        Analyze Resume
      </button>

      <div className="flex items-center justify-center gap-1.5 text-slate-600 text-xs font-body">
        <TbShield className="text-sm" />
        Your data is encrypted and never stored
      </div>
    </div>
  );
}

// ─── Analyzing View ────────────────────────────────────────────

function AnalyzingView() {
  const steps = [
    'Parsing resume content...',
    'Extracting skills & keywords...',
    'Analyzing job requirements...',
    'Computing match score...',
    'Generating recommendations...',
  ];

  return (
    <div className="py-8 text-center space-y-8">
      {/* Spinner ring */}
      <div className="relative w-28 h-28 mx-auto">
        <div className="absolute inset-0 rounded-full border-4 border-white/5" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-500 border-r-brand-400"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <TbBrain className="text-brand-400 text-4xl" />
        </div>
        {/* Pulse ring */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full border-2 border-brand-500/20"
        />
      </div>

      <div>
        <h3 className="font-display font-bold text-white text-xl mb-2">
          AI Analysis in Progress
        </h3>
        <p className="font-body text-slate-500 text-sm">
          Our NLP engine is processing your documents...
        </p>
      </div>

      {/* Animated steps */}
      <div className="space-y-2.5 text-left max-w-xs mx-auto">
        {steps.map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.45, duration: 0.4 }}
            className="flex items-center gap-2.5 text-sm font-body"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.45 + 0.2 }}
            >
              <TbLoader2 className="text-brand-400 animate-spin text-base" />
            </motion.div>
            <span className="text-slate-400">{step}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Results View ──────────────────────────────────────────────

function ResultsView({ result, onReset }: { result: AnalysisResult; onReset: () => void }) {
  const scoreColor =
    result.matchScore >= 80 ? '#22C55E' : result.matchScore >= 60 ? '#3B82F6' : '#EAB308';

  const priorityColors = { high: '#EF4444', medium: '#F59E0B', low: '#6B7280' };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Score row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-blue rounded-2xl p-5 text-center">
          <p className="text-slate-400 text-xs font-body mb-2">Match Score</p>
          <motion.p
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="font-display font-extrabold text-5xl"
            style={{ color: scoreColor }}
          >
            {result.matchScore}
            <span className="text-2xl">%</span>
          </motion.p>
          <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${result.matchScore}%` }}
              transition={{ delay: 0.5, duration: 1.2, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${scoreColor}88, ${scoreColor})` }}
            />
          </div>
        </div>
        <div className="glass rounded-2xl p-5 text-center">
          <p className="text-slate-400 text-xs font-body mb-2">ATS Score</p>
          <motion.p
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
            className="font-display font-extrabold text-5xl text-white"
          >
            {result.atsScore}
            <span className="text-2xl text-brand-400">%</span>
          </motion.p>
          <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${result.atsScore}%` }}
              transition={{ delay: 0.6, duration: 1.2, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400"
            />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="glass rounded-xl p-4 flex gap-3">
        <TbBulb className="text-brand-400 text-xl flex-shrink-0 mt-0.5" />
        <p className="font-body text-slate-300 text-sm leading-relaxed">{result.summary}</p>
      </div>

      {/* Skills */}
      <div className="grid grid-cols-2 gap-4">
        <SkillSection title="Present Skills" skills={result.presentSkills} type="present" priorityColors={priorityColors} />
        <SkillSection title="Missing Skills" skills={result.missingSkills} type="missing" priorityColors={priorityColors} />
      </div>

      {/* Recommended Courses */}
      <div>
        <h4 className="font-display font-bold text-white text-sm mb-3 flex items-center gap-2">
          <TbBulb className="text-brand-400" /> Learning Roadmap
        </h4>
        <div className="space-y-2.5">
          {result.recommendations.map((rec, i) => (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-3.5 flex items-center justify-between"
            >
              <div>
                <p className="font-display font-semibold text-white text-sm">{rec.title}</p>
                <p className="text-slate-500 text-xs font-body mt-0.5">
                  {rec.platform} · {rec.duration} · {rec.difficulty}
                </p>
              </div>
              <a
                href={rec.url}
                aria-label={`View ${rec.title}`}
                className="w-8 h-8 rounded-lg glass-blue flex items-center justify-center text-brand-400 hover:scale-110 transition-transform"
              >
                <TbExternalLink className="text-sm" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Suggested Projects */}
      <div>
        <h4 className="font-display font-bold text-white text-sm mb-3 flex items-center gap-2">
          <TbCode className="text-brand-400" /> Suggested Projects
        </h4>
        <div className="space-y-2.5">
          {result.suggestedProjects.map((proj, i) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="font-display font-semibold text-white text-sm">{proj.title}</p>
                <span className="text-slate-500 text-xs font-body flex-shrink-0">{proj.estimatedTime}</span>
              </div>
              <p className="text-slate-400 text-xs font-body leading-relaxed mb-3">{proj.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {proj.technologies.map((tech) => (
                  <span key={tech} className="px-2 py-0.5 rounded-full bg-brand-600/20 text-brand-300 text-[10px] font-display font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={onReset}
        className="w-full btn-ghost flex items-center justify-center gap-2 text-sm py-3"
      >
        <TbRefresh />
        Analyze Another Resume
      </button>
    </motion.div>
  );
}

function SkillSection({
  title,
  skills,
  type,
  priorityColors,
}: {
  title: string;
  skills: Skill[];
  type: 'present' | 'missing';
  priorityColors: Record<string, string>;
}) {
  return (
    <div className="glass rounded-xl p-4">
      <h4 className="font-display font-bold text-white text-xs mb-3 flex items-center gap-1.5">
        <span
          className="w-2 h-2 rounded-full"
          style={{ background: type === 'present' ? '#22C55E' : '#EF4444' }}
        />
        {title}
      </h4>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <span
            key={skill.name}
            className="px-2.5 py-1 rounded-lg text-xs font-display font-medium"
            style={{
              background: type === 'present'
                ? 'rgba(34,197,94,0.1)'
                : `rgba(${priorityColors[skill.priority] === '#EF4444' ? '239,68,68' : priorityColors[skill.priority] === '#F59E0B' ? '245,158,11' : '107,114,128'},0.1)`,
              color: type === 'present'
                ? '#22C55E'
                : priorityColors[skill.priority],
              border: `1px solid ${type === 'present' ? 'rgba(34,197,94,0.2)' : `rgba(${priorityColors[skill.priority] === '#EF4444' ? '239,68,68' : priorityColors[skill.priority] === '#F59E0B' ? '245,158,11' : '107,114,128'},0.2)`}`,
            }}
          >
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
