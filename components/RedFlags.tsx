import React from 'react';
import { IconFlag } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';

interface RedFlagsProps {
  flags: string[];
}

const RedFlags: React.FC<RedFlagsProps> = ({ flags }) => {
    const { t } = useTranslations();
    if (flags.length === 0) return null;

    return (
        <div id="redflags" className="bg-rose-900/30 backdrop-blur-xl p-6 rounded-2xl border border-rose-500/40 scroll-mt-28">
            <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 flex items-center justify-center bg-rose-500/20 rounded-lg">
                    <IconFlag className="w-5 h-5 text-rose-400" />
                </div>
                <h3 className="text-xl font-bold text-rose-400">{t('redFlags.title')}</h3>
            </div>
            <ul className="space-y-3">
                {flags.map((flag, index) => (
                    <li key={index} className="text-rose-200 flex items-start gap-3">
                         <span className="mt-1.5 w-2 h-2 rounded-full bg-rose-400/80 flex-shrink-0"></span>
                         <span>{flag}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RedFlags;
