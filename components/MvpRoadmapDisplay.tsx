import React from 'react';
import { MvpRoadmap } from '../types';
import { IconRoadmap } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface MvpRoadmapProps {
  roadmap: MvpRoadmap;
}

const MvpRoadmapDisplay: React.FC<MvpRoadmapProps> = ({ roadmap }) => {
  const { t } = useTranslations();
  if (!roadmap) return null;

  return (
    <DashboardCard id="roadmap">
      <div className="flex items-center gap-3 mb-4">
        <IconRoadmap className="w-6 h-6 text-cyan-400" />
        <h3 className="text-xl font-bold text-white">{t('roadmap.title')}</h3>
      </div>
      <p className="text-slate-300 mb-6">{roadmap.summary}</p>

      <div className="relative border-l-2 border-cyan-500/20 ml-3">
        {roadmap.phases.map((phase, index) => (
          <div key={index} className="relative pl-8 pb-10 last:pb-0">
            <div className="absolute -left-[8px] top-1 w-5 h-5 bg-cyan-400 rounded-full border-4 border-slate-900 ring-2 ring-cyan-500/50 shadow-lg shadow-cyan-500/30"></div>
            <p className="text-sm font-semibold text-cyan-400">{t('roadmap.phase')} {phase.phase}</p>
            <h4 className="text-lg font-bold text-white mb-2">{phase.title}</h4>
            <p className="text-slate-400 text-sm mb-3"><strong>{t('roadmap.goal')}:</strong> {phase.goal}</p>
            <ul className="space-y-1.5 list-disc list-inside text-sm text-slate-300">
                {phase.features.map((feature, fIndex) => (
                    <li key={fIndex}>{feature}</li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
};

export default MvpRoadmapDisplay;
