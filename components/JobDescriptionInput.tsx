import React from 'react';
import type { JobDescription } from '../types';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  predefinedJobs: JobDescription[];
}

export const JobDescriptionInput: React.FC<JobDescriptionInputProps> = ({ value, onChange, predefinedJobs }) => {

  return (
    <div>
      <label htmlFor="job-description" className="block text-lg font-semibold mb-2 text-cyan-300">
        1. Paste Job Description
      </label>

      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-400 mb-2">
          Or select a template:
        </label>
        <div className="flex overflow-x-auto space-x-3 pb-2 -mx-1 px-1 scrollbar-hide">
          {predefinedJobs.map((job) => {
            const isSelected = value === job.description;
            return (
              <button
                key={job.title}
                onClick={() => onChange(job.description)}
                className={`flex-shrink-0 w-44 h-20 text-left p-3 border-2 rounded-lg transition-all duration-200 cursor-pointer flex flex-col justify-center
                  ${isSelected 
                    ? 'bg-cyan-900/50 border-cyan-500 ring-2 ring-cyan-500/50 shadow-lg' 
                    : 'bg-slate-800 border-slate-600 hover:bg-slate-700 hover:border-cyan-600'
                  }`}
              >
                <h4 className={`font-semibold text-sm leading-tight ${isSelected ? 'text-cyan-300' : 'text-slate-300'}`}>
                  {job.title}
                </h4>
              </button>
            );
          })}
        </div>
      </div>

      <textarea
        id="job-description"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter the full job description here, or select a template above..."
        className="w-full h-40 p-4 bg-slate-900 border-2 border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors duration-200 resize-none text-slate-300 placeholder-slate-500"
      />
    </div>
  );
};