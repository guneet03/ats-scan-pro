
import React, { useRef, useState } from 'react';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  targetRole: string;
  setTargetRole: (val: string) => void;
  jobDescription: string;
  setJobDescription: (val: string) => void;
  isAnalyzing: boolean;
  onAnalyze: () => void;
  selectedFile: File | null;
}

const FileUploader: React.FC<FileUploaderProps> = ({
  onFileSelect,
  targetRole,
  setTargetRole,
  jobDescription,
  setJobDescription,
  isAnalyzing,
  onAnalyze,
  selectedFile
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="glass-card rounded-[2.5rem] p-8 space-y-8 border border-white/10 shadow-2xl transition-all duration-500">
      <div className="space-y-6">
        <div className="group">
          <label className="block text-[11px] font-black text-indigo-400/80 uppercase tracking-[0.2em] mb-3 ml-1">Target Job Title</label>
          <div className="relative">
            <input
              type="text"
              className="glass-input w-full px-6 py-4 rounded-2xl text-base placeholder:text-slate-600 focus:ring-2 focus:ring-indigo-500/20"
              placeholder="e.g. Senior Product Designer"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="group">
          <label className="block text-[11px] font-black text-indigo-400/80 uppercase tracking-[0.2em] mb-3 ml-1">Context / Description (Optional)</label>
          <textarea
            className="glass-input w-full px-6 py-4 rounded-2xl text-base h-32 resize-none placeholder:text-slate-600 focus:ring-2 focus:ring-indigo-500/20"
            placeholder="Paste job details or specific key skills you want to prioritize..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>
      </div>

      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`group relative border-2 border-dashed rounded-[2rem] p-12 text-center cursor-pointer transition-all duration-500 ${
          isDragging 
            ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02] shadow-[0_0_50px_-10px_rgba(99,102,241,0.3)]' 
            : selectedFile 
              ? 'border-emerald-500/40 bg-emerald-500/5' 
              : 'border-white/10 hover:border-indigo-500/40 hover:bg-white/[0.02]'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept=".pdf,.png,.jpg,.jpeg"
          onChange={handleFileChange}
        />
        
        <div className="flex flex-col items-center">
          <div className={`w-20 h-20 mb-6 rounded-3xl flex items-center justify-center transition-all duration-500 relative ${
            selectedFile ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-white/5 text-slate-500 group-hover:scale-110 group-hover:text-indigo-400'
          }`}>
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {selectedFile ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              )}
            </svg>
            {!selectedFile && <div className="absolute inset-0 bg-indigo-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>}
          </div>
          
          <h3 className={`text-xl font-extrabold tracking-tight ${selectedFile ? 'text-white' : 'text-slate-200'}`}>
            {selectedFile ? selectedFile.name : 'Drop your Resume'}
          </h3>
          <p className="text-sm text-slate-500 mt-2 font-semibold">
            {selectedFile ? `${(selectedFile.size / 1024 / 1024).toFixed(2)} MB` : 'PDF, PNG or JPG up to 10MB'}
          </p>
          
          {!selectedFile && (
            <div className="mt-6 px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest border border-indigo-500/20">
              High-Speed Parsing
            </div>
          )}
        </div>
      </div>

      <button
        onClick={onAnalyze}
        disabled={isAnalyzing || !selectedFile || !targetRole}
        className={`w-full py-5 px-8 rounded-[1.5rem] font-black text-white text-xs uppercase tracking-[0.2em] transition-all shadow-2xl active:scale-[0.98] group relative overflow-hidden ${
          isAnalyzing || !selectedFile || !targetRole
            ? 'bg-white/5 text-slate-600 cursor-not-allowed border border-white/5'
            : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-indigo-500/30'
        }`}
      >
        <div className="relative z-10 flex items-center justify-center gap-3">
          {isAnalyzing ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Benchmarking...</span>
            </>
          ) : (
            <>
              <span>Generate Profile Score</span>
              <svg className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </>
          )}
        </div>
        {!isAnalyzing && selectedFile && targetRole && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>
        )}
      </button>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default FileUploader;
