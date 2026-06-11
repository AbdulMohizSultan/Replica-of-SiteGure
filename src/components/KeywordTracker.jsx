import React, { useState } from 'react';
import { Plus, Trash2, ChevronLeft, TrendingUp, TrendingDown, RefreshCw, BarChart } from 'lucide-react';

export default function KeywordTracker({ onBack }) {
  const [keywordInput, setKeywordInput] = useState('');
  const [activeKeywordIndex, setActiveKeywordIndex] = useState(0);

  const [keywords, setKeywords] = useState([
    {
      query: "seo audit tool",
      volume: 2400,
      position: 3.4,
      change: 2, // rank position improvement (positive value = went up)
      clicks: 860,
      impressions: 12400,
      history: [8, 6, 4, 3.4] // Rank history over past 4 weeks
    },
    {
      query: "on page checklist website",
      volume: 850,
      position: 7.2,
      change: -1, // rank dropped
      clicks: 140,
      impressions: 3800,
      history: [6, 6.5, 7, 7.2]
    },
    {
      query: "technical seo checklist pdf",
      volume: 540,
      position: 12.5,
      change: 4, // rank improved
      clicks: 35,
      impressions: 2100,
      history: [18, 16, 14, 12.5]
    },
    {
      query: "free sitemap inspector",
      volume: 320,
      position: 1.8,
      change: 0,
      clicks: 95,
      impressions: 800,
      history: [2, 1.8, 1.8, 1.8]
    }
  ]);

  const handleAddKeyword = (e) => {
    e.preventDefault();
    if (!keywordInput.trim()) return;

    // Generate randomized realistic values
    const vol = Math.floor(Math.random() * 1800) + 150;
    const pos = parseFloat((Math.random() * 15 + 1.5).toFixed(1));
    const chg = Math.floor(Math.random() * 7) - 3; // -3 to +3
    const clks = Math.floor((vol * (Math.random() * 0.15 + 0.05)));
    const imps = vol * 5;

    // Generate history ending at 'pos'
    const hist = [
      parseFloat((pos + (Math.random() * 5 + 1)).toFixed(1)),
      parseFloat((pos + (Math.random() * 3)).toFixed(1)),
      parseFloat((pos - (Math.random() * 1)).toFixed(1)),
      pos
    ];

    const newKwd = {
      query: keywordInput.trim().toLowerCase(),
      volume: vol,
      position: pos,
      change: chg,
      clicks: clks,
      impressions: imps,
      history: hist
    };

    setKeywords([newKwd, ...keywords]);
    setKeywordInput('');
    setActiveKeywordIndex(0); // focus on new keyword chart
  };

  const handleDeleteKeyword = (idxToDelete) => {
    const filtered = keywords.filter((_, idx) => idx !== idxToDelete);
    setKeywords(filtered);
    if (activeKeywordIndex >= filtered.length) {
      setActiveKeywordIndex(Math.max(0, filtered.length - 1));
    }
  };

  const selectedKeyword = keywords[activeKeywordIndex];

  // SVG Chart Calculation helper
  const renderChart = () => {
    if (!selectedKeyword) return null;
    const data = selectedKeyword.history;
    
    // Find min and max positions to scale (remember position 1 is top, 20 is bottom)
    const minPos = Math.min(...data);
    const maxPos = Math.max(...data);
    
    // Padding and dimensions
    const width = 500;
    const height = 180;
    const padX = 50;
    const padY = 30;
    
    // Scale helper (maps rank index to SVG coordinates)
    const points = data.map((pos, idx) => {
      const x = padX + (idx * (width - 2 * padX)) / (data.length - 1);
      // Invert Y: smaller rank values (e.g. #1) should be drawn at the TOP (small Y)
      const range = maxPos - minPos === 0 ? 1 : maxPos - minPos;
      const y = padY + ((pos - minPos) / range) * (height - 2 * padY);
      return { x, y, pos };
    });

    const pathData = `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`;

    return (
      <svg className="w-full h-48 sm:h-56 mt-4" viewBox={`0 0 ${width} ${height}`} fill="none">
        {/* Horizontal gridlines */}
        <line x1={padX} y1={padY} x2={width - padX} y2={padY} stroke="#f1f5f9" strokeWidth="1.5" />
        <line x1={padX} y1={height / 2} x2={width - padX} y2={height / 2} stroke="#f1f5f9" strokeWidth="1.5" />
        <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="#f1f5f9" strokeWidth="1.5" />

        {/* Chart Line */}
        <path d={pathData} stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Glowing area under the path */}
        <path
          d={`${pathData} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`}
          fill="url(#grad)"
          className="opacity-15"
        />

        {/* Data points */}
        {points.map((p, idx) => (
          <g key={idx}>
            <circle cx={p.x} cy={p.y} r="5" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
            <text x={p.x} y={p.y - 12} textAnchor="middle" className="text-[10px] font-black font-mono fill-slate-700">
              #{p.pos}
            </text>
            <text x={p.x} y={height - 10} textAnchor="middle" className="text-[9px] font-bold fill-slate-400 font-mono">
              Wk {idx + 1}
            </text>
          </g>
        ))}

        {/* Defs */}
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Rank Tracking Active</span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <BarChart className="h-8 w-8 text-brand-500" /> Rank Tracker & Keywords
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed max-w-2xl font-medium">
              Monitor focus search terms and check weekly Google position trends. Add keywords to verify impressions, ranking adjustments, and search volumes.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs bg-slate-100 border border-slate-200 px-4 py-2.5 rounded-xl text-slate-600 font-bold">
            <RefreshCw className="h-4 w-4 text-brand-500 animate-spin" />
            <span>Weekly Update: Completed</span>
          </div>
        </div>

        {/* Grid Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Keyword list & Input (7 Columns) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
            
            {/* Add Keyword Form */}
            <form onSubmit={handleAddKeyword} className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Add target Keyword</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={keywordInput}
                  onChange={(e) => setKeywordInput(e.target.value)}
                  placeholder="e.g. organic seo auditor tool"
                  className="flex-grow border border-slate-200 rounded-xl px-4 py-3 text-slate-950 font-medium placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:outline-none transition-all shadow-inner"
                />
                <button
                  type="submit"
                  className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-5 py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md shadow-brand-500/10 active:scale-95 text-sm"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>
            </form>

            {/* Keyword Table */}
            <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-inner bg-slate-50/50">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500">
                  <tr>
                    <th className="p-3.5">Keyword</th>
                    <th className="p-3.5 text-center">Avg. Pos</th>
                    <th className="p-3.5 text-center">Change</th>
                    <th className="p-3.5 text-center">Clicks</th>
                    <th className="p-3.5 text-center">Impressions</th>
                    <th className="p-3.5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {keywords.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-slate-400 font-medium">
                        No keywords added yet. Start by entering a keyword above!
                      </td>
                    </tr>
                  ) : (
                    keywords.map((kwd, idx) => (
                      <tr 
                        key={idx}
                        onClick={() => setActiveKeywordIndex(idx)}
                        className={`cursor-pointer transition-colors ${
                          activeKeywordIndex === idx 
                            ? 'bg-brand-50/50 hover:bg-brand-50/80 border-l-4 border-l-brand-500' 
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="p-3.5 font-bold text-slate-800 break-all pl-4">
                          {kwd.query}
                        </td>
                        
                        <td className="p-3.5 text-center font-mono font-bold text-slate-700">
                          #{kwd.position}
                        </td>
                        
                        <td className="p-3.5 text-center font-bold font-mono">
                          {kwd.change > 0 ? (
                            <span className="text-brand-600 flex items-center justify-center gap-0.5">
                              <TrendingUp className="h-3.5 w-3.5" /> +{kwd.change}
                            </span>
                          ) : kwd.change < 0 ? (
                            <span className="text-red-500 flex items-center justify-center gap-0.5">
                              <TrendingDown className="h-3.5 w-3.5" /> {kwd.change}
                            </span>
                          ) : (
                            <span className="text-slate-400">--</span>
                          )}
                        </td>

                        <td className="p-3.5 text-center font-mono text-slate-600">
                          {kwd.clicks.toLocaleString()}
                        </td>

                        <td className="p-3.5 text-center font-mono text-slate-600">
                          {kwd.impressions.toLocaleString()}
                        </td>

                        <td className="p-3.5 text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteKeyword(idx);
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>

          {/* Right Column: Keyword Ranking Chart (5 Columns) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            {selectedKeyword ? (
              <>
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ranking History (Past 4 Weeks)</h3>
                  <h4 className="text-lg font-black text-slate-800 mt-2 break-all uppercase">
                    {selectedKeyword.query}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Average search ranking: <span className="font-bold text-slate-800">#{selectedKeyword.position}</span>.
                  </p>
                </div>
                
                <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50">
                  {renderChart()}
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-500 pt-2">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <span>Est. Search Volume</span>
                    <p className="text-base font-black text-slate-800 font-mono">{selectedKeyword.volume} / mo</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <span>Average CTR</span>
                    <p className="text-base font-black text-brand-600 font-mono">
                      {((selectedKeyword.clicks / (selectedKeyword.impressions || 1)) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-20 text-slate-400 font-medium">
                No keyword selected. Add or select a keyword to see its rank trend!
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
