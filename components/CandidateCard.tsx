
import React from 'react';
import type { ScreeningResult } from '../types';
import { CheckIcon } from './icons/CheckIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface CandidateCardProps {
  result: ScreeningResult;
}

const ScoreRing: React.FC<{ score: number }> = ({ score }) => {
    const circumference = 2 * Math.PI * 45; // 2 * pi * radius
    const offset = circumference - (score / 100) * circumference;
    
    let colorClass = 'stroke-green-400';
    if (score < 75) colorClass = 'stroke-yellow-400';
    if (score < 50) colorClass = 'stroke-red-400';

    return (
        <div className="relative w-24 h-24">
            <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                    className="text-slate-700"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                />
                <circle
                    className={`${colorClass} transition-all duration-1000 ease-out`}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                    transform="rotate(-90 50 50)"
                />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-slate-100">
                {score}
            </span>
        </div>
    );
};


export const CandidateCard: React.FC<CandidateCardProps> = ({ result }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 transition-shadow hover:shadow-cyan-500/10">
      <div className="flex flex-col sm:flex-row items-start gap-6">
        <div className="flex-shrink-0">
          <ScoreRing score={result.matchScore} />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-cyan-400">{result.candidateName}</h3>
          <p className="text-sm text-slate-400 mb-3">{result.fileName}</p>
          <p className="text-slate-300">{result.summary}</p>
        </div>
      </div>
      
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold text-green-400 mb-2">Strengths</h4>
          <ul className="space-y-2">
            {result.strengths.map((strength, i) => (
              <li key={i} className="flex items-start">
                <CheckIcon className="w-5 h-5 mr-2 mt-0.5 text-green-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">{strength}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-red-400 mb-2">Weaknesses</h4>
          <ul className="space-y-2">
            {result.weaknesses.map((weakness, i) => (
              <li key={i} className="flex items-start">
                <XCircleIcon className="w-5 h-5 mr-2 mt-0.5 text-red-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm">{weakness}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold text-slate-300 mb-3">Skill Analysis</h4>
        <div className="space-y-2">
            {result.skillAnalysis.map((skill, i) => (
                <div key={i} className="text-sm p-2 bg-slate-700/50 rounded">
                    <div className="flex justify-between items-center">
                        <span className="font-medium text-slate-200">{skill.skill}</span>
                        {skill.mentioned ? 
                            <span className="px-2 py-0.5 text-xs font-semibold text-green-900 bg-green-300 rounded-full">Mentioned</span>
                            :
                            <span className="px-2 py-0.5 text-xs font-semibold text-yellow-900 bg-yellow-300 rounded-full">Not Mentioned</span>
                        }
                    </div>
                    <p className="text-slate-400 mt-1 text-xs italic">"{skill.reasoning}"</p>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
