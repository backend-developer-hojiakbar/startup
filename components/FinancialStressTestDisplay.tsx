import React from 'react';
import { ScenarioAnalysis } from '../types';
import { IconActivity } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface FinancialStressTestProps {
  test: ScenarioAnalysis[];
}

const FinancialStressTestDisplay: React.FC<FinancialStressTestProps> = ({ test }) => {
  const { t } = useTranslations();
  if (!test || test.length === 0) return null;

  return (
    <DashboardCard id="financial-stress-test">
       <div className="flex items-center gap-3 mb-4">
        <IconActivity className="w-6 h-6 text-amber-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('stressTest.title')}</h3>
      </div>
      <p className="text-slate-400 mb-6 text-sm sm:text-base">
        {t('stressTest.subtitle')}
      </p>

      <div className="space-y-4">
        {test.map((item, index) => (
          <div key={index} className="p-4 rounded-xl bg-slate-800/50 border border-white/10">
            <p className="font-semibold text-slate-200">{t('stressTest.scenario')}: "{item.scenario}"</p>
            <p className="text-sm text-rose-300 my-1"><span className="font-medium text-slate-400">{t('stressTest.impact')}:</span> {item.impact}</p>
            <p className="text-sm text-green-300"><span className="font-medium text-slate-400">{t('stressTest.recommendation')}:</span> {item.recommendation}</p>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
};

export default FinancialStressTestDisplay;
