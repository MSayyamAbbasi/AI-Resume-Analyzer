// ============================================================
// Core Domain Types
// ============================================================

export interface AnalysisResult {
  matchScore: number;
  missingSkills: Skill[];
  presentSkills: Skill[];
  recommendations: LearningRecommendation[];
  suggestedProjects: SuggestedProject[];
  atsScore: number;
  summary: string;
}

export interface Skill {
  name: string;
  category: SkillCategory;
  priority: 'high' | 'medium' | 'low';
  relevanceScore?: number;
}

export type SkillCategory =
  | 'technical'
  | 'framework'
  | 'language'
  | 'tool'
  | 'soft'
  | 'domain';

export interface LearningRecommendation {
  id: string;
  title: string;
  platform: string;
  url: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  skillsCovered: string[];
}

export interface SuggestedProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  estimatedTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  skillsGained: string[];
}

// ============================================================
// UI Component Types
// ============================================================

export interface Feature {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  gradient: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatCard {
  value: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

export interface NavLink {
  label: string;
  href: string;
}

// ============================================================
// Form / Upload Types
// ============================================================

export interface ResumeUploadState {
  file: File | null;
  fileName: string;
  fileSize: string;
  isUploaded: boolean;
}

export interface AnalysisFormState {
  jobDescription: string;
  resume: ResumeUploadState;
  isAnalyzing: boolean;
  isComplete: boolean;
  result: AnalysisResult | null;
  error: string | null;
}

// ============================================================
// API Types (Future Backend Integration)
// ============================================================

export interface APIRequest {
  jobDescription: string;
  resumeBase64?: string;
  resumeFileName?: string;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ============================================================
// Hook Types
// ============================================================

export interface UseAnalysisReturn {
  state: AnalysisFormState;
  handleJobDescriptionChange: (value: string) => void;
  handleFileUpload: (file: File) => void;
  handleAnalyze: () => Promise<void>;
  handleReset: () => void;
}
