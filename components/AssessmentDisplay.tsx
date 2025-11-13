import React from 'react';
import { Criterion } from '../types';
import { DashboardCard } from './AnalysisDashboard';
import CriteriaBreakdown from './CriteriaBreakdown';
import { IconAssessment } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';

interface AssessmentDisplayProps {
  criteria: Criterion[];
}

const AssessmentDisplay: React.FC<AssessmentDisplayProps> = ({ criteria }) => {
  const { t } = useTranslations();
  if (!criteria || criteria.length === 0) return null;

  return (
    <DashboardCard id="assessment">
        <div className="flex items-center gap-3 mb-4">
            <IconAssessment className="w-6 h-6 text-cyan-400" />
            <h3 className="text-lg sm:text-xl font-bold text-white">{t('assessment.title')}</h3>
        </div>
        <p className="text-slate-400 mb-6 text-sm sm:text-base">
            {t('assessment.subtitle')}
        </p>
        <CriteriaBreakdown criteria={criteria} />
    </DashboardCard>
  );
};

export default AssessmentDisplay;
