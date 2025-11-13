import React from 'react';
import { IconXCircle, IconMail, IconLink, IconPhone } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslations();
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-fast no-print"
        onClick={onClose}
    >
      <div 
        className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-md m-4 relative animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
          <IconXCircle className="w-6 h-6" />
        </button>
        <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2">{t('contactModal.title')}</h2>
            <p className="text-slate-400 mb-6">{t('contactModal.subtitle')}</p>
        </div>
        
        <div className="space-y-4">
             <div className="bg-slate-800/60 p-4 rounded-lg">
                <p className="text-sm font-semibold text-slate-300">{t('footer.developer')}</p>
                <p className="text-lg font-bold text-cyan-400">CDCGroup</p>
            </div>
             <div className="bg-slate-800/60 p-4 rounded-lg">
                <p className="text-sm font-semibold text-slate-300">{t('footer.supporter')}</p>
                <p className="text-lg font-bold text-cyan-400">CraDev Company</p>
            </div>
        </div>

        <div className="mt-6 space-y-3">
             <a 
                href="tel:+998947430912" 
                className="flex items-center gap-3 w-full p-3 bg-slate-800/60 hover:bg-slate-700/80 border border-white/10 rounded-lg text-left transition-colors"
             >
                <IconPhone className="w-5 h-5 text-slate-400" />
                <span className="text-slate-200">+998 94 743 09 12</span>
            </a>
             <a 
                href="mailto:info@cdcgroup.uz" 
                className="flex items-center gap-3 w-full p-3 bg-slate-800/60 hover:bg-slate-700/80 border border-white/10 rounded-lg text-left transition-colors"
             >
                <IconMail className="w-5 h-5 text-slate-400" />
                <span className="text-slate-200">info@cdcgroup.uz</span>
            </a>
             <a 
                href="https://cdcgroup.uz" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 w-full p-3 bg-slate-800/60 hover:bg-slate-700/80 border border-white/10 rounded-lg text-left transition-colors"
             >
                <IconLink className="w-5 h-5 text-slate-400" />
                <span className="text-slate-200">cdcgroup.uz</span>
            </a>
        </div>
        
      </div>
    </div>
  );
};

export default ContactModal;
