import React, { useState } from 'react';
import { ChevronLeft, Key, HelpCircle, ChevronDown, ChevronUp, AlertCircle, ArrowRight, Zap } from 'lucide-react';

export default function LowHangingFruit({ onBack, onOptimizeClick }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const lowHangingKeywords = [
    {
      query: "website audit service",
      pagePath: "/services/audit",
      position: 11.2,
      impressions: 12400,
      potentialClicks: 240,
      currentTitle: "Services | Our Audit Information",
      currentDesc: "Explore our web analysis capabilities and technical indexing guides to optimize your website rankings.",
      currentBody: "We offer details on our web analysis capabilities. Web crawling checks HTML tags, titles, headings, and sitemaps. Doing so helps search engine bots crawl your page and index content.",
      actionPlan: [
        { type: "h1", task: "Change H1 heading to include target query", details: "Current H1 is 'Audit Details'. Change it to 'Professional Website Audit Service' to establish exact-match headings." },
        { type: "title", task: "Shorten title and lead with keyword", details: "Current title is too generic. Change to 'Website Audit Service & Optimization | SiteGuru'." },
        { type: "links", task: "Build 2 internal links with keyword anchors", details: "Link to this page from '/blog/sitemaps' using 'website audit service' as anchor text." }
      ]
    },
    {
      query: "on page check tool",
      pagePath: "/features/onpage",
      position: 6.8,
      impressions: 5400,
      potentialClicks: 180,
      currentTitle: "Features | Comprehensive On-Page Audit & Checking Capabilities for Websites",
      currentDesc: "Check on-page SEO issues, heading tag structures, duplicate metadata descriptions, and image alt tags.",
      currentBody: "Inspect page templates to find heading tag structures, duplicate metadata descriptions, and image alt tags. We check these factors to make sure your pages are search engine friendly.",
      actionPlan: [
        { type: "title", task: "Shorten meta title (currently 72 chars)", details: "Your title exceeds 60 characters and gets cut off in Google. Shorten to 'On Page Check Tool & Content Audit | SiteGuru'." },
        { type: "description", task: "Insert keyword into meta description", details: "Add the phrase 'on page check tool' to your meta description. It currently only says 'Check on-page SEO issues'." }
      ]
    },
    {
      query: "technical seo checklist",
      pagePath: "/blog/technical-seo",
      position: 14.5,
      impressions: 9800,
      potentialClicks: 380,
      currentTitle: "A Guide to Technical SEO",
      currentDesc: "A complete guide containing technical index rules, canonical tags, sitemap submission steps, and robots checks.",
      currentBody: "This guide covers sitemaps, robots.txt, SSL certificates, HTTPS protocols, page speed index, and canonical tags. Ensuring these settings are correct is critical to search visibility.",
      actionPlan: [
        { type: "h1", task: "Align H1 tag with focus query", details: "Current H1 is 'A Guide to Technical SEO'. Change it to 'Complete Technical SEO Checklist' to target searches." },
        { type: "density", task: "Increase keyword density from 0% to 1.8%", details: "The phrase 'technical seo checklist' is missing from the body copy. Insert it 2-3 times naturally in the text." }
      ]
    }
  ];

  const toggleExpand = (idx) => {
    if (expandedIndex === idx) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(idx);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Navigation Row */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" /> Back to Home
          </button>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">Quick Wins Finder</span>
          </div>
        </div>

        {/* Title Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Key className="h-8 w-8 text-brand-500" /> Low-Hanging Fruit Keywords
          </h1>
          <p className="text-sm text-slate-500 leading-relaxed font-medium">
            Google Search Console lists keywords where you are currently ranking in **positions 3 to 20** (page 2 or lower page 1). These represent your easiest traffic wins—minor adjustments to page titles or headings can trigger massive jumps to page 1.
          </p>
        </div>

        {/* Table/List Container */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm divide-y divide-slate-100">
          
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 p-5 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
            <div className="col-span-4 pl-8">Keyword Query</div>
            <div className="col-span-3">Target Page</div>
            <div className="col-span-2 text-center">Avg Position</div>
            <div className="col-span-2 text-center">CTR potential</div>
            <div className="col-span-1 text-center">Plan</div>
          </div>

          {/* Table Rows */}
          {lowHangingKeywords.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div key={idx} className="transition-all duration-150">
                
                {/* Clickable Header Row */}
                <div 
                  onClick={() => toggleExpand(idx)}
                  className={`grid grid-cols-1 md:grid-cols-12 p-5 items-center cursor-pointer select-none gap-y-3 gap-x-2 text-sm ${
                    isExpanded ? 'bg-brand-50/20' : 'hover:bg-slate-50/40'
                  }`}
                >
                  {/* Keyword Column */}
                  <div className="col-span-4 flex items-center gap-3 min-w-0">
                    <span className="h-6 w-6 rounded-full bg-brand-100 text-brand-700 flex-shrink-0 flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                    <span className="font-extrabold text-slate-800 truncate">{item.query}</span>
                  </div>

                  {/* Page Path Column */}
                  <div className="col-span-3 font-mono text-xs text-slate-500 truncate md:pl-0 pl-9">
                    {item.pagePath}
                  </div>

                  {/* Avg Position Column */}
                  <div className="col-span-2 text-left md:text-center md:pl-0 pl-9">
                    <span className="text-xs text-slate-400 md:hidden font-bold">Avg Position: </span>
                    <span className="font-bold font-mono text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded">
                      #{item.position}
                    </span>
                  </div>

                  {/* Clicks Potential Column */}
                  <div className="col-span-2 text-left md:text-center md:pl-0 pl-9">
                    <span className="text-xs text-slate-400 md:hidden font-bold">Traffic Potential: </span>
                    <span className="font-bold text-brand-600 flex items-center gap-1 md:justify-center">
                      <Zap className="h-3.5 w-3.5 fill-brand-100 text-brand-500" /> {item.potentialClicks} clicks/mo
                    </span>
                  </div>

                  {/* Accordion Arrow */}
                  <div className="col-span-1 text-right md:text-center md:pl-0 pl-9">
                    <button className="p-1 rounded-lg hover:bg-slate-100 text-slate-400">
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>

                </div>

                {/* Expanded Action Checklist */}
                {isExpanded && (
                  <div className="px-5 pb-6 pl-9 md:pl-14 border-t border-slate-50/50 bg-slate-50/50 py-5 space-y-5 animate-in slide-in-from-top-1 duration-150">
                    <div>
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">SEO Action Plan to Rank on Page 1</h4>
                      
                      {/* Action Plan Checklist */}
                      <div className="space-y-3">
                        {item.actionPlan.map((action, aIdx) => (
                          <div key={aIdx} className="flex items-start gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-xs">
                            <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <h5 className="font-bold text-slate-800 text-xs sm:text-sm">{action.task}</h5>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{action.details}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Optimize Now CTA */}
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => onOptimizeClick(item)}
                        className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95 text-xs sm:text-sm"
                      >
                        Optimize Page Content Now <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>

                  </div>
                )}

              </div>
            );
          })}

        </div>

      </div>
    </div>
  );
}
