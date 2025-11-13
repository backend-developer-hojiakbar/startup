import React, { ReactNode, useState, useEffect, useRef } from 'react';
import { AnalysisResult } from '../types';
import DashboardHome from './DashboardHome';
import SwotAnalysisDisplay from './SwotAnalysisDisplay';
import CompetitorAnalysisDisplay from './CompetitorAnalysisDisplay';
import GoToMarketStrategy from './GoToMarketStrategy';
import PitchDeckGenerator from './PitchDeckGenerator';
import FinancialProjectionsDisplay from './FinancialProjectionsDisplay';
import MvpRoadmapDisplay from './MvpRoadmapDisplay';
import InteractiveAnalysis from './InteractiveAnalysis';
import TeamAssessmentDisplay from './TeamAssessmentDisplay';
import MarketAnalysisDisplay from './MarketAnalysisDisplay';
import MoatAnalysisDisplay from './MoatAnalysisDisplay';
import FinancialStressTestDisplay from './FinancialStressTestDisplay';
import InvestorMatchingDisplay from './InvestorMatchingDisplay';
import BenchmarkingDisplay from './BenchmarkingDisplay';
import PartnerRecsDisplay from './PartnerRecsDisplay';
import GrantOpportunitiesDisplay from './GrantOpportunitiesDisplay';
import LandingPageCopyDisplay from './LandingPageCopyDisplay';
import ContentCalendarDisplay from './ContentCalendarDisplay';
import LeanCanvasDisplay from './LeanCanvasDisplay';
import AssessmentDisplay from './AssessmentDisplay';
import RedFlags from './RedFlags';
import Recommendations from './Recommendations';
import { IconLayoutDashboard, IconStrategy, IconRocket, IconDollarSign, IconTeam, IconTarget, IconShield, IconActivity, IconBriefcase, IconScale, IconAward, IconClipboard, IconMegaphone, IconCanvas, IconBrainCircuit, IconPresentation, IconUsers, IconRoadmap, IconAssessment } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';

interface AnalysisDashboardProps {
  result: AnalysisResult;
  history: AnalysisResult[];
  onQuery: (question: string, persona: string) => void;
  interactionResponse: string | null;
  isInteracting: boolean;
}

