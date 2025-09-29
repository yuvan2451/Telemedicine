





import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import FloatingActionButton from './FloatingActionButton';
import BottomNavBar from './BottomNavBar';
import { Page } from '../types';
import { logo } from '../assets/logo';

// SVG Icons for the dashboard
const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const QuickActionButton = ({ iconPath, label, onClick }: { iconPath: string, label: string, onClick?: () => void }) => (
  <button onClick={onClick} className="flex flex-col items-center justify-center space-y-2 p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200">
    <div className="p-3 bg-blue-100 rounded-full">
      <Icon path={iconPath} className="w-8 h-8 text-blue-500" />
    </div>
    <span className="text-sm font-medium text-slate-700 text-center">{label}</span>
  </button>
);

interface DashboardPageProps {
  name: string;
  onProfile: () => void;
  onConsultDoctor: () => void;
  onSymptomChecker: () => void;
  onMyHealthRecords: () => void;
  onAlerts: () => void;
  onChangeLanguage: () => void;
  onMedicinesAvailable: () => void;
  onHome: () => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ name, onProfile, onConsultDoctor, onSymptomChecker, onMyHealthRecords, onAlerts, onChangeLanguage, onMedicinesAvailable, onHome }) => {
  const { t } = useLanguage();
  const [isFabVisible, setIsFabVisible] = useState(true);
  const lastScrollY = useRef(0);
  const fabTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const hideFabWithDelay = () => {
      if (fabTimeoutRef.current) {
        clearTimeout(fabTimeoutRef.current);
      }
      fabTimeoutRef.current = window.setTimeout(() => {
        setIsFabVisible(false);
      }, 3000); // Hide after 3 seconds of inactivity
    };

    const handleScroll = () => {
      if (fabTimeoutRef.current) {
        clearTimeout(fabTimeoutRef.current);
      }

      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        // Scrolling down
        setIsFabVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up
        setIsFabVisible(true);
        hideFabWithDelay(); // Reset timeout on scroll up
      }
      
      lastScrollY.current = currentScrollY;
    };
    
    // Initial hide timeout
    hideFabWithDelay();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (fabTimeoutRef.current) {
        clearTimeout(fabTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full max-w-md mx-auto bg-blue-50">
      {/* Header */}
      <header className="p-4 sticky top-0 bg-blue-50/80 backdrop-blur-sm z-10">
        <div className="flex justify-between items-center mb-4">
          <img src={logo} alt="Sanjeevani Logo" className="h-10" />
          <div className="flex items-center space-x-3">
            <button onClick={onChangeLanguage} className="p-2 rounded-full text-slate-600 hover:bg-slate-200 hover:text-slate-800 transition-colors duration-200" aria-label={t('changeLanguage')}>
              <Icon path="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4.86 19l5.09-5.02.03.03c1.25 1.4 2.88 2.54 4.78 3.28l-2.68 2.68L16 22l7-7-2.13-2.13-4-4z" />
            </button>
            <button onClick={onAlerts} className="p-2 rounded-full text-slate-600 hover:bg-slate-200 hover:text-slate-800 transition-colors duration-200" aria-label={t('alerts')}>
              <Icon path="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
            </button>
            <button onClick={onProfile} className="p-2 rounded-full text-slate-600 hover:bg-slate-200 hover:text-slate-800 transition-colors duration-200" aria-label={t('profile')}>
              <Icon path="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </button>
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('dashboardGreeting', { name })}</h1>
          <p className="text-slate-500">{t('dashboardSubtitle')}</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 space-y-6 pb-24">
        {/* Quick Actions */}
        <section>
          <div className="grid grid-cols-2 gap-4">
            <QuickActionButton 
              onClick={onConsultDoctor}
              iconPath="M15.5 3.5c-1.42 0-2.73.45-3.81 1.19l-1.42-1.42L8.84 4.7l1.42 1.42C9.66 7.19 9 8.5 9 10s.66 2.81 1.27 3.88l-1.42 1.42 1.41 1.41 1.42-1.42c1.08.74 2.39 1.19 3.81 1.19C19.63 16.5 22 13.63 22 10s-2.37-6.5-6.5-6.5zm-1.15 8.05c-.33.23-.7.35-1.07.35-.9 0-1.64-.73-1.64-1.64 0-.37.12-.74.35-1.07.45-.62 1.25-1 2.15-1 .9 0 1.7.38 2.15 1s.35 1.53-.1 2.15c-.23.32-.6.51-1.07.51z M4.5 8H3v4h1.5zM8 3.5H6.5v4H8zM4.5 13H3v4h1.5z" 
              label={t('consultDoctor')} 
            />
            <QuickActionButton onClick={onMedicinesAvailable} iconPath="M21.06 12.01l-2.07 2.07c-.99 1-2.59 1-3.58 0l-4.78-4.78c-1.22-1.22-1.22-3.2 0-4.42l4.78-4.78c.99-.99 2.59-.99 3.58 0l2.07 2.07c.99.99.99 2.6 0 3.59zM19 12l2-2-4-4-2 2-3-3-2 2 3 3-2.01 2.01 2.5 2.5L14 11l4 4 1-1z M2 22l7-7-4-4-3 3v5h5z" label={t('medicinesAvailable')} />
            <QuickActionButton onClick={onMyHealthRecords} iconPath="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" label={t('myHealthRecords')} />
            <QuickActionButton onClick={onSymptomChecker} iconPath="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" label={t('symptomChecker')} />
          </div>
        </section>

        {/* Health Tip */}
        <section className="p-4 bg-green-100 rounded-2xl flex items-center space-x-4 shadow-sm">
          <Icon path="M12 2c-.55 0-1 .45-1 1v1H7c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V17H9v2h2v2h2v-2h2v-2h-4v-2.04c1.63-.33 3-1.46 3.61-2.96C17.08 11.63 19 9.55 19 7V6c0-1.1-.9-2-2-2h-4V3c0-.55-.45-1-1-1zM7 7h10v-.01c0-1.31-1.25-2.42-2.81-2.81L12.9 6.5l-1.8-3.25C9.25 4.57 8 5.68 8 7.01V7H7z" className="w-10 h-10 text-green-600" />
          <div>
            <h3 className="font-bold text-green-800">{t('healthTip')}</h3>
            <p className="text-sm text-green-700">{t('healthTipContent')}</p>
          </div>
        </section>

        {/* Emergency Contact */}
        <section className="p-4 bg-red-100 rounded-2xl text-center shadow-sm">
          <h3 className="font-bold text-red-800">{t('emergencyHelpline')}</h3>
          <p className="text-lg text-red-700 font-semibold tracking-wider">{t('emergencyContent')}</p>
        </section>
        
        {/* Recent Consultations */}
        <section className="p-4 bg-white rounded-2xl space-y-3 shadow-sm">
          <h3 className="font-bold text-slate-800">{t('recentConsultations')}</h3>
          <div className="flex justify-between items-center text-sm">
            <div>
              <p className="font-semibold text-slate-700">Dr. Sharma</p>
              <p className="text-slate-500">12 Sept 2025</p>
            </div>
            <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full">{t('completed')}</span>
          </div>
        </section>

      </main>

      <FloatingActionButton isVisible={isFabVisible} />

      <BottomNavBar 
        activePage={Page.Dashboard}
        onHome={onHome}
        onRecords={onMyHealthRecords}
        onConsults={onConsultDoctor}
        onAlerts={onAlerts}
        onProfile={onProfile}
      />
    </div>
  );
};

export default DashboardPage;