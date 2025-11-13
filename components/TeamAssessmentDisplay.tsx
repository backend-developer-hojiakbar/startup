import React from 'react';
import { TeamAssessment } from '../types';
import { IconTeam, IconCheckCircle, IconXCircle, IconUserPlus } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface TeamAssessmentProps {
  assessment: TeamAssessment;
}

const TeamAssessmentDisplay: React.FC<TeamAssessmentProps> = ({ assessment }) => {
  const { t } = useTranslations();
  if (!assessment) return null;

  return (
    <DashboardCard id="team">
      <div className="flex items-center gap-3 mb-4">
        <IconTeam className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('team.title')}</h3>
      </div>
      <p className="text-slate-300 mb-6 text-sm sm:text-base">{assessment.summary}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-slate-800/50 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
                <IconCheckCircle className="w-5 h-5 text-green-400"/>
                <h4 className="font-semibold text-green-300">{t('team.strengths')}</h4>
            </div>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-300">
                {assessment.keyStrengths.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
                <IconXCircle className="w-5 h-5 text-amber-400"/>
                <h4 className="font-semibold text-amber-300">{t('team.gaps')}</h4>
            </div>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-300">
                {assessment.potentialGaps.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
                <IconUserPlus className="w-5 h-5 text-sky-400"/>
                <h4 className="font-semibold text-sky-300">{t('team.hires')}</h4>
            </div>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-300">
                {assessment.recommendedHires.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </div>
      </div>
    </DashboardCard>
  );
};

export default TeamAssessmentDisplay;
