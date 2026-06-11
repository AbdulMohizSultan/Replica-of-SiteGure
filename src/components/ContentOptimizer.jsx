import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle2, ChevronLeft, HelpCircle, FileText, Info, Check } from 'lucide-react';

export default function ContentOptimizer({ 
  onBack, 
  prefillKeyword = '', 
  prefillTitle = '', 
  prefillDesc = '', 
  prefillBody = '', 
  onApplyOptimizations 
}) {
  const [title, setTitle] = useState(prefillTitle || 'My Awesome Product - Affordable SEO Audit tool');
  const [description, setDescription] = useState(prefillDesc || 'We help you audits your website and get a prioritized checklist. Rank higher on search engines easily in just 5 minutes without needing an expert.');
  const [keyword, setKeyword] = useState(prefillKeyword || 'seo audit');
  const [bodyText, setBodyText] = useState(prefillBody || 'SiteGuru is an SEO audit tool that analyzes your website to give you a prioritized list of tasks. When you do SEO, you often get lost in massive spreadsheets. Our seo audit tool simplifies this. We check sitemaps, robots, page speed, titles, and tags so you can rank higher on Google.');
  const [score, setScore] = useState(0);
  const [hasApplied, setHasApplied] = useState(false);

  // Checks
  const [checks, setChecks] = useState({
    titleLength: false,
    descriptionLength: false,
    keywordInTitle: false,
    keywordInDescription: false,
    keywordDensity: false,
    wordCount: false
  });

  const [densityPercent, setDensityPercent] = useState(0);

  useEffect(() => {
    // 1. Title length (ideal: 30 - 60 chars)
    const titleLen = title.length;
    const isTitleGood = titleLen >= 30 && titleLen <= 60;

    // 2. Description length (ideal: 110 - 160 chars)
    const descLen = description.length;
    const isDescGood = descLen >= 110 && descLen <= 160;

    // 3. Keyword in title check
    const isKeywordInTitle = keyword.trim() !== '' && title.toLowerCase().includes(keyword.toLowerCase());

    // 4. Keyword in description check
    const isKeywordInDescription = keyword.trim() !== '' && description.toLowerCase().includes(keyword.toLowerCase());

    // 5. Keyword density (ideal: 1% to 3.5%)
    const words = bodyText.trim().split(/\s+/).filter(w => w.length > 0);
    const totalWords = words.length;
    let count = 0;
    if (keyword.trim() !== '' && totalWords > 0) {
      const regex = new RegExp(`\\b${keyword.toLowerCase()}\\b`, 'g');
      const matches = bodyText.toLowerCase().match(regex);
      count = matches ? matches.length : 0;
    }
    const density = totalWords > 0 ? (count / totalWords) * 100 : 0;
    setDensityPercent(density);
    const isDensityGood = density >= 1 && density <= 3.5;

    // 6. Word count check (ideal: > 150 words)
    const isWordCountGood = totalWords >= 150;

    setChecks({
      titleLength: isTitleGood,
      descriptionLength: isDescGood,
      keywordInTitle: isKeywordInTitle,
      keywordInDescription: isKeywordInDescription,
      keywordDensity: isDensityGood,
      wordCount: isWordCountGood
    });

    // Calculate score out of 100
    let points = 0;
    if (isTitleGood) points += 20;
    if (isDescGood) points += 20;
    if (isKeywordInTitle) points += 15;
    if (isKeywordInDescription) points += 15;
    if (isDensityGood) points += 15;
    if (isWordCountGood) points += 15;

    setScore(points);

  }, [title, description, keyword, bodyText]);

  const wordCount = bodyText.trim().split(/\s+/).filter(w => w.length > 0).length;

  const handleApplyClick = () => {
    if (onApplyOptimizations) {
      onApplyOptimizations(keyword);
      setHasApplied(true);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header navigation bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Real-time Editor Active</span>
          </div>
        </div>

        {/* Main Title Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <FileText className="h-8 w-8 text-brand-500" /> SEO Content Optimizer
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed max-w-2xl font-medium">
              Optimize your page copy and tags. Enter a target keyword, draft your content, and view a live analysis checklist alongside Google snippet previews.
            </p>
          </div>
          
          {/* Progress Score Indicator */}
          <div className="flex items-center gap-4 bg-slate-900 text-white p-4.5 rounded-2xl flex-shrink-0 w-full sm:w-auto">
            <div className="relative h-16 w-16 flex items-center justify-center bg-slate-800 rounded-full border border-slate-700">
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                <circle cx="32" cy="32" r="28" stroke="#10b981" strokeWidth="4" fill="transparent"
                        strokeDasharray="175" strokeDashoffset={175 - (175 * score) / 100} />
              </svg>
              <span className="text-lg font-black font-mono text-brand-400">{score}%</span>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">SEO Copy Score</p>
              <h4 className="font-bold text-sm text-white">
                {score === 100 ? '🎉 Perfect SEO Setup!' : score >= 70 ? '👍 Good to Go' : '⚠️ Optimization Needed'}
              </h4>
            </div>
          </div>
        </div>

        {/* Applied optimizations banner */}
        {hasApplied && (
          <div className="bg-brand-50 border border-brand-100 p-5 rounded-3xl text-center flex flex-col items-center justify-center gap-2 animate-in fade-in duration-300">
            <CheckCircle2 className="h-10 w-10 text-brand-600" />
            <h4 className="font-bold text-brand-900 text-base">Optimizations Applied to Live Site!</h4>
            <p className="text-sm text-slate-600 max-w-md">
              Your page content is updated. In a real-world scenario, SiteGuru will alert Google to crawl the update, pushing your keyword rankings up immediately.
            </p>
          </div>
        )}

        {/* Workspace Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Inputs (7 Columns) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            
            {/* Target Keyword Box */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                Target Keyword <HelpCircle className="h-3.5 w-3.5 text-slate-400 cursor-help" title="The keyword you want to rank for on search engines." />
              </label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. seo audit tool"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-950 font-medium placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:outline-none transition-all shadow-inner"
              />
            </div>

            {/* Page Title Box */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
                <span>Page Title (Meta Title)</span>
                <span className={title.length >= 30 && title.length <= 60 ? 'text-brand-600' : 'text-amber-600'}>
                  {title.length} / 60 chars
                </span>
              </div>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Page titles should be between 30 and 60 characters."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-950 font-semibold placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:outline-none transition-all shadow-inner"
              />
            </div>

            {/* Meta Description Box */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
                <span>Meta Description</span>
                <span className={description.length >= 110 && description.length <= 160 ? 'text-brand-600' : 'text-amber-600'}>
                  {description.length} / 160 chars
                </span>
              </div>
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Meta descriptions should be between 110 and 160 characters."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-950 font-medium placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:outline-none transition-all shadow-inner resize-none"
              />
            </div>

            {/* Page Body Box */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
                <span>Article / Page Content Copy</span>
                <span className={wordCount >= 150 ? 'text-brand-600' : 'text-amber-600'}>
                  {wordCount} words
                </span>
              </div>
              <textarea
                rows="8"
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                placeholder="Write your article copy here. We will check word count and keyword presence."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-950 font-medium placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:outline-none transition-all shadow-inner resize-y"
              />
            </div>

          </div>

          {/* Right Panel: Live Snippet & Checklist (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Google Search Snippet Preview */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                Google Snippet Preview <Info className="h-3.5 w-3.5" />
              </h3>
              
              <div className="border border-slate-100 p-5 rounded-2xl bg-slate-50 font-sans space-y-1">
                {/* URL */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
                  <span className="bg-slate-200 px-1.5 py-0.5 rounded text-[10px] text-slate-600 font-bold font-mono">Ad</span>
                  <span>https://yourwebsite.com</span>
                  <span className="text-slate-400">› optimized-page</span>
                </div>
                
                {/* Clickable Title */}
                <h4 className="text-[#1a0dab] hover:underline text-lg font-medium cursor-pointer leading-tight break-all">
                  {title.substring(0, 60)}{title.length > 60 ? '...' : ''}
                </h4>
                
                {/* Snippet Description */}
                <p className="text-slate-600 text-xs leading-relaxed break-all">
                  {description.substring(0, 160)}{description.length > 160 ? '...' : ''}
                </p>
              </div>
            </div>

            {/* Checklist Analysis Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">SEO Optimization Checklist</h3>
              
              <div className="space-y-4">
                
                {/* Title Length */}
                <div className="flex items-start gap-3">
                  {checks.titleLength ? (
                    <CheckCircle2 className="h-5 w-5 text-brand-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">Title Length</h5>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ideal is 30–60 characters. Current: <span className="font-semibold text-slate-700">{title.length} characters</span>.
                    </p>
                  </div>
                </div>

                {/* Description Length */}
                <div className="flex items-start gap-3">
                  {checks.descriptionLength ? (
                    <CheckCircle2 className="h-5 w-5 text-brand-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">Description Length</h5>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ideal is 110–160 characters. Current: <span className="font-semibold text-slate-700">{description.length} characters</span>.
                    </p>
                  </div>
                </div>

                {/* Keyword in Title */}
                <div className="flex items-start gap-3">
                  {checks.keywordInTitle ? (
                    <CheckCircle2 className="h-5 w-5 text-brand-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">Keyword in Title</h5>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Include "{keyword}" inside your page title for matching query tags.
                    </p>
                  </div>
                </div>

                {/* Keyword in Description */}
                <div className="flex items-start gap-3">
                  {checks.keywordInDescription ? (
                    <CheckCircle2 className="h-5 w-5 text-brand-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">Keyword in Description</h5>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Include "{keyword}" inside your meta description to increase bold matches.
                    </p>
                  </div>
                </div>

                {/* Keyword Density */}
                <div className="flex items-start gap-3">
                  {checks.keywordDensity ? (
                    <CheckCircle2 className="h-5 w-5 text-brand-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">Keyword Density</h5>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ideal is 1% to 3.5%. Current density: <span className="font-bold text-slate-700">{densityPercent.toFixed(1)}%</span>.
                    </p>
                  </div>
                </div>

                {/* Word Count */}
                <div className="flex items-start gap-3">
                  {checks.wordCount ? (
                    <CheckCircle2 className="h-5 w-5 text-brand-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">Content Length</h5>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Aim for at least 150 words of body copy. Current: <span className="font-bold text-slate-700">{wordCount} words</span>.
                    </p>
                  </div>
                </div>

              </div>

              {/* Apply optimizations block */}
              {onApplyOptimizations && score >= 80 && !hasApplied && (
                <div className="pt-4 border-t border-slate-100">
                  <button
                    onClick={handleApplyClick}
                    className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-brand-500/10 active:scale-95 text-sm"
                  >
                    <Check className="h-4 w-4 stroke-[3]" /> Apply Optimizations to Live Site
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
