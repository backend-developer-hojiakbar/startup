import React from 'react';
import { AnalysisResult } from '../types';
import ScoreGauge from './ScoreGauge';
import TrendChart from './TrendChart';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface DashboardHomeProps {
  result: AnalysisResult;
  history: AnalysisResult[];
}

const DashboardHome: React.FC<DashboardHomeProps> = ({ result, history }) => {
  const { t } = useTranslations();
  const topCriteria = [...result.criteria].sort((a, b) => b.score - a.score).slice(0, 3);
  const bottomCriteria = [...result.criteria].sort((a, b) => a.score - b.score).slice(0, 3);
  const fullHistory = [result, ...history].reverse();

  return (
    <DashboardCard id="home">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{result.projectName}</h2>
        <p className="text-slate-400 mt-2 text-base sm:text-lg">{result.industry}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 flex flex-col items-center">
          <h3 className="text-xl font-bold text-white mb-4">{t('home.successScore')}</h3>
          <ScoreGauge score={result.successScore} />
        </div>
        <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">{t('home.overallSummary')}</h3>
            <p className="text-slate-300 leading-relaxed text-base">{result.summary}</p>
             <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <h4 className="font-semibold text-green-400 mb-2">{t('home.topCriteria')}</h4>
                    <ul className="space-y-2 text-sm text-slate-200">
                        {topCriteria.map(c => <li key={c.name} className="flex justify-between"><span>{c.name}</span> <span className="font-bold">{c.score}</span></li>)}
                    </ul>
                </div>
                 <div>
                    <h4 className="font-semibold text-rose-400 mb-2">{t('home.bottomCriteria')}</h4>
                    <ul className="space-y-2 text-sm text-slate-200">
                        {bottomCriteria.map(c => <li key={c.name} className="flex justify-between"><span>{c.name}</span> <span className="font-bold">{c.score}</span></li>)}
                    </ul>
                </div>
            </div>
        </div>
      </div>
      
      {fullHistory.length > 1 && (
        <div className="mt-12">
            <h3 className="text-xl font-bold text-white mb-4">{t('home.analysisDynamics')}</h3>
            <TrendChart history={fullHistory} />
        </div>
      )}
    </DashboardCard>
  );
};

export default DashboardHome;
