import React from 'react';
import { MarketAnalysis } from '../types';
import { IconTarget, IconTrendingUp, IconGlobe } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface MarketAnalysisProps {
  analysis: MarketAnalysis;
}

const MarketAnalysisDisplay: React.FC<MarketAnalysisProps> = ({ analysis }) => {
  const { t } = useTranslations();
  if (!analysis) return null;

  return (
    <DashboardCard id="market">
      <div className="flex items-center gap-3 mb-4">
        <IconTarget className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('market.title')}</h3>
      </div>
      <p className="text-slate-300 mb-6 text-sm sm:text-base">{analysis.summary}</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/50 p-4 rounded-xl text-center">
            <p className="text-sm text-slate-400">{t('market.tam')}</p>
            <p className="text-2xl font-bold text-white mt-1">{analysis.marketSize.tam}</p>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-xl text-center">
            <p className="text-sm text-slate-400">{t('market.sam')}</p>
            <p className="text-2xl font-bold text-white mt-1">{analysis.marketSize.sam}</p>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-xl text-center">
            <p className="text-sm text-slate-400">{t('market.som')}</p>
            <p className="text-2xl font-bold text-white mt-1">{analysis.marketSize.som}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <div className="flex items-center gap-2 mb-2">
                <IconTrendingUp className="w-5 h-5 text-sky-400"/>
                <h4 className="font-semibold text-sky-300">{t('market.trends')}</h4>
            </div>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-300">
                {analysis.trends.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </div>
        <div>
            <div className="flex items-center gap-2 mb-2">
                <IconGlobe className="w-5 h-5 text-green-400"/>
                <h4 className="font-semibold text-green-300">{t('market.context')}</h4>
            </div>
            <p className="text-sm text-slate-300">{analysis.uzbekistanContext}</p>
        </div>
      </div>
    </DashboardCard>
  );
};

export default MarketAnalysisDisplay;
