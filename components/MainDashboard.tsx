import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import AnalyticsSummary from './AnalyticsSummary';
import HistoryList from './HistoryList';
import { IconLayoutDashboard, IconHistory } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';

interface MainDashboardProps {
  history: AnalysisResult[];
  onSelectHistory: (id: string) => void;
  onDeleteHistory: (id: string) => void;
}

const TabButton: React.FC<{onClick: () => void, isActive: boolean, children: React.ReactNode}> = ({ onClick, isActive, children }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
            isActive
                ? 'text-white bg-slate-800/80'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
        }`}
    >
        {children}
    </button>
);

const MainDashboard: React.FC<MainDashboardProps> = ({ history, onSelectHistory, onDeleteHistory }) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'history'>('analytics');
  const { t } = useTranslations();

  return (
    <div className="w-full max-w-7xl animate-fade-in space-y-8">
        <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">{t('app.mainDashboard.title')}</h2>
            <p className="text-slate-400 mt-3 text-lg max-w-2xl mx-auto">{t('app.mainDashboard.subtitle')}</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center">
            <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-700/80 rounded-lg p-1">
                <TabButton onClick={() => setActiveTab('analytics')} isActive={activeTab === 'analytics'}>
                    <IconLayoutDashboard className="w-4 h-4" /> {t('mainDashboardTabs.analytics')}
                </TabButton>
                <TabButton onClick={() => setActiveTab('history')} isActive={activeTab === 'history'}>
                    <IconHistory className="w-4 h-4" /> {t('mainDashboardTabs.history')}
                </TabButton>
            </div>
        </div>

        {/* Content */}
        {activeTab === 'analytics' && <AnalyticsSummary history={history} />}
        {activeTab === 'history' && <HistoryList history={history} onSelectHistory={onSelectHistory} onDeleteHistory={onDeleteHistory} />}
    </div>
  );
};

export default MainDashboard;
