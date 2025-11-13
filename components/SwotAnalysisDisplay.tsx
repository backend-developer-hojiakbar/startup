import React from 'react';
import { SwotAnalysis } from '../types';
import { IconCheckCircle, IconXCircle, IconTrendingUp, IconAlertTriangle } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface SwotAnalysisDisplayProps {
  swot: SwotAnalysis;
}

interface SwotCardProps {
  title: string;
  items: string[];
  icon: React.ReactNode;
  accentColor: string;
}

const SwotCard: React.FC<SwotCardProps> = ({ title, items, icon, accentColor }) => (
    <div className={`p-4 rounded-xl bg-slate-800/50 border border-white/10`}>
        <div className="flex items-center gap-3 mb-3">
            {React.cloneElement(icon as React.ReactElement, { className: `w-6 h-6 ${accentColor}` })}
            <h4 className="text-lg font-bold text-white">{title}</h4>
        </div>
        <ul className="space-y-2 pl-1">
            {items.map((item, index) => (
                <li key={index} className="text-slate-300 text-sm flex items-start gap-2">
                    <span className={`mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full ${accentColor.replace('text-', 'bg-')}`}></span>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);

const SwotAnalysisDisplay: React.FC<SwotAnalysisDisplayProps> = ({ swot }) => {
  const { t } = useTranslations();
  return (
    <DashboardCard id="swot">
      <h3 className="text-xl font-bold text-white mb-4">{t('swot.title')}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SwotCard title={t('swot.strengths')} items={swot.strengths} icon={<IconCheckCircle />} accentColor="text-green-400" />
        <SwotCard title={t('swot.weaknesses')} items={swot.weaknesses} icon={<IconXCircle />} accentColor="text-amber-400" />
        <SwotCard title={t('swot.opportunities')} items={swot.opportunities} icon={<IconTrendingUp />} accentColor="text-sky-400" />
        <SwotCard title={t('swot.threats')} items={swot.threats} icon={<IconAlertTriangle />} accentColor="text-rose-400" />
      </div>
    </DashboardCard>
  );
};

export default SwotAnalysisDisplay;
