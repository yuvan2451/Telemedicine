import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Page } from '../types';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const NavItem = ({ iconPath, label, active = false, onClick }: { iconPath: string, label: string, active?: boolean, onClick?: () => void }) => (
  <button onClick={onClick} className={`flex flex-col items-center space-y-1 w-1/5 ${active ? 'text-blue-500' : 'text-slate-500'} hover:text-blue-500 transition-colors`}>
    <Icon path={iconPath} />
    <span className="text-xs font-medium">{label}</span>
  </button>
);

interface BottomNavBarProps {
  activePage: Page;
  onHome: () => void;
  onRecords: () => void;
  onConsults: () => void;
  onAlerts: () => void;
  onProfile: () => void;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activePage, onHome, onRecords, onConsults, onAlerts, onProfile }) => {
  const { t } = useLanguage();

  return (
    <footer className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-white/90 backdrop-blur-sm shadow-[0_-2px_10px_rgba(0,0,0,0.05)] rounded-t-2xl">
      <nav className="flex justify-around p-3">
        <NavItem onClick={onHome} iconPath="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" label={t('home')} active={activePage === Page.Dashboard} />
        <NavItem onClick={onRecords} iconPath="M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V6h5.17l2 2H20v10z" label={t('records')} active={activePage === Page.HealthRecords} />
        <NavItem onClick={onConsults} iconPath="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H9v-2h6v2zm3-4H6v-2h12v2zm0-4H6V6h12v4z" label={t('consults')} active={activePage === Page.FindDoctor} />
        <NavItem onClick={onAlerts} iconPath="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" label={t('alerts')} active={activePage === Page.Alerts} />
        <NavItem onClick={onProfile} iconPath="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" label={t('profile')} active={activePage === Page.Profile} />
      </nav>
    </footer>
  );
};

export default BottomNavBar;
