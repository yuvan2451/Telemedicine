import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const recordIcons = {
  prescription: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H9v-2h6v2zm3-4H6v-2h12v2zm0-4H6V6h12v4z",
  report: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
  bill: "M18 17H6v-2h12v2zm0-4H6v-2h12v2zm0-4H6V7h12v2zM3 22l1.5-1.5L6 22l1.5-1.5L9 22l1.5-1.5L12 22l1.5-1.5L15 22l1.5-1.5L18 22l1.5-1.5L21 22V2l-1.5 1.5L18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2 4.5 3.5 3 2v20z"
};

type RecordType = 'prescription' | 'report' | 'bill';

interface Record {
  id: number;
  type: RecordType;
  title: string;
  doctor: string;
  date: string;
}

const allRecords: Record[] = [
    { id: 1, type: 'report', title: 'bloodTestReport', doctor: 'drGupta', date: '15 Sep 2025' },
    { id: 2, type: 'prescription', title: 'prescription', doctor: 'drGupta', date: '15 Sep 2025' },
    { id: 3, type: 'bill', title: 'consultationBill', doctor: 'drSharma', date: '12 Sep 2025' },
    { id: 4, type: 'report', title: 'xrayReport', doctor: 'drBedi', date: '05 Aug 2025' },
    { id: 5, type: 'prescription', title: 'prescription', doctor: 'drMehta', date: '20 Jul 2025' },
];

const FilterButton = ({ label, isActive, onClick }: { label: string, isActive: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 w-full ${
      isActive ? 'bg-blue-500 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-200'
    }`}
    aria-pressed={isActive}
  >
    {label}
  </button>
);

const HealthRecordsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');

  const filteredRecords = allRecords.filter(record => filter === 'all' || record.type === filter);

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen">
      <header className="p-4 flex items-center sticky top-0 bg-white/80 backdrop-blur-sm shadow-sm z-10 border-b border-slate-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
          <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 ml-4">{t('myHealthRecordsTitle')}</h1>
      </header>
      
      <div className="sticky top-[73px] bg-slate-50 p-4 z-10">
        {/* Filters */}
        <div className="flex space-x-2 bg-slate-100 p-1 rounded-full border border-slate-200">
          <FilterButton label={t('all')} isActive={filter === 'all'} onClick={() => setFilter('all')} />
          <FilterButton label={t('prescriptions')} isActive={filter === 'prescription'} onClick={() => setFilter('prescription')} />
          <FilterButton label={t('labReports')} isActive={filter === 'report'} onClick={() => setFilter('report')} />
          <FilterButton label={t('bills')} isActive={filter === 'bill'} onClick={() => setFilter('bill')} />
        </div>
      </div>
      
      <main className="p-4 pt-0 space-y-4">
        {/* Records List */}
        <div className="space-y-3">
          {filteredRecords.map(record => (
            <div key={record.id} className="bg-white p-4 rounded-lg shadow-sm flex items-center space-x-4 animate-fade-in">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Icon path={recordIcons[record.type]} className="w-6 h-6 text-blue-500" />
              </div>
              <div className="flex-grow">
                <p className="font-bold text-slate-800">{t(record.title as any)}</p>
                <p className="text-sm text-slate-500">{t(record.doctor as any)} • {record.date}</p>
              </div>
              <button className="px-4 py-2 bg-blue-50 text-blue-600 text-sm font-semibold rounded-full hover:bg-blue-100 transition-colors">
                {t('viewDetails')}
              </button>
            </div>
          ))}
          {filteredRecords.length === 0 && (
            <div className="text-center py-10 animate-fade-in">
                <p className="text-slate-500">No records found for this category.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HealthRecordsPage;
