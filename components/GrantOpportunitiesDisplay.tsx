import React from 'react';
import { GrantOpportunity } from '../types';
import { IconAward } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface GrantOpportunitiesProps {
  grants: GrantOpportunity[];
}

const GrantOpportunitiesDisplay: React.FC<GrantOpportunitiesProps> = ({ grants }) => {
  const { t } = useTranslations();
  if (!grants || grants.length === 0) return null;

  return (
    <DashboardCard id="grants">
      <div className="flex items-center gap-3 mb-4">
        <IconAward className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('grants.title')}</h3>
      </div>
      <p className="text-slate-400 mb-6 text-sm sm:text-base">
        {t('grants.subtitle')}
      </p>
      
      <div className="space-y-4">
        {grants.map((grant, index) => (
          <div key={index} className="p-4 rounded-xl bg-slate-800/50 border border-white/10">
              <div className="flex justify-between items-start">
                  <div>
                      <h4 className="font-bold text-cyan-300">{grant.name}</h4>
                      <p className="text-sm text-slate-400">{grant.provider}</p>
                  </div>
                  {grant.link && (
                    <a href={grant.link} target="_blank" rel="noopener noreferrer" className="text-sm bg-cyan-500/80 text-white font-semibold py-1 px-3 rounded-lg hover:bg-cyan-500 transition-colors">
                        {t('grants.moreInfo')}
                    </a>
                  )}
              </div>
            <p className="text-sm text-slate-300 mt-2">{grant.description}</p>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
};

export default GrantOpportunitiesDisplay;
