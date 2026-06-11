import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AuditTool from './components/AuditTool';
import Features from './components/Features';
import DashboardPreview from './components/DashboardPreview';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

// Phase 2 components
import ContentOptimizer from './components/ContentOptimizer';
import KeywordTracker from './components/KeywordTracker';
import AcademyChecklist from './components/AcademyChecklist';
import FreeTools from './components/FreeTools';
import Blog from './components/Blog';

// Phase 3 component
import LowHangingFruit from './components/LowHangingFruit';

// Phase 4 components
import FeaturesPage from './components/FeaturesPage';
import CannibalizationChecker from './components/CannibalizationChecker';

export default function App() {
  const [view, setView] = useState('home'); // home, content-optimizer, keyword-tracker, checklist, free-tools, blog, low-hanging-fruit, features-index, cannibalization-checker
  const [auditUrl, setAuditUrl] = useState('');
  
  // Shared Prefill State for Content Optimizer
  const [optimizerPrefill, setOptimizerPrefill] = useState({
    keyword: '',
    title: '',
    desc: '',
    body: ''
  });

  const handleStartAudit = (url) => {
    setAuditUrl(url);
    handleSetView('home');
    setTimeout(() => {
      const auditSection = document.getElementById('audit-tool');
      if (auditSection) {
        auditSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleTrialClick = () => {
    handleSetView('home');
    setTimeout(() => {
      const pricingSection = document.getElementById('pricing');
      if (pricingSection) {
        pricingSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleResetUrl = () => {
    setAuditUrl('');
  };

  const handleSetView = (newView) => {
    if (newView !== 'content-optimizer') {
      // Clear prefill data when leaving or navigating to non-optimizer pages
      setOptimizerPrefill({ keyword: '', title: '', desc: '', body: '' });
    }
    setView(newView);
  };

  const renderView = () => {
    switch (view) {
      case 'content-optimizer':
        return (
          <ContentOptimizer 
            onBack={() => handleSetView('home')}
            prefillKeyword={optimizerPrefill.keyword}
            prefillTitle={optimizerPrefill.title}
            prefillDesc={optimizerPrefill.desc}
            prefillBody={optimizerPrefill.body}
            onApplyOptimizations={(kwd) => {
              console.log(`Keyword optimizations applied: ${kwd}`);
            }}
          />
        );
      case 'keyword-tracker':
        return <KeywordTracker onBack={() => handleSetView('home')} />;
      case 'checklist':
        return <AcademyChecklist onBack={() => handleSetView('home')} />;
      case 'free-tools':
        return <FreeTools onBack={() => handleSetView('home')} />;
      case 'blog':
        return <Blog onBack={() => handleSetView('home')} />;
      case 'low-hanging-fruit':
        return (
          <LowHangingFruit 
            onBack={() => handleSetView('home')} 
            onOptimizeClick={(kwdData) => {
              setOptimizerPrefill({
                keyword: kwdData.query,
                title: kwdData.currentTitle,
                desc: kwdData.currentDesc,
                body: kwdData.currentBody
              });
              setView('content-optimizer');
            }}
          />
        );
      case 'features-index':
        return <FeaturesPage onBack={() => handleSetView('home')} setView={handleSetView} />;
      case 'cannibalization-checker':
        return <CannibalizationChecker onBack={() => handleSetView('home')} />;
      case 'home':
      default:
        return (
          <>
            {/* Hero Section */}
            <Hero onStartAudit={handleStartAudit} />

            {/* Interactive SEO Audit Tool Section */}
            <AuditTool urlInput={auditUrl} onResetUrl={handleResetUrl} />

            {/* Feature Cards Grid */}
            <Features />

            {/* Interactive App Dashboard Preview */}
            <DashboardPreview />

            {/* Pricing Tiers Section */}
            <Pricing onTrialClick={handleTrialClick} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header Bar */}
      <Header onTrialClick={handleTrialClick} setView={handleSetView} currentView={view} />

      <main className="flex-grow">
        {renderView()}
      </main>

      {/* Footer Links & Info */}
      <Footer onTrialClick={handleTrialClick} setView={handleSetView} />
    </div>
  );
}
