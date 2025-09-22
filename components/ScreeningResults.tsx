
import React from 'react';
import type { ScreeningResult } from '../types';
import { CandidateCard } from './CandidateCard';

interface ScreeningResultsProps {
  results: ScreeningResult[];
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
        <h3 className="text-xl font-semibold text-slate-300">AI is Analyzing...</h3>
        <p className="text-slate-400 max-w-sm">This may take a moment. The AI is carefully reviewing each resume against the job description.</p>
    </div>
);


const Placeholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="text-xl font-semibold text-slate-400">Results will appear here</h3>
        <p className="mt-2 max-w-xs">Complete the steps on the left and click "Screen Resumes" to begin the analysis.</p>
    </div>
);


export const ScreeningResults: React.FC<ScreeningResultsProps> = ({ results, isLoading, error }) => {
    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (results.length === 0) {
        return <Placeholder />;
    }

  return (
    <div className="h-full">
      <h2 className="text-2xl font-bold mb-4 text-cyan-300">Screening Report</h2>
      <div className="space-y-6 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
        {results.map((result, index) => (
          <CandidateCard key={index} result={result} />
        ))}
      </div>
    </div>
  );
};