export const DashboardCard: React.FC<{children: ReactNode, id: string}> = ({ children, id }) => (
    <div id={id} className="bg-slate-900/50 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl shadow-cyan-900/20 border border-white/10 scroll-mt-28">
        {children}
    </div>
);

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, history, onQuery, interactionResponse, isInteracting }) => {
  const { t } = useTranslations();
  const [activeNav, setActiveNav] = useState('home');
  const observer = useRef<IntersectionObserver | null>(null);

  const navItems = [
    { id: 'home', label: t('dashboard.nav.home'), icon: IconLayoutDashboard },
    { id: 'assessment', label: t('dashboard.nav.assessment'), icon: IconAssessment },
    { id: 'swot', label: t('dashboard.nav.swot'), icon: IconStrategy },
    { id: 'team', label: t('dashboard.nav.team'), icon: IconTeam },
    { id: 'market', label: t('dashboard.nav.market'), icon: IconTarget },
    { id: 'competitors', label: t('dashboard.nav.competitors'), icon: IconUsers },
    { id: 'moat', label: t('dashboard.nav.moat'), icon: IconShield },
    { id: 'gtm', label: t('dashboard.nav.gtm'), icon: IconRocket },
    { id: 'roadmap', label: t('dashboard.nav.roadmap'), icon: IconRoadmap },
    { id: 'financials', label: t('dashboard.nav.financials'), icon: IconDollarSign },
    { id: 'financial-stress-test', label: t('dashboard.nav.financial-stress-test'), icon: IconActivity },
    { id: 'benchmarking', label: t('dashboard.nav.benchmarking'), icon: IconScale },
    { id: 'investors', label: t('dashboard.nav.investors'), icon: IconBriefcase },
    { id: 'partners', label: t('dashboard.nav.partners'), icon: IconBriefcase },
    { id: 'grants', label: t('dashboard.nav.grants'), icon: IconAward },
    { id: 'pitchdeck', label: t('dashboard.nav.pitchdeck'), icon: IconPresentation },
    { id: 'landing-page', label: t('dashboard.nav.landing-page'), icon: IconClipboard },
    { id: 'content-calendar', label: t('dashboard.nav.content-calendar'), icon: IconMegaphone },
    { id: 'lean-canvas', label: t('dashboard.nav.lean-canvas'), icon: IconCanvas },
    { id: 'interactive', label: t('dashboard.nav.interactive'), icon: IconBrainCircuit },
  ];

  const handleNavClick = (id: string) => {
    setActiveNav(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (observer.current) {
        observer.current.disconnect();
    }

    const options = {
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0,
    };

    observer.current = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setActiveNav(entry.target.id);
            }
        });
    }, options);

    const { current: currentObserver } = observer;

    navItems.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) {
            currentObserver.observe(el);
        }
    });

    return () => {
        if (currentObserver) {
            currentObserver.disconnect();
        }
    };
  }, [t]); // Re-run effect if translations change to re-observe with new labels if needed

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 animate-fade-in print-container">
      <nav id="dashboard-sidebar" className="lg:w-1/4 xl:w-1/5 lg:sticky lg:top-24 self-start no-print">
         <div className="bg-slate-900/50 backdrop-blur-xl p-4 rounded-2xl border border-white/10">
            <h2 className="text-lg font-bold text-white mb-4 px-2">{t('dashboard.sidebarTitle')}</h2>
            <ul className="space-y-1">
                {navItems.map(item => (
                    <li key={item.id}>
                        <button 
                          onClick={() => handleNavClick(item.id)}
                          className={`w-full flex items-center gap-3 p-2 rounded-lg text-sm text-left transition-colors ${
                              activeNav === item.id 
                                ? 'bg-slate-800/80 text-white font-semibold' 
                                : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                          }`}
                        >
                          <item.icon className={`w-5 h-5 transition-colors ${
                              activeNav === item.id ? 'text-cyan-400' : 'text-slate-400'
                          }`}/>
                          <span>{item.label}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
      </nav>

      <div id="dashboard-content" className="w-full lg:w-3/4 xl:w-4/5 space-y-8">
        <DashboardHome result={result} history={history} />
        <AssessmentDisplay criteria={result.criteria} />
        <RedFlags flags={result.redFlags} />
        <Recommendations recommendations={result.recommendations} />
        <SwotAnalysisDisplay swot={result.swot} />
        <TeamAssessmentDisplay assessment={result.teamAssessment} />
        <MarketAnalysisDisplay analysis={result.marketAnalysis} />
        <CompetitorAnalysisDisplay analysis={result.competitorAnalysis} />
        <MoatAnalysisDisplay analysis={result.moatAnalysis} />
        <GoToMarketStrategy strategy={result.goToMarketStrategy} />
        <MvpRoadmapDisplay roadmap={result.mvpRoadmap} />
        <FinancialProjectionsDisplay projections={result.financialProjections} />
        <FinancialStressTestDisplay test={result.financialStressTest} />
        <BenchmarkingDisplay benchmarks={result.benchmarking} />
        <InvestorMatchingDisplay investors={result.investorMatching} />
        <PartnerRecsDisplay partners={result.partnerRecommendations} />
        <GrantOpportunitiesDisplay grants={result.grantOpportunities} />
        <PitchDeckGenerator slides={result.pitchDeckContent} />
        <LandingPageCopyDisplay copy={result.landingPageCopy} />
        <ContentCalendarDisplay calendar={result.contentCalendar} />
        <LeanCanvasDisplay canvas={result.leanCanvas} />
        <InteractiveAnalysis 
          onQuery={onQuery} 
          response={interactionResponse} 
          isInteracting={isInteracting}
        />
      </div>
    </div>
  );
};

export default AnalysisDashboard;
