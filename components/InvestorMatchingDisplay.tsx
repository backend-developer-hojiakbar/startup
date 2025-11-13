import React from 'react';
import { InvestorProfile } from '../types';
import { IconBriefcase } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface InvestorMatchingProps {
  investors: InvestorProfile[];
}

const InvestorMatchingDisplay: React.FC<InvestorMatchingProps> = ({ investors }) => {
  const { t } = useTranslations();
  if (!investors || investors.length === 0) return null;

  return (
    <DashboardCard id="investors">
      <div className="flex items-center gap-3 mb-4">
        <IconBriefcase className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('investors.title')}</h3>
      </div>
      <p className="text-slate-400 mb-6 text-sm sm:text-base">
        {t('investors.subtitle')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {investors.map((investor, index) => (
            <div key={index} className="bg-slate-800/50 border border-white/10 rounded-xl p-4 flex flex-col transition-all duration-300 hover:shadow-lg hover:border-white/20 hover:-translate-y-1">
                <h4 className="font-bold text-cyan-300">{investor.name}</h4>
                <p className="text-xs font-semibold bg-slate-700/80 text-cyan-400 rounded-full px-2 py-0.5 self-start my-2">
                    {investor.type}
                </p>
                <p className="text-sm text-slate-300 flex-grow mb-2"><span className="font-semibold text-slate-400">{t('investors.whyFit')}: </span>{investor.reasoning}</p>
                <p className="text-sm text-slate-400"><span className="font-semibold text-slate-400">{t('investors.focus')}: </span>{investor.focus}</p>
            </div>
        ))}
      </div>
    </DashboardCard>
  );
};

export default InvestorMatchingDisplay;
