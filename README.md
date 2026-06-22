# AI Resume Matcher

A modern, production-ready AI-powered resume analysis platform built with React + Vite + TypeScript + Tailwind CSS + Framer Motion.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar/          # Fixed navigation with mobile menu
│   ├── Hero/            # Two-column hero with animated cards
│   ├── Features/        # 6-card features grid
│   ├── About/           # Stats + benefits section
│   ├── Steps/           # Timeline + workflow visualization
│   ├── FAQ/             # Animated accordion
│   ├── Footer/          # Full footer with newsletter
│   ├── ResumeModal/     # Full analysis modal (form → loading → results)
│   ├── AnimatedBadge/   # Reusable pill badge with animation
│   ├── SectionTitle/    # Consistent section headings
│   └── cards/
│       └── FeatureCard.tsx
│
├── pages/
│   └── Home/            # Main page composition
│
├── hooks/
│   └── useAnalysis.ts   # Analysis workflow state management
│
├── types/
│   └── index.ts         # TypeScript interfaces
│
├── data/
│   └── index.ts         # Mock data + constants
│
└── App.tsx              # Root with modal state
```

## 🔌 Future Backend Integration

The `useAnalysis` hook is the primary integration point:

```typescript
// src/hooks/useAnalysis.ts — replace simulateAnalysis with:
const formData = new FormData();
formData.append('jobDescription', jobDescription);
formData.append('resume', resume.file!);
const response = await fetch('/api/v1/analyze', { method: 'POST', body: formData });
const result: AnalysisResult = await response.json();
```

### Planned Backend Stack
- **FastAPI** — REST endpoint `/api/v1/analyze`
- **LangChain + OpenAI** — Semantic skill matching
- **PyMuPDF / pdfplumber** — Resume PDF parsing
- **spaCy / transformers** — NLP skill extraction
- **TensorFlow / PyTorch** — ML match scoring
- **Redis** — Result caching
- **PostgreSQL** — Analysis history

## 🎨 Design System

- **Display font**: Syne (headings)
- **Body font**: DM Sans (paragraphs)
- **Primary**: `#2563EB` — `#3B82F6` — `#60A5FA`
- **Background**: `#0F172A` — `#111827`
- **Glassmorphism**: `.glass`, `.glass-dark`, `.glass-blue` utility classes
- **Gradients**: `.text-gradient`, `.text-gradient-white`

## 🛡️ TypeScript

All component props, API types, and domain models are typed in `src/types/index.ts`. The `AnalysisResult` interface maps directly to the future FastAPI response schema.
