import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { logo } from '../assets/logo';

interface LanguageSelectionPageProps {
  onSelectLanguage: (language: string) => void;
}

const LanguageSelectionPage: React.FC<LanguageSelectionPageProps> = ({ onSelectLanguage }) => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-sm p-8 space-y-8 bg-white rounded-2xl shadow-lg animate-fade-in">
      <img src={logo} alt="Sanjeevani Logo" className="mx-auto h-20" />
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">{t('selectLanguageTitle')}</h1>
        <p className="mt-2 text-slate-500">{t('selectLanguageSubtitle')}</p>
      </div>
      
      <div className="space-y-4">
        <button
          onClick={() => onSelectLanguage('Hindi')}
          className="w-full py-4 text-xl font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-full hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 ease-in-out transform hover:scale-105"
        >
          {t('hindi')}
        </button>
        <button
          onClick={() => onSelectLanguage('English')}
          className="w-full py-4 text-xl font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-full hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 ease-in-out transform hover:scale-105"
        >
          {t('english')}
        </button>
        <button
          onClick={() => onSelectLanguage('Punjabi')}
          className="w-full py-4 text-xl font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-full hover:bg-blue-50 hover:border-blue-400 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 ease-in-out transform hover:scale-105"
        >
          {t('punjabi')}
        </button>
      </div>
    </div>
  );
};

export default LanguageSelectionPage;