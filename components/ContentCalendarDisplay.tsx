import React from 'react';
import { ContentCalendarItem } from '../types';
import { IconMegaphone } from './IconComponents';
import { DashboardCard } from './AnalysisDashboard';
import { useTranslations } from '../hooks/useTranslations';

interface ContentCalendarProps {
  calendar: ContentCalendarItem[];
}

const ContentCalendarDisplay: React.FC<ContentCalendarProps> = ({ calendar }) => {
  const { t } = useTranslations();
  if (!calendar || calendar.length === 0) return null;

  return (
    <DashboardCard id="content-calendar">
      <div className="flex items-center gap-3 mb-4">
        <IconMegaphone className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg sm:text-xl font-bold text-white">{t('contentCalendar.title')}</h3>
      </div>
      <p className="text-slate-400 mb-6 text-sm sm:text-base">
        {t('contentCalendar.subtitle')}
      </p>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-300">
            <thead className="text-xs text-slate-400 uppercase bg-slate-800/60">
                <tr>
                    <th scope="col" className="px-6 py-3 rounded-l-lg">{t('contentCalendar.day')}</th>
                    <th scope="col" className="px-6 py-3">{t('contentCalendar.platform')}</th>
                    <th scope="col" className="px-6 py-3">{t('contentCalendar.idea')}</th>
                    <th scope="col" className="px-6 py-3 rounded-r-lg">{t('contentCalendar.caption')}</th>
                </tr>
            </thead>
            <tbody>
                {calendar.map((item, index) => (
                    <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-800/40">
                        <td className="px-6 py-4 font-semibold text-slate-200">{item.day}</td>
                        <td className="px-6 py-4">{item.platform}</td>
                        <td className="px-6 py-4">{item.postIdea}</td>
                        <td className="px-6 py-4 text-slate-400 italic">"{item.sampleCaption}"</td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </DashboardCard>
  );
};

export default ContentCalendarDisplay;
