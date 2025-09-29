import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Patient, PatientStatus } from '../types';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const mockPatients: Patient[] = [
  { id: 'PID001', name: 'Sandeep Singh', avatar: 'https://xsgames.co/randomusers/assets/avatars/male/71.jpg', age: 45, gender: 'Male', phone: '9876543210', lastVisit: '28 Oct 2025', status: 'Recovering' },
  { id: 'PID002', name: 'Geeta Rani', avatar: 'https://xsgames.co/randomusers/assets/avatars/female/25.jpg', age: 32, gender: 'Female', phone: '9876543211', lastVisit: '28 Oct 2025', status: 'Stable' },
  { id: 'PID003', name: 'Mohan Lal', avatar: 'https://xsgames.co/randomusers/assets/avatars/male/33.jpg', age: 68, gender: 'Male', phone: '9876543212', lastVisit: '27 Oct 2025', status: 'Critical' },
  { id: 'PID004', name: 'Anita Sharma', avatar: 'https://xsgames.co/randomusers/assets/avatars/female/5.jpg', age: 28, gender: 'Female', phone: '9876543213', lastVisit: '27 Oct 2025', status: 'Stable' },
  { id: 'PID005', name: 'Vikramjeet', avatar: 'https://xsgames.co/randomusers/assets/avatars/male/50.jpg', age: 38, gender: 'Male', phone: '9876543214', lastVisit: '26 Oct 2025', status: 'Recovering' },
  { id: 'PID006', name: 'Sunita Devi', avatar: 'https://xsgames.co/randomusers/assets/avatars/female/46.jpg', age: 55, gender: 'Female', phone: '9876543215', lastVisit: '25 Oct 2025', status: 'Stable' },
];

const StatusBadge: React.FC<{ status: PatientStatus }> = ({ status }) => {
    const { t } = useLanguage();
    const statusMap = {
        Stable: { text: t('stable'), color: 'bg-green-100 text-green-800' },
        Critical: { text: t('critical'), color: 'bg-red-100 text-red-800' },
        Recovering: { text: t('recovering'), color: 'bg-blue-100 text-blue-800' },
    };
    const current = statusMap[status];
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${current.color}`}>{current.text}</span>;
}

const PatientCard: React.FC<{ patient: Patient, onViewDetails: (patient: Patient) => void }> = ({ patient, onViewDetails }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200/80 space-y-3 animate-fade-in">
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-3">
          <img src={patient.avatar} alt={patient.name} className="w-12 h-12 rounded-full object-cover"/>
          <div>
            <p className="font-bold text-slate-800">{patient.name}</p>
            <p className="text-sm text-slate-500">{t('patientInfo', { age: String(patient.age), gender: patient.gender })}</p>
          </div>
        </div>
        <StatusBadge status={patient.status} />
      </div>

      <div className="border-t border-b border-slate-100 py-2 text-sm space-y-1">
        <p><span className="font-medium text-slate-500">{t('phoneNumber')}:</span> <span className="text-slate-700">{patient.phone}</span></p>
        <p><span className="font-medium text-slate-500">{t('lastVisit')}:</span> <span className="text-slate-700">{patient.lastVisit}</span></p>
      </div>

      <button 
        onClick={() => onViewDetails(patient)}
        className="w-full py-2 bg-blue-50 text-blue-600 text-sm font-semibold rounded-lg hover:bg-blue-100 transition-colors"
      >
        {t('viewDetails')}
      </button>
    </div>
  );
};

const ViewPatientsPage: React.FC<{ onBack: () => void; onViewDetails: (patient: Patient) => void; }> = ({ onBack, onViewDetails }) => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>(mockPatients);

  useEffect(() => {
    const lowercasedFilter = searchTerm.toLowerCase();
    const filtered = mockPatients.filter(patient =>
      patient.name.toLowerCase().includes(lowercasedFilter) ||
      patient.id.toLowerCase().includes(lowercasedFilter)
    );
    setFilteredPatients(filtered);
  }, [searchTerm]);

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen">
      <header className="p-4 flex items-center sticky top-0 bg-white/80 backdrop-blur-sm shadow-sm z-10 border-b border-slate-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
          <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 ml-4">{t('viewPatientsTitle')}</h1>
      </header>
      
      <div className="sticky top-[73px] bg-slate-50/95 backdrop-blur-sm p-4 z-9">
        <div className="relative">
          <Icon path="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="search" 
            placeholder={t('searchByNameOrId')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
          />
        </div>
      </div>

      <main className="p-4 pt-2 space-y-4">
        {filteredPatients.length > 0 ? (
          filteredPatients.map(patient => (
            <PatientCard key={patient.id} patient={patient} onViewDetails={onViewDetails} />
          ))
        ) : (
          <div className="text-center py-20 text-slate-500">
            <Icon path="M12 5.5c-3.86 0-7 2.01-7 4.5s3.14 4.5 7 4.5 7-2.01 7-4.5-3.14-4.5-7-4.5zm0 7c-2.76 0-5-1.12-5-2.5S9.24 7.5 12 7.5s5 1.12 5 2.5-2.24 2.5-5 2.5z" className="w-16 h-16 mx-auto text-slate-300 mb-4" />
            <p>{t('noPatientsFound')}</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ViewPatientsPage;
