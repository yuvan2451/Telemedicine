import React from 'react';
import { useLanguage, TranslationKey } from '../contexts/LanguageContext';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const alertMeta = {
  appointment: {
    icon: "M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z",
    color: "bg-blue-100 text-blue-500",
  },
  prescription: {
    icon: "M21.06 12.01l-2.07 2.07c-.99 1-2.59 1-3.58 0l-4.78-4.78c-1.22-1.22-1.22-3.2 0-4.42l4.78-4.78c.99-.99 2.59-.99 3.58 0l2.07 2.07c.99.99.99 2.6 0 3.59zM19 12l2-2-4-4-2 2-3-3-2 2 3 3-2.01 2.01 2.5 2.5L14 11l4 4 1-1z M2 22l7-7-4-4-3 3v5h5z",
    color: "bg-green-100 text-green-600",
  },
  tip: {
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z",
    color: "bg-yellow-100 text-yellow-600",
  },
};

type AlertType = 'appointment' | 'prescription' | 'tip';

interface Alert {
  id: number;
  type: AlertType;
  titleKey: TranslationKey;
  messageKey: TranslationKey;
  time: string;
}

const allAlerts: Alert[] = [
    { id: 1, type: 'appointment', titleKey: 'appointmentReminder', messageKey: 'appointmentMessage', time: '1d ago' },
    { id: 2, type: 'prescription', titleKey: 'refillReminder', messageKey: 'refillMessage', time: '3d ago' },
    { id: 3, type: 'tip', titleKey: 'newHealthTip', messageKey: 'tipMessage', time: '5d ago' },
];

const AlertsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen">
      <header className="p-4 flex items-center sticky top-0 bg-white/80 backdrop-blur-sm shadow-sm z-10 border-b border-slate-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
          <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 ml-4">{t('alertsTitle')}</h1>
      </header>
      
      <main className="p-4 space-y-3">
        {allAlerts.length > 0 ? (
          allAlerts.map(alert => (
            <div key={alert.id} className="bg-white p-4 rounded-lg shadow-sm flex items-start space-x-4 animate-fade-in">
              <div className={`flex-shrink-0 w-12 h-12 ${alertMeta[alert.type].color} rounded-full flex items-center justify-center`}>
                <Icon path={alertMeta[alert.type].icon} className="w-6 h-6" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-baseline">
                    <p className="font-bold text-slate-800">{t(alert.titleKey)}</p>
                    <p className="text-xs text-slate-400">{alert.time}</p>
                </div>
                <p className="text-sm text-slate-600">{t(alert.messageKey)}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 animate-fade-in">
            <Icon path="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" className="w-16 h-16 mx-auto text-slate-300" />
            <p className="mt-4 text-slate-500">{t('noAlerts')}</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default AlertsPage;
