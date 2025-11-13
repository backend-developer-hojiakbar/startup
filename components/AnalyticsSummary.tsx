import React from 'react';
import { AnalysisResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { IconTrendingUp, IconAward, IconList } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';

interface AnalyticsSummaryProps {
  history: AnalysisResult[];
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-slate-800/50 p-4 rounded-xl flex items-center gap-4">
        <div className="bg-slate-900/50 p-3 rounded-lg">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-white truncate">{value}</p>
        </div>
    </div>
);

const AnalyticsSummary: React.FC<AnalyticsSummaryProps> = ({ history }) => {
    const { t } = useTranslations();
    const totalAnalyses = history.length;
    const avgScore = totalAnalyses > 0 ? Math.round(history.reduce((acc, curr) => acc + curr.successScore, 0) / totalAnalyses) : 0;
    const highestScore = totalAnalyses > 0 ? Math.max(...history.map(h => h.successScore)) : 0;
    const highestProject = totalAnalyses > 0 ? history.find(h => h.successScore === highestScore)?.projectName : '-';

    const scoreDistribution = [
        { name: '0-400', count: history.filter(h => h.successScore <= 400).length, color: '#f472b6' }, // pink-400
        { name: '401-700', count: history.filter(h => h.successScore > 400 && h.successScore <= 700).length, color: '#fbbf24' }, // amber-400
        { name: '701-1000', count: history.filter(h => h.successScore > 700).length, color: '#22d3ee' }, // cyan-400
    ];

    return (
        <div className="bg-slate-900/50 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-2xl shadow-cyan-900/20 border border-white/10 mb-8">
            <h3 className="text-2xl font-bold text-white mb-6">{t('analyticsSummary.title')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard title={t('analyticsSummary.totalAnalyses')} value={totalAnalyses} icon={<IconList className="w-6 h-6 text-cyan-400"/>} />
                <StatCard title={t('analyticsSummary.avgScore')} value={avgScore} icon={<IconTrendingUp className="w-6 h-6 text-amber-400"/>} />
                <StatCard title={t('analyticsSummary.highestScore')} value={`${highestScore} (${highestProject})`} icon={<IconAward className="w-6 h-6 text-green-400"/>} />
            </div>
            
            <h4 className="text-xl font-bold text-white mb-4">{t('analyticsSummary.scoreDistribution')}</h4>
             <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={scoreDistribution} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false}/>
                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false}/>
                        <Tooltip
                            contentStyle={{
                                background: 'rgba(30, 41, 59, 0.8)',
                                backdropFilter: 'blur(5px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '0.5rem',
                            }}
                            cursor={{fill: 'rgba(100, 116, 139, 0.1)'}}
                        />
                        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                            {scoreDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default AnalyticsSummary;
