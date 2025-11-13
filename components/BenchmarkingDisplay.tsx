import React from 'react';
import { Benchmark } from '../types';
import { IconScale } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface BenchmarkingProps {
  benchmarks: Benchmark[];
}

const BenchmarkingDisplay: React.FC<BenchmarkingProps> = ({ benchmarks }) => {
  const { t } = useTranslations();
  if (!benchmarks || benchmarks.length === 0) return null;

  return (
    <DashboardCard id="benchmarking">
      <div className="flex items-center gap-3 mb-4">
        <IconScale className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('benchmarking.title')}</h3>
      </div>
      <p className="text-slate-400 mb-6 text-sm sm:text-base">
        {t('benchmarking.subtitle')}
      </p>
      
      <div className="space-y-4">
        {benchmarks.map((item, index) => (
          <div key={index} className="p-4 rounded-xl bg-slate-800/50 border border-white/10">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
              <p className="font-semibold text-slate-200">{item.metric}</p>
              <p className="text-sm font-medium text-cyan-300 bg-cyan-900/40 px-2 py-0.5 rounded-md self-start mt-1 sm:mt-0">{item.comparison}</p>
            </div>
            <p className="text-lg font-bold text-white mt-1">{item.value}</p>
            <p className="text-sm text-slate-300 mt-2">{item.insight}</p>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
};

export default BenchmarkingDisplay;
