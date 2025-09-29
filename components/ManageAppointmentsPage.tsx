
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { AppointmentRequest } from '../types';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const mockRequests: AppointmentRequest[] = [
  { id: 1, patientName: 'Sandeep Singh', patientAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/71.jpg', age: 45, gender: 'Male', reason: 'Fever and cough', timeSlot: '28 Oct 2025, 11:00 AM', type: 'Online', status: 'pending' },
  { id: 2, patientName: 'Geeta Rani', patientAvatar: 'https://xsgames.co/randomusers/assets/avatars/female/25.jpg', age: 32, gender: 'Female', reason: 'Routine check-up', timeSlot: '28 Oct 2025, 02:00 PM', type: 'In-person', status: 'pending' },
  { id: 3, patientName: 'Mohan Lal', patientAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/33.jpg', age: 68, gender: 'Male', reason: 'Blood pressure follow-up', timeSlot: '27 Oct 2025, 10:00 AM', type: 'In-person', status: 'confirmed' },
  { id: 4, patientName: 'Anita Sharma', patientAvatar: 'https://xsgames.co/randomusers/assets/avatars/female/5.jpg', age: 28, gender: 'Female', reason: 'Skin rash', timeSlot: '27 Oct 2025, 04:00 PM', type: 'Online', status: 'rejected' },
  { id: 5, patientName: 'Vikramjeet', patientAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/50.jpg', age: 38, gender: 'Male', reason: 'Stomach pain', timeSlot: '29 Oct 2025, 09:30 AM', type: 'In-person', status: 'pending' },
];

type StatusFilter = 'all' | 'pending' | 'confirmed' | 'rejected';

const StatusBadge: React.FC<{ status: AppointmentRequest['status'] }> = ({ status }) => {
    const { t } = useLanguage();
    const statusStyles = {
        pending: { text: t('statusPending'), bg: 'bg-yellow-100', text_color: 'text-yellow-800' },
        confirmed: { text: t('statusConfirmed'), bg: 'bg-green-100', text_color: 'text-green-800' },
        rejected: { text: t('statusRejected'), bg: 'bg-red-100', text_color: 'text-red-800' },
    };
    const currentStatus = statusStyles[status];
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${currentStatus.bg} ${currentStatus.text_color}`}>{currentStatus.text}</span>;
}

const AppointmentRequestCard: React.FC<{
  request: AppointmentRequest;
  onApprove: (id: number) => void;
  onDeny: (id: number) => void;
  onViewDetails: (request: AppointmentRequest) => void;
}> = ({ request, onApprove, onDeny, onViewDetails }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80 space-y-4 animate-fade-in">
      <div className="flex justify-between items-start">
        <button onClick={() => onViewDetails(request)} className="flex items-center space-x-3 text-left w-full hover:bg-slate-50 p-2 -m-2 rounded-lg transition-colors">
          <img src={request.patientAvatar} alt={request.patientName} className="w-12 h-12 rounded-full object-cover"/>
          <div>
            <p className="font-bold text-slate-800">{request.patientName}</p>
            <p className="text-sm text-slate-500">{t('patientInfo', { age: String(request.age), gender: request.gender })}</p>
          </div>
        </button>
        <div className="flex-shrink-0 ml-2">
            <StatusBadge status={request.status} />
        </div>
      </div>
      
      <div className="space-y-2 text-sm pl-1">
        <div className="flex">
            <p className="w-28 text-slate-500 font-medium">{t('reasonForVisit')}</p>
            <p className="text-slate-700 font-semibold">{request.reason}</p>
        </div>
         <div className="flex">
            <p className="w-28 text-slate-500 font-medium">{t('preferredSlot')}</p>
            <p className="text-slate-700">{request.timeSlot}</p>
        </div>
        <div className="flex">
            <p className="w-28 text-slate-500 font-medium">{t('consultationType')}</p>
            <p className={`font-semibold ${request.type === 'Online' ? 'text-blue-600' : 'text-green-600'}`}>{request.type}</p>
        </div>
      </div>

      {request.status === 'pending' && (
        <div className="flex space-x-3 pt-2 border-t border-slate-100">
          <button onClick={() => onDeny(request.id)} className="w-full py-2.5 flex items-center justify-center space-x-2 text-sm font-bold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
            <Icon path="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" className="w-5 h-5"/>
            <span>{t('deny')}</span>
          </button>
          <button onClick={() => onApprove(request.id)} className="w-full py-2.5 flex items-center justify-center space-x-2 text-sm font-bold text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors">
            <Icon path="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" className="w-5 h-5"/>
            <span>{t('approve')}</span>
          </button>
        </div>
      )}
    </div>
  );
};

const FilterButton: React.FC<{ label: string; isActive: boolean; onClick: () => void }> = ({ label, isActive, onClick }) => (
    <button onClick={onClick} className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${isActive ? 'bg-blue-500 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>
        {label}
    </button>
);


const ManageAppointmentsPage: React.FC<{ onBack: () => void; onViewDetails: (patient: AppointmentRequest) => void; }> = ({ onBack, onViewDetails }) => {
  const { t } = useLanguage();
  const [requests, setRequests] = useState<AppointmentRequest[]>(mockRequests);
  const [filter, setFilter] = useState<StatusFilter>('pending');

  const handleApprove = (id: number) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'confirmed' } : req));
  };
  
  const handleDeny = (id: number) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'rejected' } : req));
  };

  const filteredRequests = requests.filter(req => filter === 'all' || req.status === filter);

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen">
      <header className="p-4 flex items-center sticky top-0 bg-white/80 backdrop-blur-sm shadow-sm z-10 border-b border-slate-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
          <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 ml-4">{t('manageAppointmentsTitle')}</h1>
      </header>
      
      <div className="sticky top-[73px] bg-slate-50/95 backdrop-blur-sm p-4 z-9">
        <div className="flex items-center space-x-3 p-1 bg-slate-200/70 rounded-full">
            <FilterButton label={t('pending')} isActive={filter === 'pending'} onClick={() => setFilter('pending')} />
            <FilterButton label={t('confirmed')} isActive={filter === 'confirmed'} onClick={() => setFilter('confirmed')} />
            <FilterButton label={t('rejected')} isActive={filter === 'rejected'} onClick={() => setFilter('rejected')} />
            <FilterButton label={t('all')} isActive={filter === 'all'} onClick={() => setFilter('all')} />
        </div>
      </div>

      <main className="p-4 pt-2 space-y-4">
        {filteredRequests.length > 0 ? (
            filteredRequests.map(req => (
                <AppointmentRequestCard key={req.id} request={req} onApprove={handleApprove} onDeny={handleDeny} onViewDetails={onViewDetails} />
            ))
        ) : (
            <div className="text-center py-20 text-slate-500">
                 <Icon path="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                <p>{t('noRequests')}</p>
            </div>
        )}
      </main>
    </div>
  );
};

export default ManageAppointmentsPage;
