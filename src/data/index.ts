import { FAQItem, Feature, AnalysisResult, Step, StatCard, NavLink } from '../types';

// ============================================================
// Navigation
// ============================================================

export const NAV_LINKS: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

// ============================================================
// FAQ Data
// ============================================================

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is AI Resume Matcher?',
    answer:
      'AI Resume Matcher is an intelligent platform that analyzes your resume against any job description using advanced NLP and machine learning. It provides a detailed match score, identifies skill gaps, and generates personalized learning roadmaps and project recommendations to help you land your target role.',
  },
  {
    id: 'faq-2',
    question: 'How does resume scoring work?',
    answer:
      'Our AI engine parses both your resume and the job description, extracts skills, keywords, experience requirements, and qualifications, then computes a comprehensive match score using semantic similarity and weighted skill matching algorithms. The score reflects how closely your profile aligns with the role requirements.',
  },
  {
    id: 'faq-3',
    question: 'Can I upload PDF resumes?',
    answer:
      'Yes! We support PDF resume uploads. Our document parser extracts text, formatting context, and structured data from your PDF. We also support DOCX format. For best results, use a clean, ATS-friendly resume layout without complex graphics or tables.',
  },
  {
    id: 'faq-4',
    question: 'How are missing skills identified?',
    answer:
      'Our NLP model maps required skills from the job description to your resume\'s skill inventory. Skills not present or insufficiently demonstrated are flagged as missing. Each missing skill is ranked by priority based on how frequently it appears in the job description and its importance to the role.',
  },
  {
    id: 'faq-5',
    question: 'Will AI suggest projects to build?',
    answer:
      'Absolutely. After analyzing your skill gaps, our recommendation engine suggests specific portfolio projects you can build to demonstrate the missing competencies. Each project suggestion includes a tech stack, estimated completion time, and the skills it will help you gain.',
  },
  {
    id: 'faq-6',
    question: 'Is my resume data secure?',
    answer:
      'Security and privacy are our top priorities. Your resume data is encrypted in transit using TLS 1.3 and never stored permanently on our servers after analysis. We do not share or sell your data to third parties. Future enterprise features will include on-premise deployment options.',
  },
];

// ============================================================
// Steps Data
// ============================================================

export const HOW_IT_WORKS_STEPS: Step[] = [
  {
    id: 1,
    title: 'Paste Job Description',
    description:
      'Copy and paste the job description or internship listing directly into the text area. Our AI handles any format — LinkedIn, Indeed, company careers pages.',
    icon: null,
    color: '#3B82F6',
  },
  {
    id: 2,
    title: 'Upload Your Resume',
    description:
      'Drag and drop your resume PDF or DOCX file. Our parser extracts all relevant information including skills, experience, education, and certifications.',
    icon: null,
    color: '#60A5FA',
  },
  {
    id: 3,
    title: 'AI Analysis Engine',
    description:
      'Our NLP pipeline performs semantic matching, skill gap analysis, ATS scoring, and keyword extraction across both documents simultaneously.',
    icon: null,
    color: '#93C5FD',
  },
  {
    id: 4,
    title: 'Receive Deep Insights',
    description:
      'Get your match score, missing skills list, curated learning resources, project ideas, and ATS optimization tips — all in one comprehensive report.',
    icon: null,
    color: '#BFDBFE',
  },
];

// ============================================================
// Stats Data
// ============================================================

export const STATS: StatCard[] = [
  {
    value: '95%',
    label: 'Match Accuracy',
    icon: null,
    color: '#3B82F6',
  },
  {
    value: '5K+',
    label: 'Resume Analyses',
    icon: null,
    color: '#60A5FA',
  },
  {
    value: '100+',
    label: 'Skill Recommendations',
    icon: null,
    color: '#93C5FD',
  },
  {
    value: '4.9★',
    label: 'User Rating',
    icon: null,
    color: '#BFDBFE',
  },
];

// ============================================================
// Mock Analysis Result
// ============================================================

