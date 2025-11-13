import React from 'react';
import { PitchDeckSlide } from '../types';
import { IconPresentation } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface PitchDeckGeneratorProps {
  slides: PitchDeckSlide[];
}

const PitchDeckGenerator: React.FC<PitchDeckGeneratorProps> = ({ slides }) => {
  const { t } = useTranslations();
  if (!slides || slides.length === 0) return null;

  const sortedSlides = [...slides].sort((a, b) => a.slideNumber - b.slideNumber);

  return (
    <DashboardCard id="pitchdeck">
        <div className="flex items-center gap-3 mb-4">
            <IconPresentation className="w-6 h-6 text-amber-400" />
            <h3 className="text-xl font-bold text-white">{t('pitchDeck.title')}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedSlides.map((slide) => (
                <div key={slide.slideNumber} className="bg-slate-800/50 border border-white/10 rounded-xl p-4 flex flex-col transition-all duration-300 hover:shadow-lg hover:border-white/20 hover:-translate-y-1">
                    <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-amber-300">{slide.title}</h4>
                        <span className="text-xs font-mono bg-slate-700/80 text-slate-400 rounded-full px-2 py-0.5">
                            {slide.slideNumber} / {sortedSlides.length}
                        </span>
                    </div>
                    <ul className="space-y-1.5 list-disc list-inside text-sm text-slate-300 flex-grow">
                        {slide.content.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </DashboardCard>
  );
};

export default PitchDeckGenerator;
