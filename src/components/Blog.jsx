import React, { useState } from 'react';
import { ChevronLeft, BookOpen, Clock, Calendar, ArrowRight, User } from 'lucide-react';

export default function Blog({ onBack }) {
  const [selectedArticleId, setSelectedArticleId] = useState(null);

  const articles = [
    {
      id: 1,
      title: "How to Write the Perfect Meta Title and Description",
      excerpt: "Learn the character limitations, keyword placement rules, and copywriting strategies to double your organic click-through rates.",
      date: "June 10, 2026",
      readTime: "4 min read",
      author: "SEO Academy Team",
      content: (
        <div className="space-y-6">
          <p className="text-base sm:text-lg leading-relaxed text-slate-700">
            Your meta title and description function as your site's digital billboard. If you rank #1 but have a boring description, search users will click on the competitor below you. Let's look at the absolute guidelines to crafting high-performance tags.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">1. Respect Character Limits</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Google truncates title tags that exceed 60 characters and descriptions exceeding 160 characters. Always write within these guardrails. Aim for 35–55 characters for your title, and 110–150 characters for your description to ensure your full message displays on search result pages.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">2. Prioritize Keyword Placement</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Place your primary focus keyword near the very start of the title tag. If your keyword is "seo audit tool", title your page "SEO Audit Tool for Marketers | MySite" rather than "MySite | The Ultimate Webmaster SEO Audit Tool".
          </p>

          <blockquote className="border-l-4 border-brand-500 bg-slate-50 p-4 rounded-r-xl italic text-sm text-slate-600">
            "Google boldfaces words in the search snippet that match the user's query. Including target terms directly increases visual prominence."
          </blockquote>

          <h2 className="text-xl font-bold text-slate-900 pt-2">3. Draft a Compelling Call to Action</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Your description should contain a clear call to action. Use active verbs like "Download", "Audit", "Find", or "Check out". For example: "Get your free website audit in 2 minutes. No credit card required. Audit your SEO health now!"
          </p>
        </div>
      )
    },
    {
      id: 2,
      title: "Understanding Canonical Tags and Duplicate Content Rules",
      excerpt: "Prevent duplicate content indexing penalties. Master the syntax and use cases for canonical references.",
      date: "June 5, 2026",
      readTime: "5 min read",
      author: "Technical SEO Desk",
      content: (
        <div className="space-y-6">
          <p className="text-base sm:text-lg leading-relaxed text-slate-700">
            Duplicate content is one of the most common technical SEO issues. Search engines get confused when they find identical copy on multiple URLs, causing them to split ranking signals. The canonical tag is your solution.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">What is a Canonical Tag?</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            A canonical tag (`rel="canonical"`) is a line of HTML code added to the {"<head>"} of a web page. It tells search engine crawlers: "Even though this page is accessible at this URL, the master copy is located at this other URL."
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">Why Do Duplicates Occur?</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Often, your server exposes multiple entry paths to the same content. Common causes:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
            <li>Tracking URL parameters: `yoursite.com/page?utm_source=email`</li>
            <li>Alternative protocol listings: `http://yoursite.com` vs `https://yoursite.com`</li>
            <li>Sorting grids on e-commerce sites: `yoursite.com/shop?sort=price`</li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900 pt-2">Syntax and Implementation</h2>
          <pre className="p-4 bg-slate-900 text-emerald-400 rounded-xl text-xs overflow-x-auto font-mono">
            {`<link rel="canonical" href="https://www.yoursite.com/original-page/" />`}
          </pre>
          <p className="text-sm leading-relaxed text-slate-600">
            Ensure canonical references point to absolute URLs (including https:// and www.) rather than relative directories.
          </p>
        </div>
      )
    },
    {
      id: 3,
      title: "A Beginner's Guide to Robots.txt and XML Sitemaps",
      excerpt: "Demystify search crawlers. Learn how to direct Googlebot, block directories, and verify discoverability sitemaps.",
      date: "May 28, 2026",
      readTime: "6 min read",
      author: "Crawl Operations team",
      content: (
        <div className="space-y-6">
          <p className="text-base sm:text-lg leading-relaxed text-slate-700">
            Before search engines can rank your website, they must find and crawl it. Sitemap.xml files act as your map, and Robots.txt serves as your gatekeeper. Let's see how they work.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">1. The Role of the XML Sitemap</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            An XML sitemap is a machine-readable document containing a list of all indexable pages on your site. Rather than hoping Googlebot clicks internal links to find everything, you submit this map directly in Google Search Console to guarantee indexation discoverability.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">2. What is a Robots.txt File?</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Placed at your root directory (`yoursite.com/robots.txt`), this text document instructs web bots which directories they should ignore (e.g. backend log-in portals, checkout carts, or internal search result pages).
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-2">3. Best Practice Directives</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Always declare the exact absolute path to your XML sitemap at the bottom of your Robots.txt file. This helps alternative search engine crawlers find it immediately:
          </p>
          <pre className="p-4 bg-slate-900 text-emerald-400 rounded-xl text-xs overflow-x-auto font-mono">
            {"User-agent: *\nDisallow: /wp-admin/\nDisallow: /checkout/\n\nSitemap: https://www.yoursite.com/sitemap.xml"}
          </pre>
        </div>
      )
    }
  ];

  const activeArticle = articles.find(a => a.id === selectedArticleId);

  return (
    <div className="bg-slate-50 min-h-screen py-8 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Navigation row */}
        <div className="flex items-center justify-between">
          <button
            onClick={selectedArticleId ? () => setSelectedArticleId(null) : onBack}
            className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm"
          >
            <ChevronLeft className="h-4 w-4" /> 
            {selectedArticleId ? 'Back to Blog Hub' : 'Back to Home'}
          </button>
          
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">SEO Academy Blog</span>
          </div>
        </div>

        {/* --- VIEW 1: CATALOGUE LIST --- */}
        {!selectedArticleId && (
          <div className="space-y-8">
            {/* Catalogue header */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-2">
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-brand-500" /> SEO Academy & Blog
              </h1>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                Learn technical search engine optimization directly from the experts. Expand your knowledge on tags, crawler rules, and traffic strategies.
              </p>
            </div>

            {/* Articles List */}
            <div className="space-y-6">
              {articles.map(article => (
                <div 
                  key={article.id}
                  onClick={() => setSelectedArticleId(article.id)}
                  className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer group space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400 font-semibold">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {article.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {article.readTime}</span>
                    <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {article.author}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight group-hover:text-brand-600 transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-brand-600 font-bold group-hover:gap-2.5 transition-all">
                    Read article <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- VIEW 2: ARTICLE DETAIL VIEW --- */}
        {selectedArticleId && activeArticle && (
          <article className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
            
            {/* Meta header */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400 font-semibold border-b border-slate-100 pb-4">
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {activeArticle.date}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {activeArticle.readTime}</span>
              <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {activeArticle.author}</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {activeArticle.title}
            </h1>

            {/* Inner Content HTML */}
            <div className="pt-2">
              {activeArticle.content}
            </div>

            {/* Author box */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-4">
              <div className="h-10 w-10 bg-brand-50 border border-brand-100 rounded-full flex items-center justify-center font-bold text-brand-600">
                SA
              </div>
              <div className="text-xs font-semibold text-slate-500">
                <p className="text-slate-700 font-bold">Written by SiteGuru SEO Academy</p>
                <p className="mt-0.5">Guides and analytics support for web development teams.</p>
              </div>
            </div>

          </article>
        )}

      </div>
    </div>
  );
}
