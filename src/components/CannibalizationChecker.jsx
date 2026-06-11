import React, { useState } from 'react';
import { ChevronLeft, AlertTriangle, CheckCircle2, ArrowRight, Zap, RefreshCw } from 'lucide-react';

export default function CannibalizationChecker({ onBack }) {
  const [conflicts, setConflicts] = useState([
    {
      id: 1,
      query: "seo templates free",
      impressions: 4800,
      totalClicks: 140,
      resolved: false,
      pages: [
        { path: "/resources/seo-template-sheets", position: 8.4, primary: true },
        { path: "/blog/download-free-seo-templates", position: 14.2, primary: false }
      ],
      recommendation: "Both pages target similar terms. Add a canonical tag on the blog post pointing to the resource center, or consolidate the guides to restore focus."
    },
    {
      id: 2,
      query: "technical audit checklist",
      impressions: 8200,
      totalClicks: 210,
      resolved: false,
      pages: [
        { path: "/features/technical-check", position: 5.2, primary: true },
        { path: "/blog/technical-seo-setup", position: 12.1, primary: false }
      ],
      recommendation: "Google is flipping index rankings between these routes. Consolidate pages or use 301 redirects to target the main features page."
    }
  ]);

  const handleResolve = (id) => {
    setConflicts(
      conflicts.map(conf => {
        if (conf.id === id) {
          // Simulate consolidation:
          // 1. Mark as resolved.
          // 2. Position jumps to a consolidated rank (e.g. #3.1, #2.5).
          // 3. Clicks increase by 3x.
          const updatedPages = conf.pages.map(p => {
            if (p.primary) {
              return { ...p, position: parseFloat((p.position - 5.3).toFixed(1)) }; // e.g. 8.4 -> 3.1
            } else {
              return { ...p, position: null, secondaryMerged: true }; // Merged / Canonicalized
            }
          });

          return {
            ...conf,
            resolved: true,
            totalClicks: conf.totalClicks * 3.5,
            pages: updatedPages
          };
        }
        return conf;
      })
    );
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Navigation row */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </button>
          
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Cannibalization check</span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-amber-500" /> Keyword Cannibalization Checker
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            Keyword cannibalization happens when multiple pages on your website target and rank for the exact same search term. This splits link equity and confuses Google, often keeping both pages off page 1. Resolve these conflicts to unify authority.
          </p>
        </div>

        {/* Conflicts List */}
        <div className="space-y-6">
          {conflicts.map(conf => (
            <div 
              key={conf.id}
              className={`bg-white border rounded-3xl p-6 shadow-sm space-y-4 transition-all ${
                conf.resolved ? 'border-brand-500 ring-2 ring-brand-500/10' : 'border-slate-200'
              }`}
            >
              
              {/* Row Header */}
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Cannibalized Query</span>
                  <h3 className="text-lg font-black text-slate-800 break-all">{conf.query}</h3>
                </div>
                
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  conf.resolved ? 'bg-brand-100 text-brand-800' : 'bg-red-100 text-red-800'
                }`}>
                  {conf.resolved ? '✓ Resolved' : '⚠️ 2 Pages Competing'}
                </span>
              </div>

              {/* Competing Pages list */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Competing URLs</p>
                <div className="space-y-2">
                  {conf.pages.map((page, pIdx) => (
                    <div 
                      key={pIdx}
                      className={`flex justify-between items-center p-3 rounded-xl border text-xs sm:text-sm font-mono ${
                        page.primary 
                          ? 'bg-slate-50 border-slate-200 font-bold' 
                          : 'bg-white border-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className={`text-[10px] px-2 py-0.5 rounded font-sans font-bold ${
                          page.primary ? 'bg-brand-500 text-white' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {page.primary ? 'Primary' : 'Competing'}
                        </span>
                        <span className="truncate">{page.path}</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        {page.position ? (
                          <span className="font-bold text-slate-700">Rank: #{page.position}</span>
                        ) : page.secondaryMerged ? (
                          <span className="text-xs text-brand-600 font-sans font-bold bg-brand-50 px-2 py-0.5 rounded">
                            Merged via Canonical
                          </span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="p-4 bg-slate-50 rounded-2xl text-xs sm:text-sm text-slate-600 border border-slate-100 leading-relaxed font-medium">
                <strong>Recommendation:</strong> {conf.recommendation}
              </div>

              {/* Action and Potential stats */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
                <div className="flex gap-4 text-xs font-semibold text-slate-500">
                  <div>
                    <span>Impressions</span>
                    <p className="font-black text-slate-800 mt-0.5 font-mono">{conf.impressions.toLocaleString()}/mo</p>
                  </div>
                  <div>
                    <span>Traffic Share</span>
                    <p className="font-black text-slate-800 mt-0.5 font-mono">
                      {conf.resolved ? (
                        <span className="text-brand-600 flex items-center gap-1 font-bold">
                          <Zap className="h-3.5 w-3.5 fill-brand-100" /> {Math.round(conf.totalClicks)} clicks/mo
                        </span>
                      ) : (
                        <span>{conf.totalClicks} clicks/mo</span>
                      )}
                    </p>
                  </div>
                </div>

                {!conf.resolved ? (
                  <button
                    onClick={() => handleResolve(conf.id)}
                    className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 text-white font-bold px-5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all text-xs shadow-md shadow-brand-500/10 active:scale-95"
                  >
                    Resolve Conflict <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <div className="text-xs font-bold text-brand-600 bg-brand-50 border border-brand-100 px-4 py-2.5 rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> Consolidated position to Page 1!
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
