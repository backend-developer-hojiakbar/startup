import React from 'react';
import { IconPhone } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';

interface FooterProps {
  onContactClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onContactClick }) => {
  const { t } = useTranslations();

  return (
    <footer className="text-center text-sm text-slate-500 py-6 border-t border-white/10 mt-auto no-print">
      <div className="container mx-auto px-4">
        <p className="mb-2 flex items-center justify-center gap-x-4 gap-y-1 flex-wrap">
          <span>
            {t('footer.copyright')}
          </span>
           <span className="text-slate-700 hidden sm:inline">&bull;</span>
           <button 
            onClick={onContactClick} 
            className="flex items-center gap-1.5 font-semibold text-slate-400 hover:text-cyan-400 transition-colors duration-200"
          >
            <IconPhone className="w-4 h-4" />
            {t('footer.contact')}
          </button>
        </p>
        <div className="flex justify-center items-center gap-x-4 gap-y-1 flex-wrap">
          <span>
            {t('footer.developer')} 
            <a 
              href="https://cdcgroup.uz" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-semibold text-slate-400 hover:text-cyan-400 transition-colors duration-200"
            >
              CDCGroup
            </a>
          </span>
          <span className="text-slate-700 hidden sm:inline">&bull;</span>
          <span>
            {t('footer.supporter')} 
            <a 
              href="https://cdcgroup.uz" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-semibold text-slate-400 hover:text-cyan-400 transition-colors duration-200"
            >
              CraDev Company
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
