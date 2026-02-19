
export interface AnalysisBreakdown {
  keywords: number;
  structure: number;
  skills: number;
  formatting: number;
  impact: number;
}

export interface AnalysisResult {
  score: number;
  breakdown: AnalysisBreakdown;
  strengths: string[];
  missingSkills: string[];
  formattingIssues: string[];
  suggestions: string[];
  verdict: 'Shortlisted' | 'Needs Improvement';
  summary: string;
}

export interface ResumeFile {
  file: File;
  preview: string;
}
