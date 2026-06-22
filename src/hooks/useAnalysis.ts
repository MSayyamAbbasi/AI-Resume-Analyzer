import { useState, useCallback } from 'react';
import { AnalysisFormState, UseAnalysisReturn } from '../types';
import { MOCK_ANALYSIS_RESULT } from '../data';

const initialState: AnalysisFormState = {
  jobDescription: '',
  resume: {
    file: null,
    fileName: '',
    fileSize: '',
    isUploaded: false,
  },
  isAnalyzing: false,
  isComplete: false,
  result: null,
  error: null,
};

/**
 * useAnalysis — manages the resume analysis workflow.
 *
 * Currently uses mock data. Future integration points:
 * - Replace `simulateAnalysis` with actual API calls to Flask/FastAPI
 * - Add file parsing via PDF.js or server-side endpoint
 * - Integrate with LangChain / OpenAI for real NLP analysis
 */
export function useAnalysis(): UseAnalysisReturn {
  const [state, setState] = useState<AnalysisFormState>(initialState);

  const handleJobDescriptionChange = useCallback((value: string) => {
    setState((prev) => ({ ...prev, jobDescription: value, error: null }));
  }, []);

  const handleFileUpload = useCallback((file: File) => {
    const sizeKB = file.size / 1024;
    const fileSize =
      sizeKB > 1024
        ? `${(sizeKB / 1024).toFixed(1)} MB`
        : `${sizeKB.toFixed(0)} KB`;

    setState((prev) => ({
      ...prev,
      resume: {
        file,
        fileName: file.name,
        fileSize,
        isUploaded: true,
      },
      error: null,
    }));
  }, []);

  const handleAnalyze = useCallback(async () => {
    const { jobDescription, resume } = state;

    if (!jobDescription.trim()) {
      setState((prev) => ({
        ...prev,
        error: 'Please paste a job description before analyzing.',
      }));
      return;
    }

    if (!resume.isUploaded) {
      setState((prev) => ({
        ...prev,
        error: 'Please upload your resume PDF.',
      }));
      return;
    }

    setState((prev) => ({ ...prev, isAnalyzing: true, error: null }));

    try {
      // ─────────────────────────────────────────────────────
      // TODO: Replace with real API integration
      // const formData = new FormData();
      // formData.append('jobDescription', jobDescription);
      // formData.append('resume', resume.file!);
      // const response = await fetch('/api/analyze', { method: 'POST', body: formData });
      // const result = await response.json();
      // ─────────────────────────────────────────────────────
      await new Promise((resolve) => setTimeout(resolve, 2800)); // simulate latency

      setState((prev) => ({
        ...prev,
        isAnalyzing: false,
        isComplete: true,
        result: MOCK_ANALYSIS_RESULT,
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        isAnalyzing: false,
        error: 'Analysis failed. Please try again.',
      }));
    }
  }, [state]);

  const handleReset = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    state,
    handleJobDescriptionChange,
    handleFileUpload,
    handleAnalyze,
    handleReset,
  };
}
