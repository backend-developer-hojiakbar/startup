import React from 'react';
import { LandingPageCopy } from '../types';
import { IconClipboard } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface LandingPageCopyProps {
  copy: LandingPageCopy;
}

const LandingPageCopyDisplay: React.FC<LandingPageCopyProps> = ({ copy }) => {
  const { t } = useTranslations();
  if (!copy) return null;

  return (
    <DashboardCard id="landing-page">
      <div className="flex items-center gap-3 mb-4">
        <IconClipboard className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('landingPage.title')}</h3>
      </div>
      <p className="text-slate-400 mb-6 text-sm sm:text-base">
        {t('landingPage.subtitle')}
      </p>
      
      <div className="space-y-4 p-4 rounded-xl bg-slate-800/50 border border-white/10">
        <div>
            <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{t('landingPage.headline')}</p>
            <h4 className="text-2xl font-bold text-white mt-1">{copy.headline}</h4>
        </div>
        <div>
            <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{t('landingPage.subheadline')}</p>
            <p className="text-slate-300 mt-1">{copy.subheadline}</p>
        </div>
        <div>
            <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{t('landingPage.valueProps')}</p>
            <ul className="list-disc list-inside space-y-1 text-slate-300 mt-1">
                {copy.valueProposition.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </div>
        <div>
            <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{t('landingPage.cta')}</p>
            <button disabled className="mt-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-2 px-4 rounded-lg">
                {copy.callToAction}
            </button>
        </div>
      </div>
    </DashboardCard>
  );
};

export default LandingPageCopyDisplay;
