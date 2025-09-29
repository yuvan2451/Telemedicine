
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { logo } from '../assets/logo';
import { AppointmentRequest } from '../types';

// --- TYPE DEFINITIONS ---
type Doctor = {
  name: string;
}

interface DoctorDashboardPageProps {
  doctor: Doctor;
  onLogout: () => void;
  onViewPatients: () => void;
  onManageAppointments: () => void;
  onUploadPrescription: () => void;
  onStartVideoCall: (patient: AppointmentRequest) => void;
}

// --- SVG ICON COMPONENT ---
const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

// --- DOCTOR BOTTOM NAV BAR ---
const DoctorBottomNavBar: React.FC<{
  onPatients: () => void;
  onAppointments: () => void;
}> = ({ onPatients, onAppointments }) => {
  const { t } = useLanguage();

  const NavItem = ({ iconPath, label, active = false, onClick }: { iconPath: string, label: string, active?: boolean, onClick?: () => void }) => (
    <button onClick={onClick} className={`flex flex-col items-center space-y-1 w-1/4 ${active ? 'text-blue-500' : 'text-slate-500'} hover:text-blue-500 transition-colors`}>
      <Icon path={iconPath} />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );

  return (
    <footer className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-white/90 backdrop-blur-sm shadow-[0_-2px_10px_rgba(0,0,0,0.05)] rounded-t-2xl">
      <nav className="flex justify-around p-3">
        <NavItem iconPath="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" label={t('d_home')} active={true} />
        <NavItem onClick={onPatients} iconPath="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" label={t('d_patients')} />
        <NavItem onClick={onAppointments} iconPath="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" label={t('d_appointments')} />
        <NavItem iconPath="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" label={t('d_profile')} />
      </nav>
    </footer>
  );
};


// --- DASHBOARD SUB-COMPONENTS ---
const QuickActionButton = ({ iconPath, label, onClick }: { iconPath: string, label: string, onClick?: () => void }) => (
  <button onClick={onClick} className="flex flex-col items-center justify-center space-y-2 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
    <div className="p-4 bg-blue-100 rounded-full">
      <Icon path={iconPath} className="w-8 h-8 text-blue-600" />
    </div>
    <span className="text-sm font-semibold text-slate-700 text-center">{label}</span>
  </button>
);

const AppointmentCard = ({ name, time, type }: { name: string, time: string, type: 'online' | 'in-person' }) => {
  const { t } = useLanguage();
  const isOnline = type === 'online';
  return (
    <div className="flex-shrink-0 w-full bg-white p-4 rounded-xl shadow-sm flex items-center space-x-4">
      <img src={`https://xsgames.co/randomusers/assets/avatars/${isOnline ? 'male' : 'female'}/${Math.floor(Math.random() * 78)}.jpg`} alt={name} className="w-12 h-12 rounded-full object-cover" />
      <div className="flex-grow">
        <p className="font-bold text-slate-800">{name}</p>
        <p className="text-sm text-slate-500">{time}</p>
      </div>
      <div className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center space-x-1.5 ${isOnline ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
        <Icon path={isOnline ? "M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" : "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"} className="w-3.5 h-3.5" />
        <span>{isOnline ? t('online') : t('inPerson')}</span>
      </div>
    </div>
  );
};

// --- MAIN DOCTOR DASHBOARD COMPONENT ---
const DoctorDashboardPage: React.FC<DoctorDashboardPageProps> = ({ doctor, onLogout, onViewPatients, onManageAppointments, onUploadPrescription, onStartVideoCall }) => {
  const { t } = useLanguage();

  const appointments = [
    { name: 'Ramesh Kumar', time: '10:30 AM - 10:45 AM', type: 'online' as const },
    { name: 'Sunita Devi', time: '11:00 AM - 11:15 AM', type: 'in-person' as const },
    { name: 'Amit Singh', time: '11:30 AM - 11:45 AM', type: 'online' as const },
    { name: 'Priya Sharma', time: '12:00 PM - 12:15 PM', type: 'in-person' as const },
  ];
  
  const handleStartCall = () => {
    // For demo purposes, we'll start a call with a mock patient from the appointments list.
    const mockPatientForCall: AppointmentRequest = {
        id: 101,
        patientName: appointments[0].name,
        patientAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/71.jpg',
        age: 45,
        gender: 'Male',
        reason: 'Scheduled video call',
        timeSlot: appointments[0].time,
        type: 'Online',
        status: 'confirmed',
    };
    onStartVideoCall(mockPatientForCall);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen pb-24 animate-fade-in">
      {/* Header */}
      <header className="p-4 sticky top-0 bg-slate-50/80 backdrop-blur-sm z-10">
        <div className="flex justify-between items-center">
          <img src={logo} alt="Sanjeevani Logo" className="h-10" />
          <button onClick={onLogout} className="p-2 rounded-full text-slate-600 hover:bg-slate-200" aria-label={t('logout')}>
            <Icon path="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
          </button>
        </div>
        <div className="mt-4">
          <h1 className="text-2xl font-bold text-slate-800">{t('doctorDashboardWelcome', { name: doctor.name })}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 space-y-6">

        {/* Today's Appointments */}
        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-3 px-1">{t('todaysAppointments')}</h2>
          <div className="space-y-4">
            {appointments.map((appt, index) => (
              <AppointmentCard key={index} name={appt.name} time={appt.time} type={appt.type} />
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-3 px-1">{t('quickActions')}</h2>
          <div className="grid grid-cols-2 gap-4">
            <QuickActionButton onClick={onViewPatients} iconPath="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" label={t('viewPatients')} />
            <QuickActionButton onClick={onManageAppointments} iconPath="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" label={t('manageAppointments')} />
            <QuickActionButton onClick={onUploadPrescription} iconPath="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" label={t('uploadPrescription')} />
            <QuickActionButton onClick={handleStartCall} iconPath="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" label={t('videoCall')} />
          </div>
        </section>

        {/* Notifications */}
        <section>
            <h2 className="text-xl font-bold text-slate-800 mb-3 px-1">{t('notifications')}</h2>
            <div className="bg-white p-4 rounded-xl shadow-sm flex items-start space-x-4">
                 <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Icon path="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" className="w-5 h-5 text-yellow-600" />
                </div>
                <div className="flex-grow">
                    <p className="font-bold text-slate-800">{t('newAppointmentRequest')}</p>
                    <p className="text-sm text-slate-600">{t('requestDetails', { patientName: 'Sandeep Singh' })}</p>
                </div>
            </div>
        </section>
      </main>

      <DoctorBottomNavBar onPatients={onViewPatients} onAppointments={onManageAppointments} />
    </div>
  );
};

export default DoctorDashboardPage;