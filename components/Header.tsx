import React, { useState, useEffect, useRef } from 'react';
import { AnalysisResult } from '../types';
import { IconFilePlus, IconPrinter, IconDownload, IconLayoutDashboard, IconFileText, IconChevronDown } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';
import { languages, LanguageCode } from '../lib/translations';

interface HeaderProps {
    onNavigate: (view: 'dashboard' | 'new') => void;
    currentView: 'dashboard' | 'new';
    currentResult: AnalysisResult | null;
    onPrint: () => void;
    onDownload: () => void;
}

const NavLink: React.FC<{onClick?: () => void, isActive: boolean, children: React.ReactNode}> = ({ onClick, isActive, children }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
            isActive
                ? 'text-white bg-slate-800/80'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
        }`}
    >
        {children}
    </button>
);

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView, currentResult, onPrint, onDownload }) => {
    const { t, language, setLanguage } = useTranslations();
    const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsLangDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLanguageChange = (langCode: LanguageCode) => {
        setLanguage(langCode);
        setIsLangDropdownOpen(false);
    };

    return (
        <header className="bg-slate-900/50 backdrop-blur-lg border-b border-white/10 sticky top-0 z-40 no-print">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Left Side: Logo */}
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('dashboard')}>
                        <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg">
                            S
                        </div>
                        <h1 className="hidden sm:block text-xl font-bold tracking-tight text-white">{t('header.title')}</h1>
                    </div>
                    
                    {/* Center: Navigation */}
                     <div className="relative hidden md:flex items-center gap-2 bg-slate-900/60 border border-slate-700/80 rounded-lg p-1">
                        {currentResult ? (
                           <>
                                <NavLink onClick={() => onNavigate('dashboard')} isActive={false}>
                                    <IconLayoutDashboard className="w-4 h-4" /> {t('header.nav.dashboard')}
                                </NavLink>
                                <NavLink onClick={() => {
                                    const element = document.getElementById('home');
                                    if (element) {
                                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }
                                }} isActive={true}>
                                    <IconFileText className="w-4 h-4" /> {t('header.nav.currentReport')}
                                </NavLink>
                           </>
                        ) : (
                           <NavLink onClick={() => onNavigate('dashboard')} isActive={currentView === 'dashboard'}>
                                <IconLayoutDashboard className="w-4 h-4" /> {t('header.nav.dashboard')}
                           </NavLink>
                        )}
                    </div>

                    {/* Right Side: Actions */}
                    <div className="flex items-center gap-2 sm:gap-4">
                         <div ref={dropdownRef} className="relative">
                            <button
                                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                                className="flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-700/80 border border-white/10 px-3 py-2 rounded-lg transition-colors"
                            >
                                <span>{languages[language]}</span>
                                <IconChevronDown className={`w-4 h-4 transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isLangDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-slate-800/90 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl py-1 animate-fade-in-fast">
                                    {Object.keys(languages).map((langCode) => (
                                        <button
                                            key={langCode}
                                            onClick={() => handleLanguageChange(langCode as LanguageCode)}
                                            className="w-full text-left px-4 py-2 text-sm text-slate-200 hover:bg-slate-700/80"
                                        >
                                            {languages[langCode as LanguageCode]}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        {currentResult ? (
                             <>
                                <button
                                    onClick={onPrint}
                                    className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-700/80 border border-white/10 px-3 py-2 rounded-lg transition-colors"
                                    title={t('header.actions.printTooltip')}
                                >
                                    <IconPrinter className="w-4 h-4" />
                                    <span className="hidden md:inline">{t('header.actions.print')}</span>
                                </button>
                                <button
                                    onClick={onDownload}
                                    className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-700/80 border border-white/10 px-3 py-2 rounded-lg transition-colors"
                                    title={t('header.actions.downloadTooltip')}
                                >
                                    <IconDownload className="w-4 h-4" />
                                    <span className="hidden md:inline">{t('header.actions.download')}</span>
                                </button>
                             </>
                        ) : (
                            <button
                                onClick={() => onNavigate('new')}
                                className="flex items-center gap-2 text-sm font-bold bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg shadow-cyan-500/30 transition-shadow"
                                title={t('header.actions.newAnalysisTooltip')}
                            >
                                <IconFilePlus className="w-4 h-4" />
                                <span className="hidden sm:inline">{t('header.actions.newAnalysis')}</span>
                                <span className="sm:hidden">{t('header.actions.newAnalysisShort')}</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;