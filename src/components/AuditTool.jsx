import React, { useState, useEffect } from 'react';
import { Play, Search, Loader2, CheckCircle2, AlertTriangle, XCircle, ArrowRight, RefreshCw, BarChart2, Globe, FileText, Settings } from 'lucide-react';

export default function AuditTool({ urlInput, onResetUrl }) {
  const [url, setUrl] = useState(urlInput || '');
  const [crawlState, setCrawlState] = useState('idle'); // idle, crawling, completed
  const [progress, setProgress] = useState(0);
  const [crawlStats, setCrawlStats] = useState({
    pagesCrawled: 0,
    headingsFound: 0,
    linksChecked: 0,
    issuesFound: 0,
    currentStep: ''
  });
  const [activeTab, setActiveTab] = useState('todo');

  useEffect(() => {
    if (urlInput) {
      setUrl(urlInput);
      startCrawl(urlInput);
    }
  }, [urlInput]);

  const startCrawl = (targetUrl) => {
    setCrawlState('crawling');
    setProgress(0);
    setCrawlStats({
      pagesCrawled: 0,
      headingsFound: 0,
      linksChecked: 0,
      issuesFound: 0,
      currentStep: 'Resolving DNS & contacting host...'
    });

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 2;
      setProgress(currentProgress);

      if (currentProgress <= 25) {
        setCrawlStats(prev => ({
          ...prev,
          pagesCrawled: Math.min(Math.floor(currentProgress * 1.8), 45),
          currentStep: `Crawling pages: found ${Math.floor(currentProgress * 1.8)} URLs...`
        }));
      } else if (currentProgress <= 50) {
        setCrawlStats(prev => ({
          ...prev,
          headingsFound: Math.min(Math.floor((currentProgress - 25) * 5.2), 130),
          currentStep: 'Parsing page headers (H1-H6) and title elements...'
        }));
      } else if (currentProgress <= 75) {
        setCrawlStats(prev => ({
          ...prev,
          linksChecked: Math.min(Math.floor((currentProgress - 50) * 12.5), 312),
          issuesFound: Math.min(Math.floor((currentProgress - 50) * 0.3), 8),
          currentStep: 'Checking page links for broken anchors and redirects...'
        }));
      } else if (currentProgress < 100) {
        setCrawlStats(prev => ({
          ...prev,
          currentStep: 'Validating SSL certificate, Sitemap.xml, and Robots.txt...'
        }));
      } else {
        clearInterval(interval);
        setCrawlState('completed');
        setCrawlStats(prev => ({
          ...prev,
          pagesCrawled: 45,
          headingsFound: 130,
          linksChecked: 312,
          issuesFound: 8,
          currentStep: 'Audit complete!'
        }));
      }
    }, 100);
  };

  const handleAuditSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    let cleanUrl = url.trim();
    if (!/^https?:\/\//i.test(cleanUrl)) {
      cleanUrl = 'https://' + cleanUrl;
    }
    startCrawl(cleanUrl);
  };

  const resetAudit = () => {
    setCrawlState('idle');
    setProgress(0);
    setUrl('');
    if (onResetUrl) onResetUrl();
  };

  return (
    <section id="audit-tool" className="py-20 bg-white border-y border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        {crawlState === 'idle' && (
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Test your site now
            </h2>
            <p className="text-lg text-slate-500">
              Run a quick diagnostic audit. Our tool checks on-page SEO factors, site speed, headings, sitemaps, and content issues.
            </p>
          </div>
        )}

        {/* --- STATE 1: IDLE / INPUT STATE --- */}
        {crawlState === 'idle' && (
          <div className="max-w-2xl mx-auto p-8 rounded-2xl border border-slate-100 bg-slate-50 shadow-xl">
            <form onSubmit={handleAuditSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Website URL</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Search className="h-5 w-5" />
                    </div>
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="e.g. www.mybusiness.com"
                      className="block w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl bg-white text-slate-950 placeholder-slate-400 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:outline-none transition-all shadow-inner"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-7 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95 text-sm"
                  >
                    <Play className="h-4 w-4 fill-white" /> Run Free Audit
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-400 text-center font-medium">
                Takes about 10 seconds. Check keywords, technical setup, and meta details.
              </p>
            </form>
          </div>
        )}

        {/* --- STATE 2: CRAWLING / SCANNING STATE --- */}
        {crawlState === 'crawling' && (
          <div className="max-w-3xl mx-auto p-8 bg-slate-900 text-white rounded-2xl shadow-2xl space-y-8 border border-slate-800 ring-1 ring-white/5 relative overflow-hidden">
            {/* Pulsing neon background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl pulse-glow pointer-events-none" />

            {/* Header info */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10 border-b border-slate-800 pb-6">
              <div>
                <p className="text-brand-400 text-xs font-bold uppercase tracking-wider font-mono">Crawler Active</p>
                <h3 className="text-xl font-bold text-white mt-1 break-all">Auditing: {url}</h3>
              </div>
              <div className="flex items-center gap-2 text-xs bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-full text-slate-300">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-500" />
                <span>Scanning...</span>
              </div>
            </div>

            {/* Progress Bar & Current Action */}
            <div className="space-y-3 relative z-10">
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="text-slate-400 font-mono text-xs">{crawlStats.currentStep}</span>
                <span className="text-brand-400 font-mono text-sm">{progress}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                <div
                  className="bg-gradient-to-r from-brand-500 to-emerald-400 h-full rounded-full transition-all duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Crawl Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
              <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl text-center space-y-1">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Pages Found</p>
                <p className="text-2xl font-black font-mono text-brand-400">{crawlStats.pagesCrawled}</p>
              </div>
              <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl text-center space-y-1">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Headings Checked</p>
                <p className="text-2xl font-black font-mono text-emerald-400">{crawlStats.headingsFound}</p>
              </div>
              <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl text-center space-y-1">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Links Scanned</p>
                <p className="text-2xl font-black font-mono text-blue-400">{crawlStats.linksChecked}</p>
              </div>
              <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-xl text-center space-y-1">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">SEO Issues</p>
                <p className="text-2xl font-black font-mono text-amber-400">{crawlStats.issuesFound}</p>
              </div>
            </div>

          </div>
        )}

        {/* --- STATE 3: COMPLETED / AUDIT REPORT STATE --- */}
        {crawlState === 'completed' && (
          <div className="max-w-5xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in duration-300">
            
            {/* Report Banner */}
            <div className="bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-800">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs bg-brand-500/20 text-brand-400 border border-brand-500/30 px-3 py-1 rounded-full font-bold uppercase tracking-wider font-mono">Report Ready</span>
                  <span className="text-xs text-slate-400 font-mono">Audited: {url}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight">Audit completed for your website</h3>
                <p className="text-sm text-slate-400 max-w-xl">
                  We crawled <span className="text-white font-bold">{crawlStats.pagesCrawled} pages</span> and detected <span className="text-amber-400 font-bold">{crawlStats.issuesFound} SEO issues</span>. Here is your prioritized task list.
                </p>
              </div>

              {/* Circular SEO Score Widget */}
              <div className="flex items-center gap-4 bg-slate-850 p-4 border border-slate-800 rounded-xl flex-shrink-0">
                <div className="relative h-16 w-16 flex items-center justify-center">
                  <svg className="absolute transform -rotate-90 w-full h-full">
                    <circle cx="32" cy="32" r="28" stroke="#1e293b" strokeWidth="5" fill="transparent" />
                    <circle cx="32" cy="32" r="28" stroke="#10b981" strokeWidth="5" fill="transparent"
                            strokeDasharray="175" strokeDashoffset="38" />
                  </svg>
                  <span className="text-lg font-black font-mono text-brand-400">78%</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">SEO Score</h4>
                  <p className="text-xs text-slate-400">Above average (Top 25%)</p>
                </div>
              </div>
            </div>

            {/* Interactive Dashboard Tabs */}
            <div className="border-b border-slate-200 bg-white px-4 sm:px-6 flex gap-1 sm:gap-2 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab('todo')}
                className={`py-4 px-4 font-bold text-sm border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
                  activeTab === 'todo' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" /> SEO To-Do List
              </button>
              <button
                onClick={() => setActiveTab('content')}
                className={`py-4 px-4 font-bold text-sm border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
                  activeTab === 'content' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <FileText className="h-4 w-4" /> Content
              </button>
              <button
                onClick={() => setActiveTab('technical')}
                className={`py-4 px-4 font-bold text-sm border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
                  activeTab === 'technical' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Settings className="h-4 w-4" /> Technical SEO
              </button>
              <button
                onClick={() => setActiveTab('keywords')}
                className={`py-4 px-4 font-bold text-sm border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
                  activeTab === 'keywords' ? 'border-brand-500 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <BarChart2 className="h-4 w-4" /> Keywords (GSC)
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-6 sm:p-8 bg-white min-h-[320px]">
              
              {/* 1. To-Do List */}
              {activeTab === 'todo' && (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Priority Checklist</h4>
                  
                  {/* Task 1 */}
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-amber-50/50 border border-amber-100">
                    <div className="p-1.5 rounded-full bg-amber-100 text-amber-700 mt-0.5">
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between gap-4">
                        <h5 className="font-bold text-slate-800 text-sm">Add missing Meta Descriptions</h5>
                        <span className="text-[10px] font-black uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded">High Impact</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">4 of your main pages don't have descriptions. Google defaults to body snippets, which reduces click-through rates.</p>
                      <div className="mt-3 text-xs bg-white border border-amber-100 p-2.5 rounded-lg text-slate-600 font-mono space-y-1">
                        <div>❌ /services</div>
                        <div>❌ /about-us</div>
                      </div>
                    </div>
                  </div>

                  {/* Task 2 */}
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-red-50/30 border border-red-100">
                    <div className="p-1.5 rounded-full bg-red-100 text-red-700 mt-0.5">
                      <XCircle className="h-4 w-4" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between gap-4">
                        <h5 className="font-bold text-slate-800 text-sm">Slow page load speed on Mobile</h5>
                        <span className="text-[10px] font-black uppercase bg-red-100 text-red-800 px-2 py-0.5 rounded">Critical</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Your home page has a load time of 4.2 seconds on mobile. Aim for under 2.5 seconds to pass Core Web Vitals.</p>
                      <p className="text-xs text-slate-400 mt-2 font-semibold">Advice: Optimize the large background hero images and enable browser caching.</p>
                    </div>
                  </div>

                  {/* Task 3 */}
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="p-1.5 rounded-full bg-brand-100 text-brand-600 mt-0.5">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between gap-4">
                        <h5 className="font-bold text-slate-800 text-sm text-slate-600">Robots.txt & Sitemap settings</h5>
                        <span className="text-[10px] font-black uppercase bg-brand-100 text-brand-800 px-2 py-0.5 rounded">Good</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Sitemap.xml is properly declared in Robots.txt. Search engines are crawling your site correctly.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Content */}
              {activeTab === 'content' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Page Titles</p>
                      <p className="text-2xl font-black mt-1 font-mono text-brand-500">41 / 45</p>
                      <p className="text-xs text-slate-500 mt-1">Correct length (under 60 chars)</p>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Meta Descriptions</p>
                      <p className="text-2xl font-black mt-1 font-mono text-amber-500">41 / 45</p>
                      <p className="text-xs text-slate-500 mt-1">4 pages missing description</p>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">H1 Headings</p>
                      <p className="text-2xl font-black mt-1 font-mono text-brand-500">45 / 45</p>
                      <p className="text-xs text-slate-500 mt-1">Every page has exactly one H1</p>
                    </div>
                  </div>
                  <div className="border border-slate-100 rounded-xl overflow-hidden">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-50 font-bold border-b border-slate-100 text-slate-500">
                        <tr>
                          <th className="p-3">Page Path</th>
                          <th className="p-3">Title Status</th>
                          <th className="p-3">Description Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-slate-700">
                        <tr>
                          <td className="p-3 font-mono font-medium text-slate-900">/</td>
                          <td className="p-3 text-brand-600 font-semibold">✓ Perfect (52 chars)</td>
                          <td className="p-3 text-brand-600 font-semibold">✓ Perfect (148 chars)</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-mono font-medium text-slate-900">/services</td>
                          <td className="p-3 text-brand-600 font-semibold">✓ Perfect (45 chars)</td>
                          <td className="p-3 text-amber-600 font-semibold">⚠️ Missing description</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-mono font-medium text-slate-900">/about-us</td>
                          <td className="p-3 text-brand-600 font-semibold">✓ Perfect (38 chars)</td>
                          <td className="p-3 text-amber-600 font-semibold">⚠️ Missing description</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 3. Technical */}
              {activeTab === 'technical' && (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm">Canonical tags check</h5>
                      <p className="text-xs text-slate-500 mt-0.5">Protects your site from duplicate content penalties.</p>
                    </div>
                    <span className="text-xs bg-brand-100 text-brand-800 px-2.5 py-1 rounded-full font-bold">Passed</span>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm">SSL Certificate and HTTPS</h5>
                      <p className="text-xs text-slate-500 mt-0.5">Valid security certificate active on server.</p>
                    </div>
                    <span className="text-xs bg-brand-100 text-brand-800 px-2.5 py-1 rounded-full font-bold">Passed</span>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm text-slate-700">Broken links check</h5>
                      <p className="text-xs text-slate-500 mt-0.5">Checks internal and outbound hyperlinks.</p>
                    </div>
                    <span className="text-xs bg-brand-100 text-brand-800 px-2.5 py-1 rounded-full font-bold">0 Broken Links</span>
                  </div>
                </div>
              )}

              {/* 4. Keywords (GSC) */}
              {activeTab === 'keywords' && (
                <div className="space-y-6">
                  <div className="bg-brand-50 border border-brand-100 p-4 rounded-xl text-center">
                    <p className="text-sm font-semibold text-brand-800">
                      💡 Connect Google Search Console to unlock exact rankings and search terms!
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      SiteGuru merges crawl audit statistics with search volumes to reveal "low-hanging fruit" keywords.
                    </p>
                  </div>
                  
                  {/* Mock keywords table */}
                  <div className="border border-slate-100 rounded-xl overflow-hidden">
                    <div className="bg-slate-50 p-3 border-b border-slate-100 flex justify-between items-center text-xs font-bold text-slate-500">
                      <span>Mock Search Analytics (Connected Domain Preview)</span>
                      <span className="text-brand-600">Weekly Update</span>
                    </div>
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-100/50 border-b border-slate-100 text-slate-500 font-semibold">
                        <tr>
                          <th className="p-3">Keyword Query</th>
                          <th className="p-3">Avg Position</th>
                          <th className="p-3">Clicks</th>
                          <th className="p-3">CTR</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-slate-700">
                        <tr>
                          <td className="p-3 font-semibold text-slate-900">seo auditor app</td>
                          <td className="p-3 font-mono font-medium"># 4.2</td>
                          <td className="p-3 font-mono">1,240</td>
                          <td className="p-3 font-mono">12.5%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-slate-900">technical check checklist</td>
                          <td className="p-3 font-mono font-medium"># 8.7</td>
                          <td className="p-3 font-mono">512</td>
                          <td className="p-3 font-mono">4.1%</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-slate-900">on page seo audit dashboard</td>
                          <td className="p-3 font-mono font-medium"># 12.1</td>
                          <td className="p-3 font-mono">180</td>
                          <td className="p-3 font-mono">2.8%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>

            {/* Save Report CTA */}
            <div className="bg-slate-50 px-6 py-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <button
                onClick={resetAudit}
                className="text-slate-500 hover:text-slate-800 text-sm font-semibold flex items-center gap-1.5 transition-colors order-2 sm:order-1"
              >
                <RefreshCw className="h-4 w-4" /> Run Another Audit
              </button>
              <button
                className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95 text-sm order-1 sm:order-2"
              >
                Save This Report (Sign up Free) <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
