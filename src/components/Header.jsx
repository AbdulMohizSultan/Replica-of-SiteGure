import React, { useState } from 'react';
import { ChevronDown, Menu, X, Rocket, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.svg';

export default function Header({ onTrialClick, setView, currentView }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (name) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const handleNavClick = (e, targetId, viewName = 'home') => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    // Set view first
    setView(viewName);

    // If targetId is provided, wait slightly for the view to switch to home and then scroll
    if (targetId) {
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={(e) => handleNavClick(e, null, 'home')}>
            <img src={logo} alt="Mohiz Site Logo" className="h-10 w-10" />
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Mohiz <span className="text-brand-500">Site</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#" onClick={(e) => handleNavClick(e, null, 'home')} className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Home
            </a>
            
            {/* Features Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('features')}
                className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                Features <ChevronDown className="h-4 w-4" />
              </button>
              {activeDropdown === 'features' && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                  <div className="absolute left-0 mt-3 w-64 rounded-xl bg-white border border-slate-100 shadow-xl z-20 py-2 ring-1 ring-black ring-opacity-5 animate-in fade-in slide-in-from-top-2 duration-200">
                    <a href="#" onClick={(e) => { handleNavClick(e, 'features', 'home'); setActiveDropdown(null); }} className="block px-4 py-3 hover:bg-slate-50 transition-colors">
                      <p className="text-sm font-semibold text-slate-800">SEO To-Do List</p>
                      <p className="text-xs text-slate-500">Actionable checklist prioritised by impact</p>
                    </a>
                    <a href="#" onClick={(e) => { handleNavClick(e, 'audit-tool', 'home'); setActiveDropdown(null); }} className="block px-4 py-3 hover:bg-slate-50 transition-colors border-t border-slate-50">
                      <p className="text-sm font-semibold text-slate-800">Technical SEO Audit</p>
                      <p className="text-xs text-slate-500">Check sitemaps, canonicals, page speed</p>
                    </a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setView('low-hanging-fruit'); setActiveDropdown(null); }} className="block px-4 py-3 hover:bg-slate-50 transition-colors border-t border-slate-50">
                      <p className="text-sm font-semibold text-brand-600">Low-Hanging Fruits (Tool)</p>
                      <p className="text-xs text-slate-500">Identify page 2 keywords & push rankings up</p>
                    </a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setView('cannibalization-checker'); setActiveDropdown(null); }} className="block px-4 py-3 hover:bg-slate-50 transition-colors border-t border-slate-50">
                      <p className="text-sm font-semibold text-brand-600">Keyword Cannibalization (Tool)</p>
                      <p className="text-xs text-slate-500">Detect and consolidate competing results</p>
                    </a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setView('content-optimizer'); setActiveDropdown(null); }} className="block px-4 py-3 hover:bg-slate-50 transition-colors border-t border-slate-50">
                      <p className="text-sm font-semibold text-brand-600">Content Optimizer (Tool)</p>
                      <p className="text-xs text-slate-500">Draft content with live keyword density checks</p>
                    </a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setView('keyword-tracker'); setActiveDropdown(null); }} className="block px-4 py-3 hover:bg-slate-50 transition-colors border-t border-slate-50">
                      <p className="text-sm font-semibold text-brand-600">Keyword Tracker (Tool)</p>
                      <p className="text-xs text-slate-500">Track GSC rankings with SVG trend charts</p>
                    </a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setView('features-index'); setActiveDropdown(null); }} className="block px-4 py-3 hover:bg-slate-50 border-t border-slate-100 bg-slate-50/50 rounded-b-xl transition-colors">
                      <p className="text-sm font-bold text-brand-600 flex items-center gap-1.5">
                        View All Features <ArrowRight className="h-3.5 w-3.5" />
                      </p>
                    </a>
                  </div>
                </>
              )}
            </div>

            <a href="#" onClick={(e) => handleNavClick(e, 'pricing', 'home')} className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
              Pricing
            </a>

            {/* SEO Academy Dropdown */}
            <div className="relative">
              <button 
                onClick={() => toggleDropdown('academy')}
                className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                SEO Academy <ChevronDown className="h-4 w-4" />
              </button>
              {activeDropdown === 'academy' && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setActiveDropdown(null)} />
                  <div className="absolute left-0 mt-3 w-56 rounded-xl bg-white border border-slate-100 shadow-xl z-20 py-2 ring-1 ring-black ring-opacity-5 animate-in fade-in slide-in-from-top-2 duration-200">
                    <a href="#" onClick={(e) => { e.preventDefault(); setView('checklist'); setActiveDropdown(null); }} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brand-600">SEO Checklist</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setView('free-tools'); setActiveDropdown(null); }} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brand-600">Free Tools</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); setView('blog'); setActiveDropdown(null); }} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brand-600">SEO Blog</a>
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Desktop Right Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors px-3 py-2">
              Log in
            </button>
            <button 
              onClick={() => { setView('home'); onTrialClick(); }}
              className="bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95"
            >
              Start Free Trial
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 p-2 hover:text-brand-500 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white py-4 px-4 space-y-3 shadow-inner">
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, null, 'home')}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-600"
          >
            Home
          </a>
          
          <div className="space-y-1">
            <button 
              onClick={() => toggleDropdown('mobile-features')}
              className="w-full flex justify-between items-center px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span>Features</span>
              <ChevronDown className={`h-4 w-4 transform transition-transform ${activeDropdown === 'mobile-features' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'mobile-features' && (
              <div className="pl-6 space-y-1 bg-slate-50/50 py-2 rounded-lg text-sm font-semibold">
                <a href="#" onClick={(e) => handleNavClick(e, 'features', 'home')} className="block px-3 py-1.5 text-slate-600 hover:text-brand-600">SEO To-Do List</a>
                <a href="#" onClick={(e) => handleNavClick(e, 'audit-tool', 'home')} className="block px-3 py-1.5 text-slate-600 hover:text-brand-600">Technical SEO Audit</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setView('low-hanging-fruit'); }} className="block px-3 py-1.5 text-brand-600 hover:text-brand-600">Low-Hanging Fruits</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setView('cannibalization-checker'); }} className="block px-3 py-1.5 text-brand-600 hover:text-brand-600">Keyword Cannibalization</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setView('content-optimizer'); }} className="block px-3 py-1.5 text-brand-600 hover:text-brand-600">Content Optimizer</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setView('keyword-tracker'); }} className="block px-3 py-1.5 text-brand-600 hover:text-brand-600">Keyword Tracker</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setView('features-index'); }} className="block px-3 py-2 text-brand-500 bg-brand-50 rounded-lg flex items-center gap-1">View All Features <ArrowRight className="h-3 w-3" /></a>
              </div>
            )}
          </div>

          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, 'pricing', 'home')}
            className="block px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-600"
          >
            Pricing
          </a>

          <div className="space-y-1">
            <button 
              onClick={() => toggleDropdown('mobile-academy')}
              className="w-full flex justify-between items-center px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span>SEO Academy</span>
              <ChevronDown className={`h-4 w-4 transform transition-transform ${activeDropdown === 'mobile-academy' ? 'rotate-180' : ''}`} />
            </button>
            {activeDropdown === 'mobile-academy' && (
              <div className="pl-6 space-y-1 bg-slate-50/50 py-2 rounded-lg">
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setView('checklist'); }} className="block px-3 py-1.5 text-sm text-slate-600 hover:text-brand-600">SEO Checklist</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setView('free-tools'); }} className="block px-3 py-1.5 text-sm text-slate-600 hover:text-brand-600">Free Tools</a>
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); setView('blog'); }} className="block px-3 py-1.5 text-sm text-slate-600 hover:text-brand-600">SEO Blog</a>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <button className="w-full py-2.5 text-center font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50">
              Log in
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); setView('home'); onTrialClick(); }}
              className="w-full py-2.5 text-center font-semibold text-white bg-brand-500 rounded-lg hover:bg-brand-600 shadow-md shadow-brand-500/10"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
