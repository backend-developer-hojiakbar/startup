import React from 'react';
import { AnalysisResult } from '../types';
import FileUpload from './FileUpload';
import AnalyticsSummary from './AnalyticsSummary';
import HistoryList from './HistoryList';

interface HistoryDashboardProps {
  history: AnalysisResult[];
  onAnalyze: (projectName: string, industry: string, documentText: string, files: File[]) => void;
  onDemo: () => void;
  onSelectHistory: (id: string) => void;
  onDeleteHistory: (id: string) => void;
}

const HistoryDashboard: React.FC<HistoryDashboardProps> = ({ history, onAnalyze, onDemo, onSelectHistory, onDeleteHistory }) => {
  return (
    <div className="w-full max-w-7xl animate-fade-in space-y-8">
        <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">Boshqaruv Paneli</h2>
            <p className="text-slate-400 mt-3 text-lg max-w-2xl mx-auto">Tahlillar tarixini ko'rib chiqing va yangi tahlilni boshlang.</p>
        </div>
        
        {history.length > 0 ? (
            <>
                <AnalyticsSummary history={history} />
                <HistoryList history={history} onSelectHistory={onSelectHistory} onDeleteHistory={onDeleteHistory} />
            </>
        ) : (
            <div className="text-center bg-slate-900/50 p-8 rounded-2xl border border-white/10">
                <h3 className="text-2xl font-semibold text-white">Hali hech qanday tahlil o'tkazilmagan</h3>
                <p className="text-slate-400 mt-2">Boshlash uchun pastdagi formani to'ldiring yoki demo-versiyani ko'ring.</p>
            </div>
        )}

        <FileUpload onAnalyze={onAnalyze} onDemo={onDemo} />
    </div>
  );
};

export default HistoryDashboard;
