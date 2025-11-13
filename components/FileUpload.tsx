import React, { useState } from 'react';
import { IconFileText, IconUpload, IconXCircle, IconSparkles, IconAlertTriangle, IconDownload } from './IconComponents';
import { useTranslations } from '../hooks/useTranslations';
import { LanguageCode } from '../lib/translations';

interface FileUploadProps {
  onAnalyze: (projectName: string, industry: string, documentText: string, files: File[]) => void;
  onDemo: () => void;
}

const SUPPORTED_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'text/plain',
];

const FileUpload: React.FC<FileUploadProps> = ({ onAnalyze, onDemo }) => {
  const [projectName, setProjectName] = useState('');
  const [industry, setIndustry] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const { t, language } = useTranslations();
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      const newFiles = Array.from(selectedFiles);
      setFiles(prevFiles => {
          const combined = [...prevFiles, ...newFiles];
          const uniqueFiles = combined.filter((file, index, self) =>
              index === self.findIndex((f) => (
                  f.name === file.name && f.size === file.size
              ))
          );
          setDescription(t('fileUpload.filesUploadedMessage', { files: uniqueFiles.map(f => f.name).join(', ') }));
          return uniqueFiles;
      });
      e.target.value = '';
    }
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
    if (files.length > 0) {
      setFiles([]);
      if (e.target.value.startsWith('Yuklangan fayllar:')) {
          setDescription('');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      onAnalyze(projectName, industry, description, files);
    }
  };

  const removeFile = (fileNameToRemove: string) => {
    const updatedFiles = files.filter(file => file.name !== fileNameToRemove);
    setFiles(updatedFiles);
    if (updatedFiles.length === 0) {
      setDescription('');
    } else {
      setDescription(t('fileUpload.filesUploadedMessage', { files: updatedFiles.map(f => f.name).join(', ') }));
    }
  };

  const handleDownloadTemplate = () => {
    const htmlContent = t('fileUpload.templateHtml');
    const blob = new Blob([htmlContent], { type: 'application/msword' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `startup_analysis_template_${language}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const isFormValid = projectName.trim() && industry.trim() && (description.trim() || files.length > 0);

  return (
    <div id="new-analysis-section" className="w-full max-w-6xl mx-auto bg-slate-900/50 backdrop-blur-xl p-6 sm:p-8 rounded-3xl shadow-2xl shadow-cyan-900/20 border border-white/10 transition-all duration-500 scroll-mt-28">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{t('fileUpload.title')}</h2>
        <p className="text-slate-400 mt-3 text-base sm:text-lg max-w-2xl mx-auto">{t('fileUpload.subtitle')}</p>
        <div className="mt-4">
            <button
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors py-2 px-4 rounded-lg bg-slate-800/60 hover:bg-slate-700/80 border border-white/10"
            >
              <IconDownload className="w-4 h-4" />
              <span>{t('fileUpload.downloadTemplate')}</span>
            </button>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="projectName" className="block text-sm font-medium text-slate-300 mb-2">{t('fileUpload.projectName')}</label>
              <input
                type="text"
                id="projectName"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="w-full bg-slate-800/60 border border-white/10 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 shadow-inner shadow-black/20"
                placeholder={t('fileUpload.projectNamePlaceholder')}
                required
              />
            </div>
            <div>
              <label htmlFor="industry" className="block text-sm font-medium text-slate-300 mb-2">{t('fileUpload.industry')}</label>
              <input
                type="text"
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-slate-800/60 border border-white/10 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 shadow-inner shadow-black/20"
                placeholder={t('fileUpload.industryPlaceholder')}
                required
              />
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                {t('fileUpload.documents')}
              </label>
              <div className="mt-2 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700/80 px-6 py-10 bg-slate-800/40 hover:border-cyan-400/50 transition-colors duration-300">
                <div className="text-center">
                  <IconUpload className="mx-auto h-12 w-12 text-slate-500" />
                  <div className="mt-4 flex flex-col sm:flex-row text-sm leading-6 text-slate-400">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer rounded-md font-semibold text-cyan-400 focus-within:outline-none focus-within:ring-2 focus-within:ring-cyan-500 focus-within:ring-offset-2 focus-within:ring-offset-slate-900 hover:text-cyan-300"
                    >
                      <span>{t('fileUpload.uploadPrompt')}</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} multiple />
                    </label>
                    <p className="pl-1">{t('fileUpload.dragDrop')}</p>
                  </div>
                  <p className="text-xs leading-5 text-slate-500">{t('fileUpload.fileTypes')}</p>
                </div>
              </div>
               {files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {files.map((file, index) => {
                    const isSupported = SUPPORTED_MIME_TYPES.includes(file.type);
                    return (
                        <div key={index} className="text-sm font-medium text-slate-300 flex items-center justify-between gap-2 bg-slate-800/70 p-2 rounded-lg border border-white/10">
                          <div className="flex items-center gap-2 truncate">
                            <IconFileText className="w-5 h-5 text-slate-500 flex-shrink-0" />
                            <span className="truncate" title={file.name}>{file.name}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {!isSupported && 
                                <IconAlertTriangle 
                                    className="w-5 h-5 text-amber-400" 
                                    title={t('fileUpload.unsupportedFile')}
                                />
                            }
                            <button
                              type="button"
                              onClick={() => removeFile(file.name)}
                              className="text-rose-400 hover:text-rose-300 p-1 rounded-full"
                              aria-label={t('fileUpload.removeFile', { file: file.name })}
                            >
                              <IconXCircle className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                    );
                  })}
                </div>
              )}
            </div>
             <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">
                    {t('fileUpload.orDescription')}
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={handleDescriptionChange}
                  rows={8}
                  className="mt-2 w-full bg-slate-800/60 border border-white/10 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 shadow-inner shadow-black/20"
                  placeholder={t('fileUpload.descriptionPlaceholder')}
                />
            </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/10">
          <button
            type="submit"
            disabled={!isFormValid}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 transition-all transform hover:scale-[1.03] duration-300 disabled:from-slate-700 disabled:to-slate-600 disabled:shadow-none disabled:text-slate-400 disabled:cursor-not-allowed"
          >
            <IconSparkles className="w-5 h-5" />
            {t('fileUpload.analyzeButton')}
          </button>
          <button
            type="button"
            onClick={onDemo}
            className="w-full sm:w-auto bg-slate-800/60 text-slate-200 font-bold py-3 px-6 rounded-lg border border-white/10 hover:bg-slate-700/80 hover:border-white/20 transition-all duration-300"
          >
            {t('fileUpload.demoButton')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FileUpload;