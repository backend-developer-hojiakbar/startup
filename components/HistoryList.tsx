import React from 'react';
import { AnalysisResult } from '../types';
import { IconTrash2, IconFileText } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';

interface HistoryListProps {
  history: AnalysisResult[];
  onSelectHistory: (id: string) => void;
  onDeleteHistory: (id: string) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onSelectHistory, onDeleteHistory }) => {
    const { t } = useTranslations();

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    };

    const getScoreColor = (score: number) => {
        if (score < 400) return 'text-rose-400';
        if (score < 700) return 'text-amber-400';
        return 'text-green-400';
    };

    return (
        <div className="bg-slate-900/50 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl shadow-cyan-900/20 border border-white/10 mb-8">
            <h3 className="text-2xl font-bold text-white mb-6">{t('historyList.title')}</h3>
            <div className="space-y-4">
                {history.map(item => (
                    <div key={item.id} className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg bg-slate-800/60 border border-white/10 hover:bg-slate-800/80 transition-colors">
                        <div className="flex-grow mb-3 sm:mb-0">
                            <p className="text-lg font-semibold text-slate-200">{item.projectName}</p>
                            <p className="text-sm text-slate-400">{item.industry} &bull; {formatDate(item.timestamp)}</p>
                        </div>
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                           <div className="flex-1 text-left sm:text-right">
                               <p className="text-xs text-slate-400">{t('historyList.score')}</p>
                               <p className={`text-xl font-bold ${getScoreColor(item.successScore)}`}>{item.successScore}</p>
                           </div>
                           <button 
                                onClick={() => onSelectHistory(item.id)}
                                className="flex items-center gap-2 text-sm font-semibold bg-cyan-500/80 hover:bg-cyan-500 text-white px-3 py-2 rounded-lg transition-colors"
                                title={t('historyList.view')}
                           >
                                <IconFileText className="w-4 h-4" />
                                <span className="hidden sm:inline">{t('historyList.view')}</span>
                           </button>
                           <button 
                                onClick={() => onDeleteHistory(item.id)}
                                className="p-2 text-rose-500 hover:text-rose-400 transition-opacity"
                                title={t('historyList.delete')}
                           >
                                <IconTrash2 className="w-5 h-5"/>
                           </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HistoryList;
