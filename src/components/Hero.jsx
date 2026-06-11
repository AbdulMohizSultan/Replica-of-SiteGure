import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Star } from 'lucide-react';

export default function Hero({ onStartAudit }) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a website URL');
      return;
    }
    setError('');
    // Strip http:// or https:// if present, or just pass it directly
    let cleanUrl = url.trim();
    if (!/^https?:\/\//i.test(cleanUrl)) {
      cleanUrl = 'https://' + cleanUrl;
    }
    onStartAudit(cleanUrl);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 py-16 lg:py-24">
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-brand-50/70 blur-3xl opacity-60" />
      <div className="absolute bottom-10 left-10 -z-10 h-80 w-80 rounded-full bg-blue-50/70 blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content and Form */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-semibold tracking-wide justify-center mx-auto lg:mx-0">
              <span className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-500 text-brand-500" />
                ))}
              </span>
              <span>Rated 4.8/5 on G2 & Capterra</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Get an <span className="text-brand-500">SEO to-do list</span> for your website
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Instead of going through pages of complex reports, SiteGuru gives you a prioritized, step-by-step SEO checklist. Know exactly what to fix to increase your Google traffic.
            </p>

            {/* Audit Input Form */}
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto lg:mx-0 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch gap-2.5 p-1.5 bg-white border border-slate-200 rounded-xl shadow-lg focus-within:ring-2 focus-within:ring-brand-400 focus-within:border-brand-400 transition-all">
                <div className="relative flex-grow flex items-center pl-3">
                  <span className="text-slate-400 text-sm font-medium mr-1.5 select-none">https://</span>
                  <input
                    type="text"
                    value={url.replace(/^https?:\/\//i, '')}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="yourwebsite.com"
                    className="w-full bg-transparent border-0 focus:ring-0 p-2 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-3 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95 text-sm"
                >
                  Analyze Website <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {error && <p className="text-red-500 text-xs text-left px-2 font-medium">{error}</p>}
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-slate-500 font-medium pt-1 px-1">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-500" /> 14-day free trial
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-500" /> Setup in 2 minutes
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-500" /> No credit card required
                </span>
              </div>
            </form>

            {/* Logos/Integrations */}
            <div className="border-t border-slate-100 pt-6 space-y-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Integrates with your favorite tools</p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 opacity-60 grayscale hover:opacity-85 hover:grayscale-0 transition-all">
                <span className="text-sm font-extrabold text-slate-800 flex items-center gap-1">
                  <ShieldCheck className="h-5 w-5 text-brand-500" /> Google Search Console
                </span>
                <span className="text-sm font-extrabold text-slate-800 flex items-center gap-1">
                  <ShieldCheck className="h-5 w-5 text-brand-500" /> Google Analytics
                </span>
                <span className="text-sm font-extrabold text-slate-800 flex items-center gap-1">
                  <ShieldCheck className="h-5 w-5 text-brand-500" /> Google PageSpeed
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Mockup Dashboard Card */}
          <div className="lg:col-span-5 relative w-full max-w-md mx-auto lg:max-w-none">
            <div className="bg-white border border-slate-100 rounded-2xl shadow-2xl p-6 relative overflow-hidden ring-1 ring-black/5 animate-fade-in">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">My Website SEO</h3>
                  <p className="text-xs text-slate-400 font-medium">Last crawled: Just now</p>
                </div>
                <div className="bg-brand-50 border border-brand-100 px-3 py-1 rounded-full text-brand-700 font-extrabold text-sm flex items-center gap-1">
                  Score: 82%
                </div>
              </div>

              {/* Checklist Items Mockup */}
              <div className="space-y-4">
                
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 transition-colors">
                  <div className="p-1 rounded-full bg-brand-100 text-brand-600 mt-0.5">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Sitemap and Robots.txt</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Found and fully indexed. Search engines can crawl all your main pages.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-amber-50/50 border border-amber-100 hover:bg-amber-50 transition-colors">
                  <div className="p-1 rounded-full bg-amber-100 text-amber-600 mt-0.5">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm flex items-center gap-1.5">
                      Meta Descriptions Missing
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-bold">Fix</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">3 main service pages do not have meta descriptions. This hurts search click rates.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/50 transition-colors">
                  <div className="p-1 rounded-full bg-brand-100 text-brand-600 mt-0.5">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Structured Data check</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Schema markup matches Article and Product type specifications.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-red-50/30 border border-red-100 hover:bg-red-50/60 transition-colors">
                  <div className="p-1 rounded-full bg-red-100 text-red-600 mt-0.5">
                    <span className="text-xs font-bold font-mono">!</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm flex items-center gap-1.5">
                      Slow Page Loading Speed
                      <span className="text-[10px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-bold">Fix</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">Your home page takes 4.2s to load on mobile. Optimize large images.</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Decorative background element behind mockup */}
            <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl border border-slate-100 bg-slate-50/50" />
          </div>

        </div>
      </div>
    </section>
  );
}
