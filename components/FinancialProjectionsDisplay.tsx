import React from 'react';
import { FinancialProjections } from '../types';
import { IconDollarSign } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface FinancialProjectionsProps {
  projections: FinancialProjections;
}

const FinancialProjectionsDisplay: React.FC<FinancialProjectionsProps> = ({ projections }) => {
  const { t } = useTranslations();
  if (!projections) return null;

  return (
    <DashboardCard id="financials">
      <div className="flex items-center gap-3 mb-4">
        <IconDollarSign className="w-6 h-6 text-green-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('financials.title')}</h3>
      </div>
      <p className="text-slate-300 mb-6 text-sm sm:text-base">{projections.summary}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6">
        {projections.keyMetrics.map((metric, index) => (
          <div key={index} className="bg-slate-800/50 border border-white/10 rounded-xl p-4 flex flex-col transition-all duration-300 hover:bg-slate-800/80 hover:border-white/20">
            <p className="text-sm font-medium text-slate-400">{metric.metric}</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-300 mt-1">{metric.value}</p>
            <p className="text-sm text-slate-300 mt-2 flex-grow">{metric.explanation}</p>
          </div>
        ))}
      </div>

      <div>
        <h4 className="font-semibold text-green-300 mb-2">{t('financials.revenueForecast')}</h4>
        <div className="flex flex-col md:flex-row gap-4">
          {projections.revenueForecast.map((forecast) => (
            <div key={forecast.year} className="flex-1 bg-slate-800/50 border border-white/10 rounded-xl p-4 text-center">
              <p className="text-sm font-medium text-slate-400">{forecast.year}{t('financials.year')}</p>
              <p className="text-lg sm:text-xl font-bold text-white">{forecast.revenue}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
};

export default FinancialProjectionsDisplay;
