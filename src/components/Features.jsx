import React from 'react';
import { ListChecks, ShieldCheck, FileText, BarChart2, Bell, Users, Check } from 'lucide-react';

export default function Features() {
  const featuresList = [
    {
      icon: <ListChecks className="h-6 w-6 text-brand-600" />,
      title: "Prioritized SEO To-Do List",
      desc: "No more searching through spreadsheets. We analyze your website and provide a prioritized list of tasks to improve your SEO, starting with what moves the needle most."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-brand-600" />,
      title: "Technical SEO Audit",
      desc: "Our crawler checks everything under the hood: indexability, canonical tags, redirects, sitemaps, robots.txt files, and SSL setup so search engines can read your site easily."
    },
    {
      icon: <FileText className="h-6 w-6 text-brand-600" />,
      title: "Content & Tag Optimization",
      desc: "Optimize on-page factors easily. Spot page titles that are too long, duplicate descriptions, weak headings, missing image alt attributes, and thin content."
    },
    {
      icon: <BarChart2 className="h-6 w-6 text-brand-600" />,
      title: "Rank Tracking & Keyword Insights",
      desc: "Link your Google Search Console account. See which search queries drive traffic, track keyword positions, and discover low-hanging fruit keywords to target next."
    },
    {
      icon: <Bell className="h-6 w-6 text-brand-600" />,
      title: "Weekly Crawls & Alerts",
      desc: "SEO isn't a one-time job. SiteGuru audits your site automatically every week. If anything breaks or search traffic changes significantly, we will send you an email alert."
    },
    {
      icon: <Users className="h-6 w-6 text-brand-600" />,
      title: "White-Label Reports & Seats",
      desc: "Perfect for marketing agencies. Customize reports with your own logo, share live online audit dashboards with clients, and invite unlimited team members or client users."
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 relative scroll-mt-20">
      {/* Subtle background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 h-72 w-72 rounded-full bg-emerald-50/60 blur-3xl opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Stop guessing, start optimizing
          </h2>
          <p className="text-lg text-slate-500">
            SiteGuru guides you through the SEO maze. We run the audits and analyze your data, giving you simple and actionable step-by-step instructions.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, idx) => (
            <div 
              key={idx}
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className="inline-flex p-3 rounded-xl bg-brand-50 border border-brand-100 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300">
                  <span className="group-hover:text-white transition-colors duration-300">
                    {React.cloneElement(feature.icon, {
                      className: "h-6 w-6 text-brand-600 group-hover:text-white transition-colors"
                    })}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 tracking-tight group-hover:text-slate-900">
                  {feature.title}
                </h3>
                
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>

              {/* Bottom tag indicator */}
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center gap-1.5 text-xs text-brand-600 font-bold">
                <Check className="h-4 w-4 stroke-[3]" /> Included in all plans
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-16 p-8 bg-slate-900 text-white rounded-3xl text-center relative overflow-hidden shadow-2xl border border-slate-800">
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 h-48 w-48 rounded-full bg-brand-500/10 blur-2xl" />
          
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h3 className="text-xl sm:text-2xl font-bold">Designed for online marketers, webmasters, and small agencies</h3>
            <p className="text-sm text-slate-400 leading-relaxed font-medium">
              You don't need to be an SEO consultant to use SiteGuru. We tell you what the issues are, why they matter, and how to fix them in plain English.
            </p>
            <div className="pt-2">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm px-6 py-3 rounded-xl transition-all shadow-md shadow-brand-500/10 active:scale-95"
              >
                Find your perfect plan
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
