import React, { useState } from 'react';
import { Criterion } from '../types';
import { IconInfo } from './IconComponents';

interface CriteriaBreakdownProps {
  criteria: Criterion[];
}

const CriteriaBreakdown: React.FC<CriteriaBreakdownProps> = ({ criteria }) => {
    const [tooltip, setTooltip] = useState<{ text: string, x: number, y: number } | null>(null);

    const handleMouseOver = (e: React.MouseEvent<SVGSVGElement, MouseEvent>, text: string) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltip({ text, x: rect.left + window.scrollX, y: rect.bottom + window.scrollY });
    };

    const handleMouseLeave = () => {
        setTooltip(null);
    };

  return (
    <div className="space-y-5">
      {criteria.map((item, index) => {
        let colorClass = 'from-cyan-500 to-blue-500';
        let textColorClass = 'text-cyan-400';
        if (item.score < 40) {
            colorClass = 'from-pink-500 to-rose-500';
            textColorClass = 'text-pink-400';
        }
        else if (item.score < 70) {
            colorClass = 'from-amber-400 to-orange-500';
            textColorClass = 'text-amber-400';
        }
        
        return (
            <div key={index}>
              <div className="flex justify-between items-center mb-1.5">
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-200">{item.name} ({item.weight}%)</span>
                     <IconInfo 
                        className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-200 transition" 
                        onMouseOver={(e) => handleMouseOver(e, item.reasoning)}
                        onMouseLeave={handleMouseLeave}
                     />
                </div>
                <span className={`font-bold text-sm ${textColorClass}`}>{item.score} / 100</span>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-2.5">
                <div
                  className={`bg-gradient-to-r ${colorClass} h-2.5 rounded-full transition-all duration-700 ease-out`}
                  style={{ width: `${item.score}%` }}
                ></div>
              </div>
            </div>
        );
      })}
      {tooltip && (
          <div className="fixed z-50 p-3 text-sm bg-slate-900/70 backdrop-blur-lg border border-white/10 text-white rounded-lg shadow-2xl max-w-xs animate-fade-in-fast" style={{ left: tooltip.x, top: tooltip.y + 7, transform: 'translateX(-50%)' }}>
              {tooltip.text}
          </div>
      )}
    </div>
  );
};

export default CriteriaBreakdown;