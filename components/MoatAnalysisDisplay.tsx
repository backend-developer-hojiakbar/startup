import React from 'react';
import { MoatAnalysis } from '../types';
import { IconShield, IconSparkles } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface MoatAnalysisProps {
  analysis: MoatAnalysis;
}

const MoatAnalysisDisplay: React.FC<MoatAnalysisProps> = ({ analysis }) => {
  const { t } = useTranslations();
  if (!analysis) return null;

  const scorePercentage = analysis.moatStrengthScore * 10;
  let colorClass = 'from-cyan-500 to-blue-500';
  if (scorePercentage < 40) colorClass = 'from-pink-500 to-rose-500';
  else if (scorePercentage < 70) colorClass = 'from-amber-400 to-orange-500';

  return (
    <DashboardCard id="moat">
      <div className="flex items-center gap-3 mb-4">
        <IconShield className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('moat.title')}</h3>
      </div>
      <p className="text-slate-300 mb-6 text-sm sm:text-base">{analysis.summary}</p>
      
      <div className="mb-6">
        <div className="flex justify-between items-center mb-1.5">
            <span className="font-semibold text-slate-200">{t('moat.strength')}</span>
            <span className="font-bold text-sm text-cyan-300">{analysis.moatStrengthScore} / 10</span>
        </div>
        <div className="w-full bg-slate-700/50 rounded-full h-2.5">
            <div
              className={`bg-gradient-to-r ${colorClass} h-2.5 rounded-full`}
              style={{ width: `${scorePercentage}%` }}
            ></div>
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-cyan-300 mb-3">{t('moat.scenarios')}</h4>
        <div className="space-y-4">
          {analysis.scenarios.map((item, index) => (
            <div key={index} className="p-4 rounded-xl bg-slate-800/50 border border-white/10">
              <p className="font-semibold text-slate-200">{t('moat.scenario')}: "{item.scenario}"</p>
              <p className="text-sm text-amber-300 my-1"><span className="font-medium text-slate-400">{t('moat.impact')}:</span> {item.impact}</p>
              <p className="text-sm text-green-300"><span className="font-medium text-slate-400">{t('moat.recommendation')}:</span> {item.recommendation}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
};

export default MoatAnalysisDisplay;
