import React from 'react';
import { CompetitorAnalysis } from '../types';
import { IconUsers } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface CompetitorAnalysisProps {
  analysis: CompetitorAnalysis;
}

const CompetitorAnalysisDisplay: React.FC<CompetitorAnalysisProps> = ({ analysis }) => {
  const { t } = useTranslations();
  if (!analysis) return null;

  return (
    <DashboardCard id="competitors">
      <div className="flex items-center gap-3 mb-4">
        <IconUsers className="w-6 h-6 text-cyan-400" />
        <h3 className="text-xl font-bold text-white">{t('competitors.title')}</h3>
      </div>
      <p className="text-slate-300 mb-6">{analysis.summary}</p>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-300">
          <thead className="text-xs text-slate-400 uppercase bg-slate-800/60">
            <tr>
              <th scope="col" className="px-6 py-3 rounded-l-lg">
                {t('competitors.feature')}
              </th>
              <th scope="col" className="px-6 py-3">
                {t('competitors.yourStartup')}
              </th>
              <th scope="col" className="px-6 py-3 rounded-r-lg">
                {t('competitors.mainCompetitors')}
              </th>
            </tr>
          </thead>
          <tbody>
            {analysis.comparison.map((item, index) => (
              <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-800/40">
                <th scope="row" className="px-6 py-4 font-medium text-slate-200 whitespace-nowrap">
                  {item.feature}
                </th>
                <td className="px-6 py-4">
                  {item.userStartup}
                </td>
                <td className="px-6 py-4">
                  {item.competitors}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardCard>
  );
};

export default CompetitorAnalysisDisplay;
