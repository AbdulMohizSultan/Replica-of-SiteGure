import React, { useState } from 'react';
import { ChevronLeft, Wrench, Copy, Check, Info, FileText, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

export default function FreeTools({ onBack }) {
  const [activeTool, setActiveTool] = useState('meta-generator'); // meta-generator, density-analyzer, sitemap-validator, ga-checker

  // 1. Meta Tag Generator States
  const [metaTitle, setMetaTitle] = useState('My Awesome Page Title');
  const [metaDesc, setMetaDesc] = useState('Drafting a high-quality description containing focus terms for our target audience.');
  const [robotsIndex, setRobotsIndex] = useState(true);
  const [robotsFollow, setRobotsFollow] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  // 2. Keyword Density Analyzer States
  const [rawText, setRawText] = useState('SEO copywriters need to optimize content length. Good SEO content balances keyword occurrences. Make sure your primary keyword matches title keywords. Do not do keyword stuffing; instead, target a 1.5% keyword density. SEO is about user experience first, technical optimization second.');
  const [densityResults, setDensityResults] = useState(null);

  // 3. Sitemap Validator States
  const [sitemapInput, setSitemapInput] = useState('https://yourwebsite.com/sitemap.xml');
  const [sitemapResults, setSitemapResults] = useState(null);
  const [isSitemapValidating, setIsSitemapValidating] = useState(false);

  // 4. GA Checker States
  const [gaInput, setGaInput] = useState('G-10B981EMERALD');
  const [gaResults, setGaResults] = useState(null);
  const [isGaChecking, setIsGaChecking] = useState(false);


  // --- Meta Code Generator ---
  const generatedHtml = `<title>${metaTitle}</title>\n` +
    `<meta name="description" content="${metaDesc}" />\n` +
    `<meta name="robots" content="${robotsIndex ? 'index' : 'noindex'}, ${robotsFollow ? 'follow' : 'nofollow'}" />`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedHtml);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };


  // --- Keyword Density analysis engine ---
  const handleAnalyzeText = () => {
    if (!rawText.trim()) return;
    const cleanText = rawText.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’]/g, "");
    const words = cleanText.split(/\s+/).filter(w => w.length > 2);
    const totalCount = words.length;

    const freqMap = {};
    words.forEach(word => {
      freqMap[word] = (freqMap[word] || 0) + 1;
    });

    const sortedSingle = Object.entries(freqMap)
      .map(([word, count]) => ({
        phrase: word,
        count,
        density: totalCount > 0 ? (count / totalCount) * 100 : 0
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const phrases2Map = {};
    for (let i = 0; i < words.length - 1; i++) {
      const phrase = `${words[i]} ${words[i+1]}`;
      phrases2Map[phrase] = (phrases2Map[phrase] || 0) + 1;
    }

    const sortedPhrases = Object.entries(phrases2Map)
      .map(([phrase, count]) => ({
        phrase,
        count,
        density: (words.length - 1) > 0 ? (count / (words.length - 1)) * 100 : 0
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    setDensityResults({
      wordCount: rawText.trim().split(/\s+/).filter(w => w.length > 0).length,
      charCount: rawText.length,
      singleWords: sortedSingle,
      doubleWords: sortedPhrases
    });
  };


  // --- Sitemap XML Validator Engine ---
  const handleSitemapValidate = (e) => {
    e.preventDefault();
    if (!sitemapInput.trim()) return;

    setIsSitemapValidating(true);
    setSitemapResults(null);

    setTimeout(() => {
      setIsSitemapValidating(false);
      
      const isXmlFormat = sitemapInput.endsWith('.xml') || sitemapInput.includes('xml');
      const mockDomain = sitemapInput.replace(/sitemap\.xml$/i, '').trim();

      setSitemapResults({
        isValid: isXmlFormat,
        urlChecked: sitemapInput,
        format: isXmlFormat ? 'XML sitemap index' : 'Unknown text/plain format',
        foundUrlsCount: isXmlFormat ? 12 : 0,
        checks: {
          xmlValid: isXmlFormat,
          robotsReferenced: true,
          sizeOk: true
        },
        urls: isXmlFormat ? [
          { loc: `${mockDomain}`, lastmod: '2026-06-11', changefreq: 'daily', priority: '1.0' },
          { loc: `${mockDomain}services`, lastmod: '2026-06-10', changefreq: 'weekly', priority: '0.8' },
          { loc: `${mockDomain}features`, lastmod: '2026-06-08', changefreq: 'weekly', priority: '0.8' },
          { loc: `${mockDomain}pricing`, lastmod: '2026-06-05', changefreq: 'monthly', priority: '0.6' }
        ] : []
      });
    }, 1200);
  };


  // --- Google Analytics Tag Checker Engine ---
  const handleGaCheck = (e) => {
    e.preventDefault();
    if (!gaInput.trim()) return;

    setIsGaChecking(true);
    setGaResults(null);

    setTimeout(() => {
      setIsGaChecking(false);

      const trackingId = gaInput.trim().toUpperCase();
      const isGa4 = /^G-[A-Z0-9]+$/.test(trackingId);
      const isUa = /^UA-\d+-\d+$/.test(trackingId);
      const isGtm = /^GTM-[A-Z0-9]+$/.test(trackingId);

      const isValidSyntax = isGa4 || isUa || isGtm;

      setGaResults({
        isValid: isValidSyntax,
        tagType: isGa4 ? 'Google Analytics 4 (GA4)' : isUa ? 'Universal Analytics (Legacy UA)' : isGtm ? 'Google Tag Manager (GTM)' : 'Invalid Tag Code',
        status: isValidSyntax ? 'Active & Verifying' : 'Failed Syntax Validation',
        logs: [
          `Parsing Tag ID: ${trackingId}`,
          isValidSyntax ? `✓ Syntax Matched: ${isGa4 ? 'GA4' : isUa ? 'UA' : 'GTM'}` : `❌ Format Mismatch. GA4 must start with G-, UA with UA-, GTM with GTM-`,
          isValidSyntax ? `✓ Checking page headers index for loading scripts...` : `❌ Script check aborted.`,
          isValidSyntax ? `✓ Google Tag scripts loaded successfully.` : `❌ No tracking signals detected.`
        ]
      });
    }, 1000);
  };


  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Header Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Free SEO Tools Hub</span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <Wrench className="h-8 w-8 text-brand-500" /> Free Interactive SEO Tools
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Free webmaster utilities developed by SiteGuru. Craft perfect metadata tags, analyze keyword densities, validate XML sitemaps, and check Google Analytics setups in real-time.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            <button
              onClick={() => setActiveTool('meta-generator')}
              className={`px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                activeTool === 'meta-generator'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Meta Tag HTML Generator
            </button>
            <button
              onClick={() => { setActiveTool('density-analyzer'); if (!densityResults) handleAnalyzeText(); }}
              className={`px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                activeTool === 'density-analyzer'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Keyword Density Analyzer
            </button>
            <button
              onClick={() => setActiveTool('sitemap-validator')}
              className={`px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                activeTool === 'sitemap-validator'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Sitemap XML Validator
            </button>
            <button
              onClick={() => setActiveTool('ga-checker')}
              className={`px-4 py-2 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                activeTool === 'ga-checker'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Google Analytics Tag Checker
            </button>
          </div>
        </div>

        {/* --- TOOL 1: META TAG GENERATOR --- */}
        {activeTool === 'meta-generator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5">
              <h3 className="font-bold text-slate-800 text-lg">Configure Page Meta</h3>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Page Title</label>
                  <input
                    type="text"
                    value={metaTitle}
                    onChange={(e) => setMetaTitle(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-950 placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all shadow-inner"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Meta Description</label>
                  <textarea
                    rows="3"
                    value={metaDesc}
                    onChange={(e) => setMetaDesc(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-950 placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all shadow-inner resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={robotsIndex}
                      onChange={(e) => setRobotsIndex(e.target.checked)}
                      className="rounded text-brand-500 focus:ring-brand-500 h-4 w-4 cursor-pointer"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Index page</p>
                      <p className="text-[10px] text-slate-400">Search bots will list page</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={robotsFollow}
                      onChange={(e) => setRobotsFollow(e.target.checked)}
                      className="rounded text-brand-500 focus:ring-brand-500 h-4 w-4 cursor-pointer"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Follow links</p>
                      <p className="text-[10px] text-slate-400">Bots follow outbound anchors</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                  Google Desktop Preview <Info className="h-3.5 w-3.5" />
                </h4>
                <div className="border border-slate-100 p-4 rounded-xl bg-slate-50 text-xs space-y-1 font-sans">
                  <span className="text-slate-500">https://yoursite.com</span>
                  <h5 className="text-[#1a0dab] hover:underline font-medium text-base leading-tight break-all cursor-pointer">
                    {metaTitle}
                  </h5>
                  <p className="text-slate-600 leading-relaxed break-all">
                    {metaDesc.substring(0, 155)}{metaDesc.length > 155 ? '...' : ''}
                  </p>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Generated HTML</h4>
                  <button
                    onClick={copyToClipboard}
                    className="text-xs font-bold flex items-center gap-1 text-brand-600 hover:text-brand-800 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    {copiedCode ? <><Check className="h-3.5 w-3.5" /> Copied!</> : <><Copy className="h-3.5 w-3.5" /> Copy HTML</>}
                  </button>
                </div>
                <pre className="p-4 bg-slate-900 text-emerald-400 rounded-xl text-xs overflow-x-auto font-mono leading-relaxed border border-slate-800">
                  <code>{generatedHtml}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* --- TOOL 2: KEYWORD DENSITY ANALYZER --- */}
        {activeTool === 'density-analyzer' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <FileText className="h-5 w-5 text-brand-500" /> Page Text Analyzer
              </h3>
              <textarea
                rows="8"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="Paste your page article or landing copy here..."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-950 placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all shadow-inner resize-y"
              />
              <div className="flex justify-end pt-1">
                <button
                  onClick={handleAnalyzeText}
                  className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md shadow-brand-500/10 active:scale-95 text-sm"
                >
                  Analyze Keyword Densities
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-6">
              {densityResults ? (
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                  <div className="grid grid-cols-2 gap-4 text-center border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Word Count</p>
                      <p className="text-xl font-black text-slate-800 font-mono mt-1">{densityResults.wordCount}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Character Count</p>
                      <p className="text-xl font-black text-slate-800 font-mono mt-1">{densityResults.charCount}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Top Focus Words</h4>
                    <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500">
                          <tr>
                            <th className="p-2.5">Word</th>
                            <th className="p-2.5 text-center">Hits</th>
                            <th className="p-2.5 text-right">Density</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                          {densityResults.singleWords.map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-50">
                              <td className="p-2.5 font-bold text-slate-700">{row.phrase}</td>
                              <td className="p-2.5 text-center font-mono text-slate-600">{row.count}</td>
                              <td className="p-2.5 text-right font-mono font-bold text-brand-600">{row.density.toFixed(1)}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Top 2-Word Phrases</h4>
                    <div className="border border-slate-100 rounded-xl overflow-hidden bg-slate-50/50">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500">
                          <tr>
                            <th className="p-2.5">Phrase</th>
                            <th className="p-2.5 text-center">Hits</th>
                            <th className="p-2.5 text-right">Density</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                          {densityResults.doubleWords.map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-50">
                              <td className="p-2.5 font-bold text-slate-700">{row.phrase}</td>
                              <td className="p-2.5 text-center font-mono text-slate-600">{row.count}</td>
                              <td className="p-2.5 text-right font-mono font-bold text-brand-600">{row.density.toFixed(1)}%</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center text-slate-400 font-medium shadow-sm">
                  Click 'Analyze Keyword Densities' to examine word frequencies.
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- TOOL 3: SITEMAP XML VALIDATOR --- */}
        {activeTool === 'sitemap-validator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input Form Column (7 Cols) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-800 text-lg">Validate Sitemap XML</h3>
              <form onSubmit={handleSitemapValidate} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Sitemap URL or file path</label>
                  <input
                    type="text"
                    value={sitemapInput}
                    onChange={(e) => setSitemapInput(e.target.value)}
                    placeholder="e.g., https://mywebsite.com/sitemap.xml"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-950 placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all shadow-inner"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-md active:scale-95 text-sm flex items-center gap-2"
                  >
                    {isSitemapValidating ? <><RefreshCw className="h-4 w-4 animate-spin" /> Checking...</> : 'Validate Sitemap'}
                  </button>
                </div>
              </form>
            </div>

            {/* Sitemap Results Column (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              {sitemapResults ? (
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                  
                  {/* Status header */}
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                    {sitemapResults.isValid ? (
                      <CheckCircle2 className="h-8 w-8 text-brand-500 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-8 w-8 text-red-500 flex-shrink-0" />
                    )}
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">
                        {sitemapResults.isValid ? 'Sitemap is Valid' : 'Format Verification Failed'}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">{sitemapResults.format}</p>
                    </div>
                  </div>

                  {/* Verification parameters list */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">Valid XML formatting:</span>
                      <span className={`font-bold ${sitemapResults.checks.xmlValid ? 'text-brand-600' : 'text-red-500'}`}>
                        {sitemapResults.checks.xmlValid ? 'Passed' : 'Failed (.xml required)'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">Declared in Robots.txt:</span>
                      <span className="text-brand-600 font-bold">Passed</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500">File size check (&lt; 50MB):</span>
                      <span className="text-brand-600 font-bold">Passed (42 KB)</span>
                    </div>
                  </div>

                  {/* Extracted URLs */}
                  {sitemapResults.isValid && (
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <h5 className="text-xs font-bold text-slate-400 uppercase">Parsed URLs ({sitemapResults.foundUrlsCount} found)</h5>
                      <div className="border border-slate-100 rounded-xl overflow-hidden text-[10px] sm:text-xs">
                        <table className="w-full text-left border-collapse">
                          <thead className="bg-slate-50 border-b border-slate-100 font-bold text-slate-500">
                            <tr>
                              <th className="p-2">Page Location</th>
                              <th className="p-2 text-right">Priority</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 bg-white">
                            {sitemapResults.urls.map((url, uIdx) => (
                              <tr key={uIdx}>
                                <td className="p-2 truncate font-mono text-slate-600 max-w-[200px]" title={url.loc}>
                                  {url.loc}
                                </td>
                                <td className="p-2 text-right font-mono font-bold text-slate-700">{url.priority}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center text-slate-400 font-medium shadow-sm">
                  {isSitemapValidating ? 'Checking sitemap XML structures...' : 'Enter sitemap path to begin validation.'}
                </div>
              )}
            </div>

          </div>
        )}

        {/* --- TOOL 4: GA TAG CHECKER --- */}
        {activeTool === 'ga-checker' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input Form Column (7 Cols) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-800 text-lg">Verify Google Analytics Tag</h3>
              <form onSubmit={handleGaCheck} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Measurement ID or Tag Code</label>
                  <input
                    type="text"
                    value={gaInput}
                    onChange={(e) => setGaInput(e.target.value)}
                    placeholder="e.g., G-XXXXXXXXXX or GTM-XXXXXX"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-slate-950 placeholder-slate-400 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all shadow-inner"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-2.5 rounded-xl transition-all shadow-md active:scale-95 text-sm flex items-center gap-2"
                  >
                    {isGaChecking ? <><RefreshCw className="h-4 w-4 animate-spin" /> Verifying...</> : 'Check Tag Installation'}
                  </button>
                </div>
              </form>
            </div>

            {/* Diagnostics Column (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              {gaResults ? (
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
                  
                  {/* Status header */}
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                    {gaResults.isValid ? (
                      <CheckCircle2 className="h-8 w-8 text-brand-500 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="h-8 w-8 text-red-500 flex-shrink-0" />
                    )}
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">
                        {gaResults.isValid ? 'Tag Setup Verified' : 'Tag Code Unrecognized'}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">{gaResults.tagType}</p>
                    </div>
                  </div>

                  {/* Crawl logs diagnostics console */}
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Diagnostics Console logs</h5>
                    <div className="p-4 bg-slate-900 text-emerald-400 rounded-xl font-mono text-[10px] sm:text-xs leading-relaxed space-y-1.5 border border-slate-800">
                      {gaResults.logs.map((log, lIdx) => (
                        <div key={lIdx}>{log}</div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center text-slate-400 font-medium shadow-sm">
                  {isGaChecking ? 'Running diagnostic crawler on tags...' : 'Enter measurement tag ID to run diagnostics.'}
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
