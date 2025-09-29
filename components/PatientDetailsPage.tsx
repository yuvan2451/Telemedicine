
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { AppointmentRequest } from '../types';

// --- MOCK DATA ---
const patientDetails = {
  vitals: {
    bp: '120/80',
    heartRate: '75',
    spO2: '98',
    temperature: '98.6',
  },
  allergies: 'No Known Allergies',
  history: [
    { type: 'consultation', date: '27 Oct 2025', title: 'Consultation with Dr. Sharma', details: 'Follow-up for blood pressure.' },
    { type: 'report', date: '15 Sep 2025', title: 'Lab Report Uploaded', details: 'Blood test results are normal.' },
    { type: 'prescription', date: '15 Sep 2025', title: 'Prescription Issued', details: 'Prescribed medication for fever.' },
    { type: 'consultation', date: '05 Aug 2025', title: 'Consultation with Dr. Bedi', details: 'Initial check-up for joint pain.' },
  ],
};

// --- ICON COMPONENT ---
const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const vitalIcons = {
    bp: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-2.29-5.88L12 11.83l2.29 2.29c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L13.41 10l2.29-2.29c.39-.39.39-1.02 0-1.41-.39-.39-1.02-.39-1.41 0L12 8.17 9.71 5.88c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41L10.59 10 8.3 12.29c-.39.39-.39 1.02 0 1.41.39.39 1.03.39 1.41 0z",
    heartRate: "m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
    spO2: "M18 4h-2v7.5c0 1.93-1.57 3.5-3.5 3.5S9 13.43 9 11.5V4H7v7.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V4z",
    temperature: "M15 13V5c0-1.66-1.34-3-3-3S9 3.34 9 5v8c-1.21.91-2 2.37-2 4 0 2.76 2.24 5 5 5s5-2.24 5-5c0-1.63-.79-3.09-2-4zm-4-8c0-.55.45-1 1-1s1 .45 1 1v3.55c-.34-.09-.69-.14-1.05-.14-.35 0-.7.05-1.05.14V5z"
};

const historyIcons = {
    consultation: { path: "M15.5 3.5c-1.42 0-2.73.45-3.81 1.19l-1.42-1.42L8.84 4.7l1.42 1.42C9.66 7.19 9 8.5 9 10s.66 2.81 1.27 3.88l-1.42 1.42 1.41 1.41 1.42-1.42c1.08.74 2.39 1.19 3.81 1.19C19.63 16.5 22 13.63 22 10s-2.37-6.5-6.5-6.5z", color: "bg-blue-500" },
    report: { path: "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z", color: "bg-green-500" },
    prescription: { path: "M20 6h-8l-2-2H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-5 6H9v-2h6v2z", color: "bg-purple-500" },
};

// --- SUB-COMPONENTS ---
const VitalCard: React.FC<{ iconPath: string; label: string; value: string; unit: string; }> = ({ iconPath, label, value, unit }) => (
    <div className="bg-white p-3 rounded-lg shadow-sm flex items-center space-x-3">
        <div className="p-2 bg-slate-100 rounded-full">
            <Icon path={iconPath} className="w-5 h-5 text-slate-600"/>
        </div>
        <div>
            <p className="text-sm text-slate-500">{label}</p>
            <p className="font-bold text-slate-800">{value} <span className="text-sm font-normal text-slate-500">{unit}</span></p>
        </div>
    </div>
);

// --- MAIN PAGE COMPONENT ---
const PatientDetailsPage: React.FC<{ patient: AppointmentRequest, onBack: () => void; onStartVideoCall: (patient: AppointmentRequest) => void; }> = ({ patient, onBack, onStartVideoCall }) => {
    const { t } = useLanguage();
    
    return (
        <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen">
             <header className="p-4 flex items-center bg-slate-50">
                <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200" aria-label={t('back')}>
                <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
                </button>
                <h1 className="text-xl font-bold text-slate-800 ml-4">{t('patientDetailsTitle')}</h1>
            </header>

            {/* Sticky Patient Header */}
            <div className="sticky top-0 bg-slate-50/90 backdrop-blur-sm z-10 p-4 border-b border-slate-200">
                <div className="flex items-center space-x-4 mb-4">
                    <img src={patient.patientAvatar} alt={patient.patientName} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" />
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">{patient.patientName}</h2>
                        <p className="text-slate-500">{t('patientInfo', { age: String(patient.age), gender: patient.gender })}</p>
                    </div>
                </div>
                <div className="flex space-x-3">
                    <button onClick={() => onStartVideoCall(patient)} className="w-full py-2.5 flex items-center justify-center space-x-2 text-sm font-bold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                        <Icon path="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" className="w-5 h-5" />
                        <span>{t('startVideoCall')}</span>
                    </button>
                    <button className="w-full py-2.5 flex items-center justify-center space-x-2 text-sm font-bold text-slate-700 bg-slate-200 rounded-lg hover:bg-slate-300 transition-colors">
                        <Icon path="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" className="w-5 h-5"/>
                        <span>{t('sendMessage')}</span>
                    </button>
                </div>
            </div>

            {/* Scrollable Content */}
            <main className="p-4 space-y-6">
                <section>
                    <h3 className="font-bold text-slate-700 mb-3">{t('vitals')}</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <VitalCard iconPath={vitalIcons.bp} label={t('bloodPressure')} value={patientDetails.vitals.bp} unit="mmHg"/>
                        <VitalCard iconPath={vitalIcons.heartRate} label={t('heartRate')} value={patientDetails.vitals.heartRate} unit="bpm"/>
                        <VitalCard iconPath={vitalIcons.spO2} label={t('oxygenSaturation')} value={patientDetails.vitals.spO2} unit="%"/>
                        <VitalCard iconPath={vitalIcons.temperature} label={t('temperature')} value={patientDetails.vitals.temperature} unit="°F"/>
                    </div>
                </section>

                <section>
                    <h3 className="font-bold text-slate-700 mb-2">{t('allergies')}</h3>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                        <p className="text-slate-600">{t('noKnownAllergies')}</p>
                    </div>
                </section>

                <section>
                    <h3 className="font-bold text-slate-700 mb-4">{t('medicalHistory')}</h3>
                    <div className="relative">
                        {/* Vertical line */}
                        <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-slate-200"></div>
                        
                        <div className="space-y-6">
                        {patientDetails.history.map((item, index) => {
                             const iconInfo = historyIcons[item.type as keyof typeof historyIcons];
                             return (
                                <div key={index} className="flex items-start space-x-4 pl-12 relative">
                                    <div className={`absolute left-0 top-1 w-10 h-10 ${iconInfo.color} rounded-full flex items-center justify-center ring-4 ring-slate-50`}>
                                        <Icon path={iconInfo.path} className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="bg-white p-4 rounded-lg shadow-sm w-full">
                                        <p className="font-bold text-slate-800">{item.title}</p>
                                        <p className="text-sm text-slate-600 mt-1">{item.details}</p>
                                        <p className="text-xs text-slate-400 mt-2">{item.date}</p>
                                    </div>
                                </div>
                             )
                        })}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
};

export default PatientDetailsPage;