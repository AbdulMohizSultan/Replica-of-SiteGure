import React from 'react';
import { ChevronLeft, ShieldAlert, FileText, BarChart, Key, AlertTriangle, Globe, Activity, Settings } from 'lucide-react';

export default function FeaturesPage({ onBack, setView }) {
  const allFeatures = [
    {
      icon: <ShieldAlert className="h-7 w-7 text-brand-600" />,
      title: "Technical SEO Audit",
      desc: "Automatically crawl your website to identify indexation problems, broken redirects, canonical issues, page loading performance bottlenecks, and robots settings errors.",
      buttonText: "Run Audit Crawler",
      targetView: "home" // scroll to crawler
    },
    {
      icon: <Key className="h-7 w-7 text-brand-600" />,
      title: "Low-Hanging Fruits Keywords",
      desc: "Pull queries from GSC ranking in positions 3 to 20. Optimize page headings and meta tags to trigger rapid jumps onto search engine page 1 results.",
      buttonText: "Open Low-Hanging Fruits",
      targetView: "low-hanging-fruit"
    },
    {
      icon: <FileText className="h-7 w-7 text-brand-600" />,
      title: "Content Optimization Editor",
      desc: "Draft articles or page landing copy. Input keywords to analyze title lengths, meta tag character specifications, and keyword density in real-time.",
      buttonText: "Launch Copy Optimizer",
      targetView: "content-optimizer"
    },
    {
      icon: <AlertTriangle className="h-7 w-7 text-brand-600" />,
      title: "Keyword Cannibalization Checker",
      desc: "Find keywords where multiple pages on your website compete with each other for traffic. Consolidate pages or add canonicals to restore ranking focus.",
      buttonText: "Run Cannibalization Check",
      targetView: "cannibalization-checker"
    },
    {
      icon: <BarChart className="h-7 w-7 text-brand-600" />,
      title: "Keyword Rank Tracker",
      desc: "Monitor focus keywords over time. Inspect average search position ranking, monthly impressions, and CTR charts powered by GSC data integration.",
      buttonText: "Open Rank Tracker",
      targetView: "keyword-tracker"
    },
    {
      icon: <Globe className="h-7 w-7 text-brand-600" />,
      title: "Sitemap XML Validator",
      desc: "Check sitemap syntax structures, locate index declarations, search for robots tags, and list parsed site URLs to guarantee crawler visibility.",
      buttonText: "Launch Sitemap Checker",
      targetView: "free-tools"
    },
    {
      icon: <Activity className="h-7 w-7 text-brand-600" />,
      title: "Google Analytics Tag Checker",
      desc: "Scan HTML header setups to verify tracking scripts installation. Supports checks for GA4 tag syntax formats and diagnostic log output.",
      buttonText: "Open GA Tag Checker",
      targetView: "free-tools"
    }
  ];

  const handleLaunch = (viewName) => {
    setView(viewName);
    if (viewName === 'home') {
      // Wait to transition home then scroll down to audit tool
      setTimeout(() => {
        const auditElement = document.getElementById('audit-tool');
        if (auditElement) {
          auditElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Navigation Bar */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Platform Capabilities</span>
          </div>
        </div>

        {/* Header Title Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Settings className="h-8 w-8 text-brand-500" /> SiteGuru Platform Features Index
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            Explore the diagnostic audits, tracking platforms, and optimizations tools integrated into the SiteGuru workspace. Click any card to launch the interactive utility.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allFeatures.map((feat, idx) => (
            <div 
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon */}
                <div className="inline-flex p-3 rounded-xl bg-brand-50 border border-brand-100">
                  {feat.icon}
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 tracking-tight">{feat.title}</h3>
                
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                  {feat.desc}
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => handleLaunch(feat.targetView)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl transition-colors active:scale-95"
                >
                  {feat.buttonText}
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
