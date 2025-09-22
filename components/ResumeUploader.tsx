
import React, { useState } from 'react';
import type { ResumeData } from '../types';
import { UploadIcon } from './icons/UploadIcon';

interface ResumeUploaderProps {
  onFilesChange: (files: FileList | null) => void;
  uploadedFiles: ResumeData[];
}

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({ onFilesChange, uploadedFiles }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    onFilesChange(e.dataTransfer.files);
  };
  
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilesChange(e.target.files);
  };

  return (
    <div>
      <label htmlFor="resume-upload" className="block text-lg font-semibold mb-2 text-cyan-300">
        2. Upload Resumes (.pdf, .txt)
      </label>
      <label
        htmlFor="resume-upload-input"
        className={`flex flex-col items-center justify-center w-full h-32 px-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
                    ${isDragging ? 'border-cyan-400 bg-slate-700' : 'border-slate-600 bg-slate-900 hover:bg-slate-800'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <UploadIcon className="w-8 h-8 mb-2 text-slate-400" />
        <span className="text-slate-400">
          <span className="font-semibold text-cyan-400">Click to upload</span> or drag and drop
        </span>
        <input id="resume-upload-input" type="file" multiple accept=".pdf,.txt" className="hidden" onChange={handleFileSelect} />
      </label>
      {uploadedFiles.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold text-slate-300">Selected files:</h4>
          <ul className="list-disc list-inside mt-2 text-slate-400 space-y-1">
            {uploadedFiles.map((file, index) => (
              <li key={index} className="truncate">{file.fileName}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
