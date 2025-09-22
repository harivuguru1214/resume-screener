
export interface ResumeData {
  fileName: string;
  content: string;
}

export interface SkillMatch {
  skill: string;
  mentioned: boolean;
  reasoning: string;
}

export interface ScreeningResult {
  fileName: string;
  candidateName: string;
  matchScore: number; // Percentage 0-100
  summary: string;
  strengths: string[];
  weaknesses: string[];
  skillAnalysis: SkillMatch[];
}

export interface JobDescription {
  title: string;
  description: string;
}
