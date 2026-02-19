
import React from 'react';
import { AnalysisResult } from '../types';
import ScoreChart from './ScoreChart';

interface ResultsViewProps {
  result: AnalysisResult;
}

const ResultsView: React.FC<ResultsViewProps> = ({ result }) => {
  const isGood = result.verdict === 'Shortlisted';

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Top Banner: Score & Verdict */}
      <div className="glass-card rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <svg className="w-32 h-32 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V8z" clipRule="evenodd" />
          </svg>
        </div>
        
        <div className={`h-2 w-full ${isGood ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500' : 'bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500'}`}></div>
        
        <div className="p-10 lg:p-14 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left relative z-10">
            <div className="mb-6">
              <span className="text-[11px] text-slate-400 font-black uppercase tracking-[0.4em] block mb-2">Algorithm Confidence</span>
              <div className="flex items-end justify-center md:justify-start">
                <span className="text-9xl font-black text-white tracking-tighter tabular-nums drop-shadow-2xl leading-none">
                  {result.score}
                </span>
                <span className="text-3xl text-indigo-400/60 font-black mb-4 ml-1">%</span>
              </div>
            </div>
            
            <div className={`inline-flex items-center gap-3 px-8 py-3 rounded-2xl text-[12px] font-black uppercase tracking-widest shadow-2xl transition-all hover:scale-105 ${
              isGood 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
            }`}>
              <div className="relative flex h-3 w-3">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isGood ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${isGood ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
              </div>
              {result.verdict}
            </div>
          </div>
          
          <div className="w-full max-w-sm bg-white/[0.03] rounded-[2.5rem] p-6 border border-white/5 backdrop-blur-md shadow-inner">
            <ScoreChart breakdown={result.breakdown} />
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <div className="glass-card rounded-[2rem] p-10 border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500/50"></div>
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-indigo-500/10 p-2.5 rounded-xl border border-indigo-500/20">
            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
          </div>
          <h3 className="text-[13px] font-black text-white tracking-[0.2em] uppercase">Recruiter Synthesis</h3>
        </div>
        <p className="text-xl text-slate-200 leading-relaxed font-medium italic opacity-95">
          "{result.summary}"
        </p>
      </div>

      {/* Detailed Analysis Grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Key Strengths */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/10 hover:border-emerald-500/30 transition-all duration-300 group">
          <div className="flex items-center space-x-4 mb-8">
            <div className="bg-emerald-500/10 p-4 rounded-2xl text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-black text-white tracking-tight uppercase">Strategic Assets</h3>
          </div>
          <ul className="space-y-5">
            {result.strengths.map((s, i) => (
              <li key={i} className="flex items-start text-sm text-slate-300 font-semibold group/item">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 mr-5 flex-shrink-0 shadow-[0_0_12px_rgba(16,185,129,0.6)] group-hover/item:scale-125 transition-transform" />
                <span className="leading-snug">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Missing Skills */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/10 hover:border-red-500/30 transition-all duration-300 group">
          <div className="flex items-center space-x-4 mb-8">
            <div className="bg-red-500/10 p-4 rounded-2xl text-red-400 border border-red-500/20 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-black text-white tracking-tight uppercase">Critical Gaps</h3>
          </div>
          <ul className="space-y-5">
            {result.missingSkills.map((s, i) => (
              <li key={i} className="flex items-start text-sm text-slate-300 font-semibold group/item">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-1.5 mr-5 flex-shrink-0 shadow-[0_0_12px_rgba(239,68,68,0.6)] group-hover/item:scale-125 transition-transform" />
                <span className="leading-snug">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Formatting Issues */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 group">
          <div className="flex items-center space-x-4 mb-8">
            <div className="bg-indigo-500/10 p-4 rounded-2xl text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <h3 className="text-lg font-black text-white tracking-tight uppercase">UX & Readability</h3>
          </div>
          <ul className="space-y-5">
            {result.formattingIssues.map((s, i) => (
              <li key={i} className="flex items-start text-sm text-slate-300 font-semibold group/item">
                <div className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5 mr-5 flex-shrink-0 shadow-[0_0_12px_rgba(99,102,241,0.6)] group-hover/item:scale-125 transition-transform" />
                <span className="leading-snug">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actionable Suggestions */}
        <div className="glass-card rounded-[2rem] p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 group">
          <div className="flex items-center space-x-4 mb-8">
            <div className="bg-blue-500/10 p-4 rounded-2xl text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-black text-white tracking-tight uppercase">Action Blueprint</h3>
          </div>
          <ul className="space-y-5">
            {result.suggestions.map((s, i) => (
              <li key={i} className="flex items-start text-sm text-slate-300 font-semibold group/item">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 mr-5 flex-shrink-0 shadow-[0_0_12px_rgba(59,130,246,0.6)] group-hover/item:scale-125 transition-transform" />
                <span className="leading-snug">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
