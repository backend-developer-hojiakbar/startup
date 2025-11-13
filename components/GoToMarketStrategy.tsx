import React from 'react';
import { GoToMarketStrategy as GTMStrategy } from '../types';
import { IconRocket } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface GoToMarketStrategyProps {
  strategy: GTMStrategy;
}

const GoToMarketStrategy: React.FC<GoToMarketStrategyProps> = ({ strategy }) => {
  const { t } = useTranslations();
  if (!strategy) return null;

  return (
    <DashboardCard id="gtm">
        <div className="flex items-center gap-3 mb-4">
            <IconRocket className="w-6 h-6 text-sky-400" />
            <h3 className="text-xl font-bold text-white">{t('gtm.title')}</h3>
        </div>

        <div className="space-y-6">
            <div>
                <h4 className="font-semibold text-sky-300 mb-2">{t('gtm.audience')}</h4>
                <p className="text-slate-300">{strategy.targetAudience}</p>
            </div>
            <div>
                <h4 className="font-semibold text-sky-300 mb-2">{t('gtm.channels')}</h4>
                <ul className="space-y-2 pl-1">
                    {strategy.marketingChannels.map((channel, index) => (
                        <li key={index} className="text-slate-300 flex items-start gap-2">
                            <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-sky-400/80"></span>
                            <span>{channel}</span>
                        </li>
                    ))}
                </ul>
            </div>
             <div>
                <h4 className="font-semibold text-sky-300 mb-2">{t('gtm.steps')}</h4>
                <ol className="space-y-2 pl-1 list-inside">
                    {strategy.initialSteps.map((step, index) => (
                        <li key={index} className="text-slate-300 flex items-start gap-2">
                             <span className="text-sky-400/80 font-semibold">{index + 1}.</span>
                             <span>{step}</span>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    </DashboardCard>
  );
};

export default GoToMarketStrategy;
