import React from 'react';
import logo from '../assets/logo.svg';

export default function Footer({ onTrialClick, setView }) {
  
  const handleFooterLinkClick = (e, href, viewName = 'home') => {
    // If it's a section anchor link, handle the scroll helper
    if (href.startsWith('#')) {
      e.preventDefault();
      setView('home');
      setTimeout(() => {
        const element = document.getElementById(href.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else if (viewName !== 'home') {
      e.preventDefault();
      setView(viewName);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "#features", view: "home" },
        { name: "Pricing", href: "#pricing", view: "home" },
        { name: "SEO Audit Tool", href: "#audit-tool", view: "home" },
        { name: "Low-Hanging Fruits (Tool)", href: "", view: "low-hanging-fruit" },
        { name: "Content Optimizer (Tool)", href: "", view: "content-optimizer" },
        { name: "Keyword Tracker (Tool)", href: "", view: "keyword-tracker" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "SEO Academy", href: "", view: "blog" },
        { name: "SEO Blog", href: "", view: "blog" },
        { name: "SEO Checklist", href: "", view: "checklist" },
        { name: "Free Tools Suite", href: "", view: "free-tools" }
      ]
    },
    {
      title: "Comparisons",
      links: [
        { name: "vs Ahrefs", href: "#pricing", view: "home" },
        { name: "vs Semrush", href: "#pricing", view: "home" },
        { name: "vs Screaming Frog", href: "#pricing", view: "home" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "#features", view: "home" },
        { name: "Contact Support", href: "mailto:support@siteguru.co", view: "home" }
      ]
    }
  ];

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 pb-12 border-b border-slate-800">
          
          {/* Logo & Call to Action (Spans 2 columns on large screens) */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-white">
              <img src={logo} alt="Mohiz Site Logo" className="h-8 w-8" />
              <span className="text-lg font-bold tracking-tight">
                Mohiz <span className="text-brand-500">Site</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              We help online marketers, agencies, and webmasters optimize their search presence through a prioritized, simple SEO checklist.
            </p>
            <div>
              <button 
                onClick={() => { setView('home'); onTrialClick(); }}
                className="bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-all active:scale-95 shadow-md shadow-brand-500/10"
              >
                Start Free Trial
              </button>
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((col, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a 
                      href={link.href || '#'}
                      onClick={(e) => handleFooterLinkClick(e, link.href, link.view)}
                      className="text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom Section: Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 Mohiz Site. Recreated project using React + Tailwind CSS.</p>
          
          <div className="flex items-center gap-4">
            {/* Twitter / X Icon */}
            <a href="#" className="p-2 rounded-full hover:bg-slate-800 hover:text-white transition-colors">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn Icon */}
            <a href="#" className="p-2 rounded-full hover:bg-slate-800 hover:text-white transition-colors">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
              </svg>
            </a>
            {/* GitHub Icon */}
            <a href="#" className="p-2 rounded-full hover:bg-slate-800 hover:text-white transition-colors">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
