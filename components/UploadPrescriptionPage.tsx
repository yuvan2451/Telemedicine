
import React, { useState, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Medicine } from '../types';

// --- ICON COMPONENT ---
const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

// --- TAB BUTTON COMPONENT ---
const TabButton = ({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-1/2 py-3 text-center font-semibold transition-colors duration-200 border-b-2 ${
      isActive ? 'text-blue-600 border-blue-600' : 'text-slate-500 border-transparent hover:border-slate-300'
    }`}
    aria-pressed={isActive}
  >
    {label}
  </button>
);

// --- UPLOAD PRESCRIPTION PAGE ---
const UploadPrescriptionPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'upload' | 'manual'>('manual');
  
  // State for file upload
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // State for manual entry
  const [patientName, setPatientName] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [medicines, setMedicines] = useState<Medicine[]>([
    { id: 1, name: '', dosage: '', duration: '', instructions: '' },
  ]);
  const [notes, setNotes] = useState('');

  // --- HANDLERS ---
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setUploadedFile(event.target.files[0]);
    }
  };

  const handleAddMedicine = () => {
    setMedicines([...medicines, { id: Date.now(), name: '', dosage: '', duration: '', instructions: '' }]);
  };

  const handleMedicineChange = (id: number, field: keyof Omit<Medicine, 'id'>, value: string) => {
    setMedicines(medicines.map(med => med.id === id ? { ...med, [field]: value } : med));
  };
  
  const handleRemoveMedicine = (id: number) => {
    setMedicines(medicines.filter(med => med.id !== id));
  };

  const handleSaveAndSend = () => {
    if (activeTab === 'upload' && !uploadedFile) {
      alert('Please upload a file.');
      return;
    }
    if (activeTab === 'manual' && (!patientName.trim() || !diagnosis.trim() || medicines.some(m => !m.name.trim()))) {
      alert('Please fill in all required fields.');
      return;
    }
    alert(t('prescriptionSuccess'));
    onBack();
  };

  // --- RENDER METHODS ---
  const renderFileUpload = () => (
    <div className="p-6">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="application/pdf,image/jpeg,image/png"
        className="hidden"
      />
      <div
        onClick={() => fileInputRef.current?.click()}
        className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
      >
        <Icon path="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z" className="w-12 h-12 text-slate-400 mb-4" />
        <p className="text-slate-500 font-semibold">{t('tapToUpload')}</p>
        <p className="text-sm text-slate-400">PDF, JPG, PNG</p>
      </div>
      {uploadedFile && (
        <div className="mt-4 p-3 bg-blue-50 text-blue-800 rounded-lg flex items-center justify-between">
          <span className="font-medium text-sm">{uploadedFile.name}</span>
          <button onClick={() => setUploadedFile(null)} className="text-blue-600 hover:text-blue-800">
            <Icon path="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" className="w-5 h-5"/>
          </button>
        </div>
      )}
    </div>
  );
  
  const renderManualEntry = () => (
    <form className="p-6 space-y-6">
       <div className="space-y-2">
        <label htmlFor="patient-name" className="text-sm font-medium text-slate-600">{t('patientName')}</label>
        <input id="patient-name" type="text" value={patientName} onChange={e => setPatientName(e.target.value)} placeholder={t('patientName')} className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>
       <div className="space-y-2">
        <label htmlFor="diagnosis" className="text-sm font-medium text-slate-600">{t('diagnosisSymptoms')}</label>
        <textarea id="diagnosis" value={diagnosis} onChange={e => setDiagnosis(e.target.value)} placeholder={t('diagnosisSymptoms')} rows={2} className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-slate-600">{t('medicines')}</h3>
        {medicines.map((med, index) => (
          <div key={med.id} className="p-4 bg-slate-50 border border-slate-200/80 rounded-lg space-y-3 relative">
             {medicines.length > 1 && (
              <button type="button" onClick={() => handleRemoveMedicine(med.id)} className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-500">
                <Icon path="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" className="w-4 h-4" />
              </button>
            )}
            <input type="text" value={med.name} onChange={e => handleMedicineChange(med.id, 'name', e.target.value)} placeholder={t('medicineName')} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
            <div className="grid grid-cols-2 gap-3">
                <input type="text" value={med.dosage} onChange={e => handleMedicineChange(med.id, 'dosage', e.target.value)} placeholder={t('dosage')} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
                <input type="text" value={med.duration} onChange={e => handleMedicineChange(med.id, 'duration', e.target.value)} placeholder={t('duration')} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <input type="text" value={med.instructions} onChange={e => handleMedicineChange(med.id, 'instructions', e.target.value)} placeholder={t('instructions')} className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
        ))}
        <button type="button" onClick={handleAddMedicine} className="w-full py-2 border-2 border-dashed border-slate-300 text-slate-500 font-semibold text-sm rounded-lg hover:bg-slate-100 hover:border-slate-400 transition-colors">{t('addMedicine')}</button>
      </div>
      <div className="space-y-2">
        <label htmlFor="notes" className="text-sm font-medium text-slate-600">{t('additionalNotes')}</label>
        <textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder={t('additionalNotes')} rows={3} className="w-full px-3 py-2 bg-slate-100 border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>
    </form>
  );

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen flex flex-col">
      <header className="p-4 flex items-center sticky top-0 bg-white/80 backdrop-blur-sm shadow-sm z-10 border-b border-slate-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
          <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 ml-4">{t('uploadPrescriptionTitle')}</h1>
      </header>

      <div className="flex bg-white border-b border-slate-200">
        <TabButton label={t('enterManually')} isActive={activeTab === 'manual'} onClick={() => setActiveTab('manual')} />
        <TabButton label={t('uploadFile')} isActive={activeTab === 'upload'} onClick={() => setActiveTab('upload')} />
      </div>

      <main className="flex-1 bg-white">
        {activeTab === 'upload' ? renderFileUpload() : renderManualEntry()}
      </main>
      
      <footer className="p-4 bg-white border-t border-slate-200">
        <button
          onClick={handleSaveAndSend}
          className="w-full py-3.5 text-lg font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
        >
          {t('saveAndSend')}
        </button>
      </footer>
    </div>
  );
};

export default UploadPrescriptionPage;
