import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { logo } from '../assets/logo';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

interface RoleSelectionPageProps {
  onSelectRole: (role: 'patient' | 'doctor') => void;
}

const RoleSelectionPage: React.FC<RoleSelectionPageProps> = ({ onSelectRole }) => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-sm p-8 space-y-8 bg-white rounded-2xl shadow-lg animate-fade-in">
      <img src={logo} alt="Sanjeevani Logo" className="mx-auto h-20" />
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">{t('continueAs')}</h1>
      </div>

      <div className="space-y-6">
        {/* Patient Card */}
        <button
          onClick={() => onSelectRole('patient')}
          className="w-full p-4 bg-white border-2 border-green-200 rounded-2xl shadow-md flex items-center space-x-4 text-left transform hover:scale-105 hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-300"
          aria-label={`${t('patient')}: ${t('patientDescription')}`}
        >
          <div className="p-3 bg-green-100 rounded-full">
            <Icon path="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" className="w-8 h-8 text-green-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-green-800">{t('patient')}</h2>
            <p className="text-slate-500 text-sm mt-1">{t('patientDescription')}</p>
          </div>
        </button>

        {/* Doctor Card */}
        <button
          onClick={() => onSelectRole('doctor')}
          className="w-full p-4 bg-white border-2 border-blue-200 rounded-2xl shadow-md flex items-center space-x-4 text-left transform hover:scale-105 hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300"
          aria-label={`${t('doctor')}: ${t('doctorDescription')}`}
        >
          <div className="p-3 bg-blue-100 rounded-full">
            <Icon path="M15.5 3.5c-1.42 0-2.73.45-3.81 1.19l-1.42-1.42L8.84 4.7l1.42 1.42C9.66 7.19 9 8.5 9 10s.66 2.81 1.27 3.88l-1.42 1.42 1.41 1.41 1.42-1.42c1.08.74 2.39 1.19 3.81 1.19C19.63 16.5 22 13.63 22 10s-2.37-6.5-6.5-6.5z" className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-blue-800">{t('doctor')}</h2>
            <p className="text-slate-500 text-sm mt-1">{t('doctorDescription')}</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default RoleSelectionPage;