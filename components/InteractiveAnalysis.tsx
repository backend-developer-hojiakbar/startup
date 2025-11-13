import React, { useState } from 'react';
import Spinner from './Spinner';
import { IconBrainCircuit, IconCornerDownLeft, IconUser } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface InteractiveAnalysisProps {
  onQuery: (question: string, persona: string) => void;
  response: string | null;
  isInteracting: boolean;
}

const InteractiveAnalysis: React.FC<InteractiveAnalysisProps> = ({ onQuery, response, isInteracting }) => {
  const [question, setQuestion] = useState('');
  const { t } = useTranslations();

  const personas = [
    { id: 'Investor', name: t('interactive.personas.investor'), icon: <IconUser className="w-5 h-5" /> },
    { id: 'Mentor', name: t('interactive.personas.mentor'), icon: <IconBrainCircuit className="w-5 h-5" /> },
    { id: 'Skeptical Customer', name: t('interactive.personas.customer'), icon: <IconUser className="w-5 h-5" /> },
  ];
  
  const [selectedPersona, setSelectedPersona] = useState(personas[1].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim() && !isInteracting) {
      onQuery(question, selectedPersona);
      setQuestion('');
    }
  };

  return (
    <DashboardCard id="interactive">
      <h3 className="text-xl font-bold text-white mb-2">{t('interactive.title')}</h3>
      <p className="text-slate-400 mb-6">{t('interactive.subtitle')}</p>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-300 mb-2">{t('interactive.personaLabel')}</label>
        <div className="flex flex-wrap gap-2">
          {personas.map((persona) => (
            <button
              key={persona.id}
              onClick={() => setSelectedPersona(persona.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full border-2 transition-all duration-200 ${
                selectedPersona === persona.id
                  ? 'bg-cyan-400/20 border-cyan-400 text-cyan-300'
                  : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {persona.icon}
              <span>{persona.name}</span>
            </button>
          ))}
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={2}
            className="w-full bg-slate-800/60 border border-white/10 rounded-lg py-3 pl-4 pr-24 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 resize-none shadow-inner shadow-black/20"
            placeholder={t('interactive.placeholder')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                handleSubmit(e);
              }
            }}
          />
          <button
            type="submit"
            disabled={isInteracting || !question.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-400 transition disabled:bg-slate-600 disabled:cursor-not-allowed"
          >
            <IconCornerDownLeft className="w-5 h-5" />
          </button>
        </div>
      </form>

      {(isInteracting || response) && (
        <div className="mt-6 p-4 bg-slate-800/40 rounded-lg border border-white/10">
          {isInteracting ? (
            <div className="flex items-center gap-3">
              <Spinner />
              <span className="text-slate-400 animate-pulse">{t('interactive.thinking')}</span>
            </div>
          ) : (
            <div 
                className="prose prose-sm prose-invert text-slate-300 max-w-none"
                dangerouslySetInnerHTML={{ __html: response || '' }}
            />
          )}
        </div>
      )}
    </DashboardCard>
  );
};

export default InteractiveAnalysis;
