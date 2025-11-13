import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AnalysisResult } from '../types';
import { useTranslations } from '../hooks/useTranslations';

interface TrendChartProps {
  history: AnalysisResult[];
}

const CustomTooltipContent = ({ active, payload, label }: any) => {
  const { t } = useTranslations();
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/70 backdrop-blur-lg border border-white/10 p-3 rounded-lg shadow-2xl">
        <p className="label text-slate-300 font-semibold">{`${label}`}</p>
        <p className="intro text-cyan-400 font-bold">{`${t('home.score')} : ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const TrendChart: React.FC<TrendChartProps> = ({ history }) => {
  const { t } = useTranslations();
  const chartData = history.map((result, index) => ({
    name: `${t('home.analysisDynamics')} ${index + 1}`,
    score: result.successScore,
  }));

  return (
    <div style={{ width: '100%', height: '18.75rem' }}>
      <ResponsiveContainer>
        <AreaChart
          data={chartData}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis dataKey="name" stroke="rgb(100 116 139)" />
          <YAxis stroke="rgb(100 116 139)" domain={[0, 1000]} />
          <Tooltip content={<CustomTooltipContent />} />
          <Area type="monotone" dataKey="score" stroke="#22d3ee" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
