
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import ResultsView from './components/ResultsView';
import { AnalysisResult } from './types';
import { analyzeResume } from './services/geminiService';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setError(null);
  }, []);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = (reader.result as string).split(',')[1];
        resolve(base64String);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const onAnalyze = async () => {
    if (!selectedFile || !targetRole) return;

    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const base64 = await fileToBase64(selectedFile);
      const analysisResult = await analyzeResume(
        base64,
        selectedFile.type,
        targetRole,
        jobDescription
      );
      setResult(analysisResult);
    } catch (err: any) {
      console.error("Analysis failed:", err);
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setSelectedFile(null);
    setError(null);
  };

  return (
    <div className="min-h-screen selection:bg-indigo-500/30">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Form Controls */}
          <div className={`lg:col-span-5 space-y-8 transition-all duration-500 ${result ? 'lg:sticky lg:top-8' : ''}`}>
            {!result ? (
              <div className="space-y-8">
                <div className="glass-card rounded-3xl p-8 border border-white/10">
                  <h2 className="text-3xl font-extrabold text-white mb-3 tracking-tight leading-tight">
                    Beat the ATS Before the Recruiter Sees You
                  </h2>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    Upload your resume and get an AI-powered ATS score, keyword gaps,
                    and recruiter-level feedback in seconds.
                  </p>
                </div>

                <FileUploader
                  onFileSelect={handleFileSelect}
                  targetRole={targetRole}
                  setTargetRole={setTargetRole}
                  jobDescription={jobDescription}
                  setJobDescription={setJobDescription}
                  isAnalyzing={isAnalyzing}
                  onAnalyze={onAnalyze}
                  selectedFile={selectedFile}
                />

                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl text-red-400 text-sm flex items-center gap-3">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{error}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Active Analysis</h3>
                  <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {selectedFile?.name}
                  </div>
                </div>
                
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <span className="text-xs text-slate-500 uppercase font-bold tracking-widest block mb-1">Target Role</span>
                  <span className="text-white font-semibold">{targetRole}</span>
                </div>

                <button 
                  onClick={handleReset}
                  className="w-full py-4 bg-white/10 hover:bg-white/15 text-white rounded-2xl font-bold transition-all border border-white/10 active:scale-95 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  New Evaluation
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Visualization */}
          <div className="lg:col-span-7">
            {isAnalyzing ? (
              <div className="glass-card rounded-3xl p-16 text-center space-y-6 border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500/20 overflow-hidden">
                  <div className="w-1/3 h-full bg-indigo-500 animate-[loading_1.5s_infinite_linear]"></div>
                </div>
                <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto ring-8 ring-indigo-500/5">
                  <svg className="w-10 h-10 text-indigo-400 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white tracking-tight">Recruiter Algorithm Active</h3>
                  <p className="text-slate-400 max-w-sm mx-auto text-sm leading-relaxed">
                    Benchmarking your skills, parsing experience impact, and calculating keyword densities...
                  </p>
                </div>
              </div>
            ) : result ? (
              <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
                <ResultsView result={result} />
              </div>
            ) : (
              <div className="glass-card rounded-3xl border-2 border-dashed border-white/10 p-20 text-center text-slate-500">
                <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="text-xl font-semibold text-slate-300">Ready for Evaluation</p>
                <p className="text-sm max-w-xs mx-auto mt-3 leading-relaxed opacity-60">
                  Upload your professional credentials to generate a high-fidelity recruitment analysis.
                </p>
              </div>
            )}
          </div>

        </div>
      </main>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};

export default App;
