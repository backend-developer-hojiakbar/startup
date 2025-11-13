import React from 'react';
import { IconLightBulb } from './IconComponents';
import { Recommendation } from '../types';
import { useTranslations } from '../hooks/useTranslations';

interface RecommendationsProps {
  recommendations: Recommendation[];
}

const Recommendations: React.FC<RecommendationsProps> = ({ recommendations }) => {
    const { t } = useTranslations();
    if (recommendations.length === 0) return null;

    return (
        <div id="recommendations" className="bg-cyan-900/30 backdrop-blur-xl p-6 rounded-2xl border border-cyan-500/40 scroll-mt-28">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 flex items-center justify-center bg-cyan-500/20 rounded-lg">
                    <IconLightBulb className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-cyan-400">{t('recommendations.title')}</h3>
            </div>
            <div className="space-y-4">
                {recommendations.map((rec, index) => (
                    <div key={index} className="p-4 rounded-lg bg-slate-800/40 border border-cyan-500/30">
                        <h4 className="font-bold text-cyan-300 mb-2 flex items-start gap-3">
                             <div className="mt-1.5 w-2 h-2 rounded-full bg-cyan-300 flex-shrink-0"></div>
                             <span>{rec.title}</span>
                        </h4>
                        <ol className="list-decimal list-inside pl-5 space-y-1.5 text-sm text-cyan-200/90">
                            {rec.steps.map((step, stepIndex) => (
                                <li key={stepIndex}>{step}</li>
                            ))}
                        </ol>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Recommendations;
