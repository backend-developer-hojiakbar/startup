import React, { useState, useEffect } from 'react';
import AnalysisDashboard from './components/AnalysisDashboard';
import Header from './components/Header';
import Footer from './components/Footer';
import Spinner from './components/Spinner';
import { analyzeStartupDocument, getFollowUpAnalysis } from './services/geminiService';
import { saveAnalysisToBackend } from './services/backendApi';
import { AnalysisResult } from './types';
import { sampleAnalysisResult } from './sampleData';
import FileUpload from './components/FileUpload';
import { IconFilePlus } from './components/IconComponents';
import MainDashboard from './components/MainDashboard';
import ContactModal from './components/ContactModal';
import { useTranslations } from './hooks/useTranslations';

declare global {
    interface Window {
        jspdf: any;
        html2canvas: any;
    }
}

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [interactionResponse, setInteractionResponse] = useState<string | null>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [currentView, setCurrentView] = useState<'dashboard' | 'new'>('dashboard');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  
  const { t, language } = useTranslations();

  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('analysisHistory');
      if (savedHistory) {
        setAnalysisHistory(JSON.parse(savedHistory));
      }
    } catch (e) {
      console.error("Failed to load history from localStorage", e);
      localStorage.removeItem('analysisHistory');
    }
  }, []);

  const saveHistory = (history: AnalysisResult[]) => {
     try {
        localStorage.setItem('analysisHistory', JSON.stringify(history));
     } catch (e) {
        console.error("Failed to save history to localStorage", e);
     }
  };

  const handleAnalyze = async (projectName: string, industry: string, documentText: string, files: File[]) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      // Save submission to backend (DRF) for record-keeping. Best-effort.
      try {
        await saveAnalysisToBackend({
          projectName,
          industry,
          description: documentText,
          language,
          files,
        });
      } catch (e) {
        console.error('Failed to save analysis to backend', e);
      }
      const result = await analyzeStartupDocument(projectName, industry, documentText, files, language);
      const newResult: AnalysisResult = {
          ...result,
          id: `analysis-${Date.now()}`,
          timestamp: new Date().toISOString()
      };
      setAnalysisResult(newResult);
      const updatedHistory = [newResult, ...analysisHistory];
      setAnalysisHistory(updatedHistory);
      saveHistory(updatedHistory);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFollowUpQuery = async (question: string, persona: string) => {
    if (!analysisResult) return;
    setIsInteracting(true);
    setInteractionResponse(null);
    try {
        const response = await getFollowUpAnalysis(analysisResult, question, persona, language);
        setInteractionResponse(response.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>'));
    } catch (err: any) {
        setInteractionResponse(`Error: ${err.message}`);
    } finally {
        setIsInteracting(false);
    }
  };
  
  const handleShowDemo = () => {
    setAnalysisResult(sampleAnalysisResult);
    setError(null);
    setIsLoading(false);
    
    const mentorResponseHtml = `<p>Ajoyib savol! NavoAI kabi istiqbolli loyiha uchun marketing va sotuvlar jamoasini to'g'ri shakllantirish muvaffaqiyatning garovidir. Mentor sifatida, men bu bo'shliqlarni to'ldirish uchun quyidagi aniq va amaliy qadamlarni tavsiya qilaman:</p><br/><p><strong>1-Bosqich: Tezkor G'alabalar va Asosni Qurish (0-3 oy)</strong></p><ul><li><strong>"O'ynovchi-murabbiy"ni yollash:</strong> Hozircha butun bir bo'lim yollashga shoshilmang. Marketing va sotuvlarni tushunadigan, lekin o'zi ham "qo'li bilan" ishlashdan qochmaydigan (masalan, SMM postini yozish, mijozga qo'ng'iroq qilish) bir mutaxassis toping. Bu odam strategiyani tuzishi va birinchi natijalarni keltirishi kerak.</li><li><strong>Eng samarali 1-2 kanalga fokuslaning:</strong> Tahlilda aytilganidek, Instagram va Telegram kanallariga bor e'tiborni qarating. Har kuni foydali va qiziqarli kontent (testlar, maslahatlar, qisqa videolar) joylashtirishni boshlang. Maqsad - brendni tanitish va dastlabki hamjamiyatni shakllantirish.</li><li><strong>"Mahsulot boshqaradigan o'sish" (Product-Led Growth) elementlarini qo'llash:</strong> Platformaning o'zi marketing vositasi bo'lsin. Foydalanuvchilarga do'stlarini taklif qilish orqali bonuslar (masalan, bir haftalik bepul premium) taqdim eting. Bu organik o'sishni ta'minlaydi.</li></ul><br/><p><strong>2-Bosqich: Jarayonlarni Tizimlashtirish (3-9 oy)</strong></p><ul><li><strong>Mijozlar bilan aloqa (CRM) tizimini joriy etish:</strong> Barcha potentsial mijozlar, maktablar va o'quv markazlari bilan aloqalarni tizimli ravishda boshqarish uchun oddiy CRM (masalan, HubSpot Free, Bitrix24) dan foydalanishni boshlang. Bu hech bir imkoniyatni qo'ldan boy bermaslikka yordam beradi.</li><li><strong>Sotuv voronkasini yaratish:</strong> Mijozning siz haqingizda birinchi eshitishidan to xarid qilishigacha bo'lgan yo'lini aniq chizib chiqing. Har bir bosqich uchun aniq harakatlar rejasini (masalan, "bepul sinovdan keyin email yuborish") ishlab chiqing.</li><li><strong>Ma'lumotlarga asoslangan marketing:</strong> Google Analytics va ijtimoiy tarmoqlar tahlilidan foydalanib, qaysi marketing kanallari eng ko'p foyda keltirayotganini doimiy o'lchab boring. Samarasi past kanallardan voz kechib, samaralilariga ko'proq resurs ajrating.</li></ul><br/><p><strong>3-Bosqich: Jamoani Kengaytirish (9+ oy)</strong></p><ul><li><strong>Ixtisoslashgan mutaxassislarni yollash:</strong> Birinchi "o'ynovchi-murabbiy" natija ko'rsata boshlagach, jamoani kengaytirish vaqti keladi. Endi alohida SMM menejer, kontent-marketolog va B2B (maktablar bilan ishlash) sotuv menejerini yollash mumkin.</li><li><strong>To'laqonli marketing strategiyasini ishlab chiqish:</strong> Raqamli marketing, PR, hamkorlik dasturlari va kontent-marketingni o'z ichiga olgan kompleks strategiyani tuzing.</li><li><strong>Brend elchilarini shakllantirish:</strong> Mahsulotingizdan mamnun bo'lgan birinchi foydalanuvchilarni toping va ularni brend elchilariga aylantiring. Ularning ijobiy fikrlari eng ishonchli reklama bo'ladi.</li></ul><br/><p><strong>Asosiy maslahat:</strong> Birdaniga hamma narsani qilishga urinmang. Har bir bosqichda eng muhim 1-2 vazifaga e'tibor qarating va ularni mukammal bajaring. Muvaffaqiyatlar!</p>`;
    setInteractionResponse(mentorResponseHtml);
    setIsInteracting(false);
  };

  const handleStartNew = () => {
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
    setInteractionResponse(null);
    setIsInteracting(false);
    setCurrentView('dashboard');
  };

  const handleNavigate = (view: 'dashboard' | 'new') => {
    if (analysisResult) {
        setAnalysisResult(null);
        setInteractionResponse(null);
    }
    setError(null);
    setCurrentView(view);
  };


  const handleSelectHistory = (resultId: string) => {
    const result = analysisHistory.find(h => h.id === resultId);
    if (result) {
        setAnalysisResult(result);
        setError(null);
        setIsLoading(false);
    }
  };

  const handleDeleteHistory = (resultId: string) => {
    const updatedHistory = analysisHistory.filter(h => h.id !== resultId);
    setAnalysisHistory(updatedHistory);
    saveHistory(updatedHistory);
    if (analysisResult?.id === resultId) {
        handleStartNew();
    }
  };

  const handleDownloadPdf = async () => {
    if (!analysisResult) return;
    setIsDownloading(true);
    setError(null);

    try {
        const { jsPDF } = window.jspdf;
        const html2canvas = window.html2canvas;

        const dashboardElement = document.getElementById('dashboard-content');
        if (!dashboardElement) {
            throw new Error(t('app.pdfNotFoundError'));
        }
        
        const canvas = await html2canvas(dashboardElement, {
            scale: 2, // Higher scale for better quality
            useCORS: true,
            backgroundColor: '#020617', // slate-950
        });

        const imgData = canvas.toDataURL('image/png', 1.0);

        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'mm',
            format: 'a4',
            putOnlyUsedFonts: true,
            compress: true,
        });
        
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgProps = pdf.getImageProperties(imgData);
        const imgWidth = imgProps.width;
        const imgHeight = imgProps.height;
        
        const ratio = imgWidth / pdfWidth;
        const canvasHeightInPdf = imgHeight / ratio;
        
        let heightLeft = canvasHeightInPdf;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, canvasHeightInPdf);
        heightLeft -= pdfHeight;

        while (heightLeft > 0) {
            position -= pdfHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, canvasHeightInPdf);
            heightLeft -= pdfHeight;
        }

        pdf.save(`SuccessScoreAI-${analysisResult.projectName.replace(/ /g, '_')}.pdf`);

    } catch (e: any) {
        console.error("PDF yaratishda xatolik", e);
        setError(t('app.pdfError', { error: e.message }));
    } finally {
        setIsDownloading(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center">
          <Spinner />
          <h2 className="mt-6 text-2xl font-bold animate-pulse">{t('app.loadingTitle')}</h2>
          <p className="text-slate-400 mt-2">{t('app.loadingSubtitle')}</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="w-full max-w-2xl text-center bg-rose-900/30 p-8 rounded-2xl border border-rose-500/50">
           <h2 className="text-2xl font-bold text-rose-400">{t('app.errorTitle')}</h2>
           <p className="text-rose-200 mt-3">{error}</p>
           <button
              onClick={handleStartNew}
              className="mt-6 bg-rose-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-rose-600 transition-colors"
           >
              {t('app.backToHome')}
           </button>
        </div>
      );
    }
    
    if (analysisResult) {
      return (
        <AnalysisDashboard 
          result={analysisResult} 
          history={analysisHistory.filter(h => h.id !== analysisResult.id)}
          onQuery={handleFollowUpQuery}
          interactionResponse={interactionResponse}
          isInteracting={isInteracting}
        />
      );
    }
    
    switch (currentView) {
      case 'dashboard':
        return (
          analysisHistory.length > 0 ? (
            <MainDashboard 
                history={analysisHistory}
                onSelectHistory={handleSelectHistory}
                onDeleteHistory={handleDeleteHistory}
            />
          ) : (
            <div className="w-full max-w-7xl animate-fade-in space-y-8">
                <div className="text-center">
                    <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">{t('app.mainDashboard.title')}</h2>
                    <p className="text-slate-400 mt-3 text-lg max-w-2xl mx-auto">{t('app.mainDashboard.subtitle')}</p>
                </div>
                <div className="text-center bg-slate-900/50 p-8 rounded-2xl border border-white/10 max-w-2xl mx-auto">
                    <h3 className="text-2xl font-semibold text-white">{t('app.mainDashboard.noAnalysisTitle')}</h3>
                    <p className="text-slate-400 mt-2">{t('app.mainDashboard.noAnalysisSubtitle')}</p>
                     <button
                        onClick={() => handleNavigate('new')}
                        className="mt-6 flex items-center mx-auto justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 transition-all transform hover:scale-[1.03] duration-300"
                    >
                        <IconFilePlus className="w-5 h-5"/>
                        {t('app.mainDashboard.startNewAnalysis')}
                    </button>
                </div>
            </div>
          )
        );
      case 'new':
        return <FileUpload onAnalyze={handleAnalyze} onDemo={handleShowDemo} />;
      default:
        return null;
    }
  };

  return (
    <>
      {isDownloading && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-50 no-print">
            <Spinner />
            <h2 className="mt-6 text-2xl font-bold text-white animate-pulse">{t('app.pdfLoadingTitle')}</h2>
            <p className="text-slate-400 mt-2">{t('app.pdfLoadingSubtitle')}</p>
        </div>
      )}
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
      <div className="min-h-screen bg-slate-900 text-white flex flex-col font-sans bg-grid-pattern">
        <Header 
          onNavigate={handleNavigate}
          currentView={currentView}
          currentResult={analysisResult}
          onPrint={() => window.print()}
          onDownload={handleDownloadPdf}
        />
        <main className="flex-grow container mx-auto px-4 py-8 sm:py-12 flex items-start justify-center">
          {renderContent()}
        </main>
        <Footer onContactClick={() => setIsContactModalOpen(true)} />
      </div>
    </>
  );
};

export default App;
