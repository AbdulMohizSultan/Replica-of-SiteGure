import React, { useState } from 'react';
import { Check, HelpCircle } from 'lucide-react';

export default function Pricing({ onTrialClick }) {
  const [billingCycle, setBillingCycle] = useState('monthly'); // monthly, annual

  const plans = [
    {
      name: "Small",
      priceMonthly: 49,
      priceAnnual: 39,
      desc: "Perfect for marketers, founders, and managing a few websites.",
      websites: "5 websites",
      features: [
        "Up to 5,000 pages per site",
        "2,500 keywords tracked total",
        "Weekly automated audits",
        "Unlimited manual crawl requests",
        "Google Search Console integration",
        "Google Analytics integration",
        "Slack integration & Webhooks",
        "Unlimited users & client seats"
      ],
      whiteLabel: false,
      popular: false
    },
    {
      name: "Medium",
      priceMonthly: 99,
      priceAnnual: 79,
      desc: "Ideal for growing agencies and freelance SEO specialists.",
      websites: "15 websites",
      features: [
        "Up to 5,000 pages per site",
        "2,500 keywords tracked total",
        "Weekly automated audits",
        "Unlimited manual crawl requests",
        "Google Search Console integration",
        "Google Analytics integration",
        "White-label PDF reports",
        "Custom subdomain (e.g., portal.yoursite.com)",
        "CSV & Excel exports",
        "Unlimited users & client seats"
      ],
      whiteLabel: true,
      popular: true
    },
    {
      name: "Large",
      priceMonthly: 199,
      priceAnnual: 159,
      desc: "Built for established digital marketing agencies and large brands.",
      websites: "50 websites",
      features: [
        "Up to 5,000 pages per site",
        "2,500 keywords tracked total",
        "Weekly automated audits",
        "Unlimited manual crawl requests",
        "Google Search Console integration",
        "Google Analytics integration",
        "White-label PDF reports",
        "Custom subdomain integration",
        "API access & webhooks",
        "Priority developer support",
        "Unlimited users & client seats"
      ],
      whiteLabel: true,
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-slate-50 border-b border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-slate-500">
            Start with our 14-day free trial. No credit card required. Upgrade, downgrade, or cancel at any time.
          </p>
        </div>

        {/* Monthly / Annual Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-slate-900' : 'text-slate-400'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
            className="relative inline-flex h-7 w-14 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-slate-200 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                billingCycle === 'annual' ? 'translate-x-7 bg-brand-500' : 'translate-x-0'
              }`}
            />
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-bold ${billingCycle === 'annual' ? 'text-slate-900' : 'text-slate-400'}`}>
              Annual billing
            </span>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase px-2 py-0.5 rounded-full tracking-wide">
              Save 20%
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnual;
            return (
              <div 
                key={idx}
                className={`bg-white border rounded-3xl p-8 flex flex-col justify-between relative shadow-md transition-all duration-300 hover:shadow-xl ${
                  plan.popular 
                    ? 'border-brand-500 ring-2 ring-brand-500/20' 
                    : 'border-slate-200'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-500 text-white text-[11px] font-black uppercase px-4.5 py-1 rounded-full tracking-wide shadow-md">
                    Most Popular
                  </span>
                )}

                {/* Plan Header */}
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl font-extrabold text-slate-900">{plan.name}</h3>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-bold">
                      {plan.websites}
                    </span>
                  </div>
                  
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {plan.desc}
                  </p>

                  <div className="py-2">
                    <span className="text-4xl font-black font-mono text-slate-900">${price}</span>
                    <span className="text-slate-400 text-xs font-semibold"> / month</span>
                    {billingCycle === 'annual' && (
                      <p className="text-[10px] text-brand-600 font-bold mt-1">Billed annually (${price * 12}/yr)</p>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="my-6">
                  <button 
                    onClick={onTrialClick}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all active:scale-95 ${
                      plan.popular
                        ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/10'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    Start Free Trial
                  </button>
                </div>

                {/* Plan Features */}
                <div className="border-t border-slate-100 pt-6 space-y-3.5 flex-grow">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">What's included:</p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-600 font-medium">
                        <Check className="h-4 w-4 text-brand-500 stroke-[3] mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            );
          })}
        </div>

        {/* Extra FAQs / Support footer */}
        <div className="mt-16 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-600 flex items-center justify-center gap-1">
            Need more websites or a custom plan? <HelpCircle className="h-4 w-4 text-slate-400" />
          </p>
          <p className="text-xs text-slate-500">
            Contact us at <span className="font-semibold text-brand-600 cursor-pointer">support@siteguru.co</span> for custom high-volume plans.
          </p>
        </div>

      </div>
    </section>
  );
}
