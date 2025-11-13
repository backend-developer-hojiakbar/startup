import React from 'react';
import { PartnerRecommendation } from '../types';
import { IconBriefcase } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface PartnerRecsProps {
  partners: PartnerRecommendation[];
}

const PartnerRecsDisplay: React.FC<PartnerRecsProps> = ({ partners }) => {
  const { t } = useTranslations();
  if (!partners || partners.length === 0) return null;

  return (
    <DashboardCard id="partners">
      <div className="flex items-center gap-3 mb-4">
        <IconBriefcase className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('partners.title')}</h3>
      </div>
      <p className="text-slate-400 mb-6 text-sm sm:text-base">
        {t('partners.subtitle')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {partners.map((partner, index) => (
            <div key={index} className="bg-slate-800/50 border border-white/10 rounded-xl p-4">
                <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{partner.category}</p>
                <h4 className="font-bold text-slate-200 mt-1">{partner.partnerName}</h4>
                <p className="text-sm text-slate-300 mt-2">{partner.reasoning}</p>
            </div>
        ))}
      </div>
    </DashboardCard>
  );
};

export default PartnerRecsDisplay;
