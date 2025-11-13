import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface ScoreGaugeProps {
  score: number;
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
  const percentage = (score / 1000) * 100;
  const data = [{ name: 'score', value: percentage }];

  let color = '#22d3ee'; // cyan-400
  let shadowColor = 'rgba(34, 211, 238, 0.5)';
  if (percentage < 40) {
    color = '#f472b6'; // pink-400
    shadowColor = 'rgba(244, 114, 182, 0.5)';
  } else if (percentage < 70) {
    color = '#fbbf24'; // amber-400
    shadowColor = 'rgba(251, 191, 36, 0.5)';
  }

  return (
    <div className="w-full h-64 relative">
      <style>
        {`
          .score-glow {
            filter: drop-shadow(0 0 10px ${shadowColor});
          }
          .text-glow {
             text-shadow: 0 0 12px ${shadowColor};
          }
        `}
      </style>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="75%"
          outerRadius="100%"
          data={data}
          startAngle={180}
          endAngle={-180}
          barSize={13}
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            background={{ fill: 'rgba(255, 255, 255, 0.05)' }}
            dataKey="value"
            angleAxisId={0}
            fill={color}
            cornerRadius={7}
            className="transition-all duration-1000 score-glow"
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-glow" style={{ color }}>{score}</span>
        <span className="text-lg text-slate-400">/ 1000</span>
      </div>
    </div>
  );
};

export default ScoreGauge;