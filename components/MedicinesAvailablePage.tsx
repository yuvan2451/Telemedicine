import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const medicalShops = [
  "Prem Medical Store",
  "JP Pharmacy",
  "Punjab Medical Store",
  "Royal Medical Store"
];

const MedicinesAvailablePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen">
      <header className="p-4 flex items-center sticky top-0 bg-white/80 backdrop-blur-sm shadow-sm z-10 border-b border-slate-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
          <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 ml-4">{t('medicinesAvailableTitle')}</h1>
      </header>
      
      <main className="p-4 space-y-3">
        {medicalShops.map((shopName, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4 animate-fade-in">
            <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Icon path="M21.06 12.01l-2.07 2.07c-.99 1-2.59 1-3.58 0l-4.78-4.78c-1.22-1.22-1.22-3.2 0-4.42l4.78-4.78c.99-.99 2.59-.99 3.58 0l2.07 2.07c.99.99.99 2.6 0 3.59zM19 12l2-2-4-4-2 2-3-3-2 2 3 3-2.01 2.01 2.5 2.5L14 11l4 4 1-1z M2 22l7-7-4-4-3 3v5h5z" className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-bold text-slate-800">{shopName}</p>
              <p className="text-sm text-slate-500">Local Pharmacy</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default MedicinesAvailablePage;
