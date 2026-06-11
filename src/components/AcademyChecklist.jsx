import React, { useState } from 'react';
import { ChevronLeft, CheckCircle2, ListChecks, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function AcademyChecklist({ onBack }) {
  const [activeCategory, setActiveCategory] = useState('basics');
  const [expandedIndex, setExpandedIndex] = useState(null);

  const [checklistItems, setChecklistItems] = useState([
    // Category: Basics
    {
      id: 1,
      category: 'basics',
      title: "Set up Google Search Console",
      desc: "GSC is the single most important free SEO tool. It lets you monitor how Google crawls your site, view exact search queries driving traffic, and see ranking positions.",
      completed: false
    },
    {
      id: 2,
      category: 'basics',
      title: "Install Google Analytics 4 (GA4)",
      desc: "Track user behavior on your site. See which pages get visitors, how long they stay, and if they convert into customers.",
      completed: false
    },
    {
      id: 3,
      category: 'basics',
      title: "Create and submit an XML Sitemap",
      desc: "A sitemap lists all your important pages. Submit it to Google Search Console to tell search engines exactly where to find your content.",
      completed: false
    },
    {
      id: 4,
      category: 'basics',
      title: "Configure a Robots.txt file",
      desc: "This text file tells crawler bots which parts of your website they are allowed to crawl, and which directories they should ignore.",
      completed: false
    },
    
    // Category: Technical
    {
      id: 5,
      category: 'technical',
      title: "Activate an SSL certificate (HTTPS)",
      desc: "Google ranks HTTPS sites higher. SSL protects user data and ensures browsers do not display a 'Not Secure' warning to visitors.",
      completed: false
    },
    {
      id: 6,
      category: 'technical',
      title: "Implement Canonical Tags",
      desc: "Canonical tags prevent duplicate content issues by telling search engines which version of a page is the original master copy.",
      completed: false
    },
    {
      id: 7,
      category: 'technical',
      title: "Verify mobile responsiveness",
      desc: "Google crawls the mobile version of your site first. Make sure your design, font sizes, and buttons load perfectly on all mobile devices.",
      completed: false
    },
    {
      id: 8,
      category: 'technical',
      title: "Optimize for Core Web Vitals",
      desc: "Verify load speed metrics: Largest Contentful Paint (LCP under 2.5s), Cumulative Layout Shift (CLS under 0.1), and Interaction to Next Paint (INP under 200ms).",
      completed: false
    },

    // Category: On-Page
    {
      id: 9,
      category: 'onpage',
      title: "Optimize Title Tags (Meta Titles)",
      desc: "Keep titles between 30 and 60 characters. Place your primary target keyword near the beginning of the title.",
      completed: false
    },
    {
      id: 10,
      category: 'onpage',
      title: "Write compelling Meta Descriptions",
      desc: "Descriptions should be between 110 and 160 characters. Write an active sales copy summarizing the page and include a CTA to boost click rates.",
      completed: false
    },
    {
      id: 11,
      category: 'onpage',
      title: "Add exactly one H1 tag per page",
      desc: "The H1 tag is the main heading. Each page must have exactly one H1 tag containing your primary keyword. Avoid multiple H1 tags.",
      completed: false
    },
    {
      id: 12,
      category: 'onpage',
      title: "Use logical H2-H4 heading hierarchy",
      desc: "Organize subtopics with H2 and H3 tags. Think of headings like a book table of contents, providing a clean nested outline.",
      completed: false
    },

    // Category: Content
    {
      id: 13,
      category: 'content',
      title: "Write descriptive Alt tags for images",
      desc: "Search bots cannot read images. Add descriptive 'alt' tags to images using focus terms so they index on Google Image Search.",
      completed: false
    },
    {
      id: 14,
      category: 'content',
      title: "Avoid thin content pages",
      desc: "Make sure all indexable pages contain at least 250-300 words of unique, high-quality copy. Delete or redirect low-value empty pages.",
      completed: false
    },
    {
      id: 15,
      category: 'content',
      title: "Audit internal link structures",
      desc: "Link related articles together to distribute PageRank throughout your domain. Make sure anchor texts use descriptive keywords.",
      completed: false
    }
  ]);

  const toggleComplete = (itemId) => {
    setChecklistItems(
      checklistItems.map(item => 
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const toggleExpand = (idx) => {
    if (expandedIndex === idx) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(idx);
    }
  };

  const totalCompleted = checklistItems.filter(i => i.completed).length;
  const totalItems = checklistItems.length;
  const progressPercent = Math.round((totalCompleted / totalItems) * 100);

  const categories = [
    { id: 'basics', name: 'SEO Basics' },
    { id: 'technical', name: 'Technical SEO' },
    { id: 'onpage', name: 'On-Page SEO' },
    { id: 'content', name: 'Content Strategy' }
  ];

  const filteredItems = checklistItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        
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
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">SEO Academy Toolkit</span>
          </div>
        </div>

        {/* Title & Progress Banner */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <ListChecks className="h-8 w-8 text-brand-500" /> Interactive SEO Audit Checklist
            </h1>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              A comprehensive step-by-step roadmap to check off items and ensure your site satisfies Google ranking criteria. Expand tasks to learn the details.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
            <div className="flex justify-between items-center text-sm font-bold text-slate-700">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-500" /> Overall Progress
              </span>
              <span className="font-mono text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                {totalCompleted} / {totalItems} Tasks ({progressPercent}%)
              </span>
            </div>
            
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-brand-500 h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {progressPercent === 100 && (
              <p className="text-xs text-brand-600 font-extrabold text-center pt-1 animate-bounce">
                🎉 Incredible job! Your website SEO foundation is officially complete.
              </p>
            )}
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setExpandedIndex(null); }}
              className={`px-5 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all duration-200 border ${
                activeCategory === cat.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-50 border-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Checklist Accordion */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm divide-y divide-slate-100">
          {filteredItems.map((item, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div 
                key={item.id}
                className={`transition-colors duration-150 ${
                  item.completed ? 'bg-slate-50/40' : 'hover:bg-slate-50/20'
                }`}
              >
                {/* Header click row */}
                <div 
                  onClick={() => toggleExpand(index)}
                  className="flex items-center justify-between p-5 cursor-pointer select-none gap-4"
                >
                  <div className="flex items-center gap-4 flex-grow min-w-0">
                    
                    {/* Checkbox wrapper */}
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleComplete(item.id)}
                      onClick={(e) => e.stopPropagation()} // prevent expanding row on clicking checkbox
                      className="h-5 w-5 rounded border-slate-300 text-brand-500 focus:ring-brand-500 cursor-pointer h-5 w-5"
                    />
                    
                    <span 
                      className={`text-sm sm:text-base font-semibold truncate ${
                        item.completed ? 'text-slate-400 line-through' : 'text-slate-800'
                      }`}
                    >
                      {item.title}
                    </span>

                  </div>
                  
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleComplete(item.id);
                      }}
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded cursor-pointer ${
                        item.completed ? 'bg-brand-100 text-brand-800' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {item.completed ? 'Done' : 'Pending'}
                    </span>
                    {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                  </div>
                </div>

                {/* Details Accordion Panel */}
                {isExpanded && (
                  <div className="px-5 pb-5 pl-14 text-xs sm:text-sm text-slate-500 leading-relaxed font-medium border-t border-slate-50/50 pt-2 animate-in slide-in-from-top-1 duration-150">
                    <p>{item.desc}</p>
                    <div className="mt-3.5 flex items-center gap-1 text-[11px] font-bold text-slate-400">
                      <HelpCircle className="h-3.5 w-3.5" /> Best practice checklist item by SiteGuru.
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