export const MOCK_ANALYSIS_RESULT: AnalysisResult = {
  matchScore: 73,
  atsScore: 81,
  summary:
    'Your resume shows strong foundational skills with notable gaps in cloud infrastructure and ML frameworks required for this role.',
  presentSkills: [
    { name: 'React', category: 'framework', priority: 'high' },
    { name: 'TypeScript', category: 'language', priority: 'high' },
    { name: 'Node.js', category: 'framework', priority: 'high' },
    { name: 'REST APIs', category: 'technical', priority: 'medium' },
    { name: 'Git', category: 'tool', priority: 'medium' },
    { name: 'SQL', category: 'language', priority: 'medium' },
  ],
  missingSkills: [
    { name: 'Python', category: 'language', priority: 'high' },
    { name: 'TensorFlow', category: 'framework', priority: 'high' },
    { name: 'AWS', category: 'tool', priority: 'high' },
    { name: 'Docker', category: 'tool', priority: 'medium' },
    { name: 'Kubernetes', category: 'tool', priority: 'medium' },
    { name: 'FastAPI', category: 'framework', priority: 'low' },
  ],
  recommendations: [
    {
      id: 'rec-1',
      title: 'Python for Machine Learning',
      platform: 'Coursera',
      url: '#',
      duration: '4 weeks',
      difficulty: 'intermediate',
      skillsCovered: ['Python', 'NumPy', 'Pandas'],
    },
    {
      id: 'rec-2',
      title: 'AWS Solutions Architect',
      platform: 'AWS Academy',
      url: '#',
      duration: '8 weeks',
      difficulty: 'intermediate',
      skillsCovered: ['AWS', 'Cloud Architecture', 'S3', 'EC2'],
    },
    {
      id: 'rec-3',
      title: 'Deep Learning Specialization',
      platform: 'deeplearning.ai',
      url: '#',
      duration: '12 weeks',
      difficulty: 'advanced',
      skillsCovered: ['TensorFlow', 'Neural Networks', 'CNNs'],
    },
  ],
  suggestedProjects: [
    {
      id: 'proj-1',
      title: 'ML-Powered Image Classifier',
      description:
        'Build and deploy a CNN image classifier using TensorFlow and FastAPI, hosted on AWS Lambda.',
      technologies: ['Python', 'TensorFlow', 'FastAPI', 'AWS Lambda'],
      estimatedTime: '2-3 weeks',
      difficulty: 'intermediate',
      skillsGained: ['Python', 'TensorFlow', 'FastAPI', 'AWS'],
    },
    {
      id: 'proj-2',
      title: 'Dockerized Microservices App',
      description:
        'Containerize your existing Node.js app with Docker and orchestrate with Kubernetes on AWS EKS.',
      technologies: ['Docker', 'Kubernetes', 'AWS EKS', 'Node.js'],
      estimatedTime: '1-2 weeks',
      difficulty: 'intermediate',
      skillsGained: ['Docker', 'Kubernetes', 'AWS'],
    },
  ],
};

// ============================================================
// Feature Cards Data (icons added in component)
// ============================================================

export const FEATURE_DATA: Omit<Feature, 'icon'>[] = [
  {
    id: 'feat-1',
    title: 'Resume Analysis',
    description:
      'Deep NLP parsing extracts every skill, technology, and experience from your resume with precision.',
    color: '#3B82F6',
    gradient: 'from-blue-600/20 to-blue-500/5',
  },
  {
    id: 'feat-2',
    title: 'Job Matching',
    description:
      'Semantic similarity engine maps your profile to job requirements and returns a real-time match score.',
    color: '#60A5FA',
    gradient: 'from-blue-400/20 to-sky-400/5',
  },
  {
    id: 'feat-3',
    title: 'Skill Gap Detection',
    description:
      'Instantly identifies missing skills ranked by priority so you know exactly what to work on first.',
    color: '#93C5FD',
    gradient: 'from-sky-300/20 to-blue-400/5',
  },
  {
    id: 'feat-4',
    title: 'Project Recommendations',
    description:
      'Get curated portfolio project ideas that directly demonstrate the skills your target roles require.',
    color: '#2563EB',
    gradient: 'from-blue-700/20 to-indigo-600/5',
  },
  {
    id: 'feat-5',
    title: 'Learning Roadmap',
    description:
      'Personalized course recommendations from top platforms mapped to your specific skill gaps.',
    color: '#1D4ED8',
    gradient: 'from-indigo-600/20 to-blue-600/5',
  },
  {
    id: 'feat-6',
    title: 'ATS Optimization',
    description:
      'Score your resume against Applicant Tracking Systems and get keyword optimization suggestions.',
    color: '#BFDBFE',
    gradient: 'from-blue-200/20 to-sky-300/5',
  },
];
