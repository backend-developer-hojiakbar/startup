import React from 'react';
import { LeanCanvas } from '../types';
import { IconCanvas } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface LeanCanvasProps {
  canvas: LeanCanvas;
}

interface CanvasBoxProps {
    title: string;
    items: string[];
    className?: string;
}

const CanvasBox: React.FC<CanvasBoxProps> = ({ title, items, className = '' }) => (
    <div className={`p-4 bg-slate-800/50 border border-white/10 rounded-xl ${className}`}>
        <h4 className="font-bold text-cyan-300 mb-2 text-sm">{title}</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-slate-300">
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    </div>
);

const LeanCanvasDisplay: React.FC<LeanCanvasProps> = ({ canvas }) => {
  const { t } = useTranslations();
  if (!canvas) return null;

  return (
    <DashboardCard id="lean-canvas">
      <div className="flex items-center gap-3 mb-4">
        <IconCanvas className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('leanCanvas.title')}</h3>
      </div>
      <p className="text-slate-400 mb-6 text-sm sm:text-base">
        {t('leanCanvas.subtitle')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <CanvasBox title={t('leanCanvas.problem')} items={canvas.problem} />
        <CanvasBox title={t('leanCanvas.solution')} items={canvas.solution} />
        <CanvasBox title={t('leanCanvas.keyMetrics')} items={canvas.keyMetrics} />
        <CanvasBox title={t('leanCanvas.uvp')} items={canvas.uniqueValueProposition} className="md:col-span-2 lg:col-span-1" />
        <CanvasBox title={t('leanCanvas.unfairAdvantage')} items={canvas.unfairAdvantage} />
        <CanvasBox title={t('leanCanvas.channels')} items={canvas.channels} />
        <CanvasBox title={t('leanCanvas.customerSegments')} items={canvas.customerSegments} className="md:col-span-2 lg:col-span-1" />
        <CanvasBox title={t('leanCanvas.costStructure')} items={canvas.costStructure} className="lg:col-span-2" />
        <CanvasBox title={t('leanCanvas.revenueStreams')} items={canvas.revenueStreams} className="lg:col-span-3" />
      </div>
    </DashboardCard>
  );
};

export default LeanCanvasDisplay;
