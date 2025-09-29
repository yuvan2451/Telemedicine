import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

interface DoctorLoginPageProps {
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  onLogin: () => void;
  onRegister: () => void;
  onBack: () => void;
}

const DoctorLoginPage: React.FC<DoctorLoginPageProps> = ({ email, setEmail, password, setPassword, onLogin, onRegister, onBack }) => {
  const { t } = useLanguage();
  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg relative animate-fade-in">
       <button onClick={onBack} className="absolute top-4 left-4 p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors" aria-label={t('back')}>
        <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6" />
      </button>

      <div className="text-center">
        <div className="inline-block p-3 bg-blue-100 rounded-full mb-4">
            <Icon path="M15.5 3.5c-1.42 0-2.73.45-3.81 1.19l-1.42-1.42L8.84 4.7l1.42 1.42C9.66 7.19 9 8.5 9 10s.66 2.81 1.27 3.88l-1.42 1.42 1.41 1.41 1.42-1.42c1.08.74 2.39 1.19 3.81 1.19C19.63 16.5 22 13.63 22 10s-2.37-6.5-6.5-6.5z" className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800">{t('doctorPortalTitle')}</h1>
      </div>
      
      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
        <div className="relative">
          <label htmlFor="email" className="sr-only">Hospital Email ID</label>
           <Icon path="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 placeholder:text-slate-500"
            placeholder={t('hospitalEmailPlaceholder')}
          />
        </div>

        <div className="relative">
          <label htmlFor="password" className="sr-only">Password</label>
          <Icon path="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 placeholder:text-slate-500"
            placeholder={t('passwordPlaceholder')}
          />
        </div>

        <div className="text-right">
             <button type="button" className="text-sm font-medium text-blue-500 hover:text-blue-600 focus:outline-none">
                {t('forgotPassword')}
            </button>
        </div>
        
        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {t('login')}
        </button>
      </form>
      
      <p className="text-center text-sm text-slate-500">
        <button onClick={onRegister} className="font-medium text-blue-500 hover:text-blue-600 focus:outline-none">
          {t('registerAsDoctor')}
        </button>
      </p>
    </div>
  );
};

export default DoctorLoginPage;