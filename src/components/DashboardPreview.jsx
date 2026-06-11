import React, { useState } from 'react';
import { LayoutDashboard, CheckSquare, Search, Award, ShieldAlert, ArrowUpRight, BarChart, ChevronRight } from 'lucide-react';

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', name: 'Dashboard Overview', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'technical', name: 'Technical SEO Audit', icon: <ShieldAlert className="h-4 w-4" /> },
    { id: 'content', name: 'Content Optimization', icon: <CheckSquare className="h-4 w-4" /> },
    { id: 'keywords', name: 'Keyword Tracker', icon: <BarChart className="h-4 w-4" /> }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Take a look inside SiteGuru
          </h2>
          <p className="text-lg text-slate-500">
            See how SiteGuru formats audits into an intuitive, prioritized workspace. Switch between sections to explore how we audit your website.
          </p>
        </div>

        {/* Dashboard Mockup Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-slate-200 rounded-2xl shadow-2xl overflow-hidden bg-slate-950/5 p-2 sm:p-4">
          
          {/* Sidebar Tabs (3 Cols on Desktop) */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 scrollbar-none">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 text-left w-full ${
                  activeTab === tab.id
                    ? 'bg-slate-900 text-white shadow-lg'
                    : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-100'
                }`}
              >
                {tab.icon}
                <span className="flex-grow">{tab.name}</span>
                <ChevronRight className={`h-4 w-4 hidden lg:block transition-transform ${activeTab === tab.id ? 'translate-x-1' : 'opacity-40'}`} />
              </button>
            ))}
          </div>

          {/* Main Dashboard Screen (9 Cols on Desktop) */}
          <div className="lg:col-span-9 bg-white border border-slate-100 rounded-2xl shadow-sm p-4 sm:p-8 min-h-[420px] relative overflow-hidden transition-all duration-300">
            
            {/* Mock Dashboard Topbar */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6 text-xs text-slate-400 font-semibold">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Domain: siteguru.co (production)</span>
              </div>
              <div className="bg-slate-50 px-2 py-1 rounded border border-slate-100 font-mono">
                Last checked: 12m ago
              </div>
            </div>

            {/* TAB CONTENT: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex flex-col sm:flex-row gap-6 items-center border-b border-slate-100 pb-6">
                  {/* Score circle */}
                  <div className="relative h-28 w-28 flex-shrink-0 flex items-center justify-center bg-slate-50 rounded-full border border-slate-100">
                    <svg className="absolute w-full h-full transform -rotate-90">
                      <circle cx="56" cy="56" r="48" stroke="#f1f5f9" strokeWidth="6" fill="transparent" />
                      <circle cx="56" cy="56" r="48" stroke="#10b981" strokeWidth="6" fill="transparent"
                              strokeDasharray="301" strokeDashoffset="54" />
                    </svg>
                    <div className="text-center">
                      <span className="text-2xl font-black font-mono text-slate-800">82%</span>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Health</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-center sm:text-left">
                    <h4 className="text-lg font-bold text-slate-800">Your prioritized SEO checklist</h4>
                    <p className="text-sm text-slate-500 font-medium">
                      SiteGuru analyzed 86 pages. You have <span className="text-amber-500 font-bold">2 urgent tasks</span> and <span className="text-slate-800 font-bold">5 optimization opportunities</span>.
                    </p>
                  </div>
                </div>

                {/* Priorities checklist */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3.5 bg-red-50/20 border border-red-100 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="h-6 w-6 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-xs font-black font-mono">!</span>
                      <span className="text-sm font-bold text-slate-800">Fix 3 broken links (404 errors)</span>
                    </div>
                    <span className="text-xs bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded">Urgent</span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-amber-50/20 border border-amber-100 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="h-6 w-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold font-mono">!</span>
                      <span className="text-sm font-bold text-slate-800">Add H1 headings to 5 service pages</span>
                    </div>
                    <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">Medium</span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl opacity-75">
                    <div className="flex items-center gap-3">
                      <span className="h-6 w-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-bold font-mono">✓</span>
                      <span className="text-sm font-semibold text-slate-600 line-through">SSL certificate verification</span>
                    </div>
                    <span className="text-xs bg-brand-100 text-brand-800 font-bold px-2 py-0.5 rounded">Passed</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: TECHNICAL */}
            {activeTab === 'technical' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <h5 className="font-bold text-slate-700 text-sm">Robots.txt & Sitemaps</h5>
                    <p className="text-xs text-slate-500">Sitemap declared and reachable by Googlebot.</p>
                    <span className="inline-block text-[10px] bg-brand-100 text-brand-800 font-bold px-2 py-0.5 rounded mt-2">Active</span>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <h5 className="font-bold text-slate-700 text-sm">Speed Check (LCP)</h5>
                    <p className="text-xs text-slate-500">Largest Contentful Paint is 1.8s (Good status).</p>
                    <span className="inline-block text-[10px] bg-brand-100 text-brand-800 font-bold px-2 py-0.5 rounded mt-2">Fast</span>
                  </div>
                </div>

                <div className="border border-slate-100 rounded-xl p-4 space-y-3">
                  <h5 className="font-bold text-slate-800 text-sm">Indexed Status Summary</h5>
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex-grow bg-slate-100 h-2.5 rounded-full overflow-hidden flex">
                      <div className="bg-brand-500 h-full w-[90%]" />
                      <div className="bg-amber-400 h-full w-[10%]" />
                    </div>
                    <span className="font-semibold text-slate-600">86 Pages total</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 font-semibold pt-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-brand-500" /> 78 Indexed pages
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-amber-400" /> 8 Excluded pages (Noindex)
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: CONTENT */}
            {activeTab === 'content' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-xl flex items-center justify-between gap-4">
                  <div>
                    <h5 className="font-bold text-amber-900 text-sm">Page titles are too long</h5>
                    <p className="text-xs text-slate-500 mt-0.5">3 pages have titles exceeding 60 characters, which may get truncated in Google.</p>
                  </div>
                  <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-1 rounded">Fix 3 Pages</span>
                </div>

                <div className="border border-slate-100 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-50 font-bold border-b border-slate-100 text-slate-500">
                      <tr>
                        <th className="p-3">Page Path</th>
                        <th className="p-3">H1 Header</th>
                        <th className="p-3">Title Length</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 text-slate-700">
                      <tr>
                        <td className="p-3 font-mono font-medium text-slate-800">/home</td>
                        <td className="p-3 text-brand-600 font-semibold">✓ Custom Web App</td>
                        <td className="p-3 text-brand-600 font-semibold">✓ 52 chars</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-medium text-slate-800">/blog/seo-audit-checklist</td>
                        <td className="p-3 text-brand-600 font-semibold">✓ Checklist Guide</td>
                        <td className="p-3 text-amber-600 font-semibold">⚠️ 72 chars (Too Long)</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono font-medium text-slate-800">/features/technical-check</td>
                        <td className="p-3 text-brand-600 font-semibold">✓ Technical Details</td>
                        <td className="p-3 text-brand-600 font-semibold">✓ 45 chars</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB CONTENT: KEYWORDS */}
            {activeTab === 'keywords' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Top Keyword</p>
                    <p className="text-sm font-bold text-slate-800 mt-1">SEO Audit Tool</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Avg. Position</p>
                    <p className="text-sm font-bold text-brand-600 mt-1"># 3.4 (+1.2)</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Monthly Clicks</p>
                    <p className="text-sm font-bold text-slate-800 mt-1">4.5K Clicks</p>
                  </div>
                </div>

                {/* Keyword list mockup */}
                <div className="border border-slate-100 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-50 font-bold border-b border-slate-100 text-slate-500">
                      <tr>
                        <th className="p-3">Tracked Query</th>
                        <th className="p-3">Rank Pos</th>
                        <th className="p-3">Change</th>
                        <th className="p-3">Traffic Share</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 text-slate-700">
                      <tr>
                        <td className="p-3 font-semibold text-slate-800">seo tool for marketers</td>
                        <td className="p-3 font-mono font-medium"># 2.1</td>
                        <td className="p-3 text-brand-600 font-bold">▲ 2</td>
                        <td className="p-3 font-mono">34.2%</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-800">onpage seo checker</td>
                        <td className="p-3 font-mono font-medium"># 4.5</td>
                        <td className="p-3 text-slate-400 font-bold">--</td>
                        <td className="p-3 font-mono">18.5%</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-800">site auditor software</td>
                        <td className="p-3 font-mono font-medium"># 8.2</td>
                        <td className="p-3 text-red-500 font-bold">▼ 1</td>
                        <td className="p-3 font-mono">12.1%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
