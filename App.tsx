
import React, { useState, useCallback } from 'react';
import { JobDescriptionInput } from './components/JobDescriptionInput';
import { ResumeUploader } from './components/ResumeUploader';
import { ScreeningResults } from './components/ScreeningResults';
import { screenResumes } from './services/geminiService';
import { parseFiles } from './services/fileParser';
import type { ResumeData, ScreeningResult } from './types';
import { SparklesIcon } from './components/icons/SparklesIcon';
import { PREDEFINED_JOB_DESCRIPTIONS } from './data/jobDescriptions';

const App: React.FC = () => {
  const [jobDescription, setJobDescription] = useState<string>('');
  const [resumes, setResumes] = useState<ResumeData[]>([]);
  const [screeningResults, setScreeningResults] = useState<ScreeningResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilesChange = async (files: FileList | null) => {
    if (files) {
      setIsLoading(true);
      setError(null);
      try {
        const parsedResumes = await parseFiles(files);
        setResumes(parsedResumes);
      } catch (e) {
        setError('Failed to parse one or more files. Please ensure they are valid .txt or .pdf files.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleScreenButtonClick = useCallback(async () => {
    if (!jobDescription || resumes.length === 0) {
      setError('Please provide a job description and at least one resume.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setScreeningResults([]);

    try {
      const results = await screenResumes(jobDescription, resumes);
      // Sort results by match score descending
      results.sort((a, b) => b.matchScore - a.matchScore);
      setScreeningResults(results);
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred during screening.';
      setError(`Screening failed: ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [jobDescription, resumes]);

  const canScreen = jobDescription.trim().length > 0 && resumes.length > 0 && !isLoading;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            AI Resume Screener
          </h1>
          <p className="mt-3 text-lg text-slate-400 max-w-2xl mx-auto">
            Upload a job description and candidate resumes to get an instant, AI-powered analysis and ranking.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column: Inputs */}
          <div className="flex flex-col gap-8 p-6 bg-slate-800/50 rounded-2xl border border-slate-700 shadow-lg">
            <JobDescriptionInput
              value={jobDescription}
              onChange={setJobDescription}
              predefinedJobs={PREDEFINED_JOB_DESCRIPTIONS}
            />
            <ResumeUploader onFilesChange={handleFilesChange} uploadedFiles={resumes} />
            <button
              onClick={handleScreenButtonClick}
              disabled={!canScreen}
              className="flex items-center justify-center w-full px-6 py-4 text-lg font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
            >
              <SparklesIcon className="w-6 h-6 mr-3" />
              {isLoading ? 'Analyzing...' : 'Screen Resumes'}
            </button>
          </div>

          {/* Right Column: Results */}
          <div className="p-6 bg-slate-800/50 rounded-2xl border border-slate-700 shadow-lg min-h-[400px]">
            <ScreeningResults results={screeningResults} isLoading={isLoading} error={error} />
          </div>
        </div>
        
        {error && (
            <div className="mt-8 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
                <p><strong>Error:</strong> {error}</p>
            </div>
        )}
      </main>
    </div>
  );
};

export default App;
