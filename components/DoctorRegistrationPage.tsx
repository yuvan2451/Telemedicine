import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { logo } from '../assets/logo';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

interface DoctorRegistrationPageProps {
  fullName: string; setFullName: (v: string) => void;
  email: string; setEmail: (v: string) => void;
  phone: string; setPhone: (v: string) => void;
  regNumber: string; setRegNumber: (v: string) => void;
  specialization: string; setSpecialization: (v: string) => void;
  experience: string; setExperience: (v: string) => void;
  password: string; setPassword: (v: string) => void;
  confirmPassword: string; setConfirmPassword: (v: string) => void;
  onRegister: () => void;
  onGoToLogin: () => void;
  onBack: () => void;
}

const DoctorRegistrationPage: React.FC<DoctorRegistrationPageProps> = ({
  fullName, setFullName, email, setEmail, phone, setPhone, regNumber, setRegNumber,
  specialization, setSpecialization, experience, setExperience, password, setPassword,
  confirmPassword, setConfirmPassword, onRegister, onGoToLogin, onBack
}) => {
  const { t } = useLanguage();

  const isFormValid = fullName.trim() && email.trim() && phone.length === 10 && regNumber.trim() && specialization && experience && password && password === confirmPassword;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 10) {
      setPhone(value);
    }
  };

  return (
    <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg relative animate-fade-in">
       <button onClick={onBack} className="absolute top-4 left-4 p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors" aria-label={t('back')}>
        <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6" />
      </button>

      <div className="text-center">
        <img src={logo} alt="Sanjeevani Logo" className="mx-auto h-20 mb-4" />
        <h1 className="text-3xl font-bold text-slate-800">{t('registerAsDoctorTitle')}</h1>
      </div>
      
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onRegister(); }}>
        <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required placeholder={t('fullNamePlaceholder')} className="w-full px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" />
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder={t('hospitalEmailPlaceholder')} className="w-full px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" />
        <input type="tel" value={phone} onChange={handlePhoneChange} required placeholder={t('phoneNumberPlaceholder')} className="w-full px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" />
        
        <div>
          <div className="flex items-center space-x-2">
            <label htmlFor="reg-number" className="text-sm text-slate-600">{t('medicalRegNumberLabel')}</label>
            <div className="group relative">
              <Icon path="M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" className="w-4 h-4 text-slate-400 cursor-help" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {t('medicalRegNumberTooltip')}
              </div>
            </div>
          </div>
          <input id="reg-number" type="text" value={regNumber} onChange={e => setRegNumber(e.target.value)} required className="w-full mt-1 px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" />
        </div>

        <div>
            <label htmlFor="specialization" className="text-sm text-slate-600">{t('specializationLabel')}</label>
            <select id="specialization" value={specialization} onChange={e => setSpecialization(e.target.value)} required className="w-full mt-1 px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition">
                <option value="" disabled>{t('selectSpecialization')}</option>
                <option value="generalPhysician">{t('generalPhysician')}</option>
                <option value="pediatrician">{t('pediatrician')}</option>
                <option value="gynecologist">{t('gynecologist')}</option>
                <option value="dermatologist">{t('dermatologist')}</option>
                <option value="ent">{t('ent')}</option>
            </select>
        </div>

        <div>
            <label htmlFor="experience" className="text-sm text-slate-600">{t('yearsOfExperienceLabel')}</label>
            <input id="experience" type="number" min="0" value={experience} onChange={e => setExperience(e.target.value)} required className="w-full mt-1 px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" />
        </div>

        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder={t('passwordPlaceholder')} className="w-full px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition" />
        <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required placeholder={t('confirmPasswordPlaceholder')} className={`w-full px-4 py-3 text-lg text-black bg-slate-100 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition ${password && confirmPassword && password !== confirmPassword ? 'border-red-500' : 'border-slate-200'}`} />
        
        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {t('registerButton')}
        </button>
      </form>
      
      <p className="text-center text-sm text-slate-500">
        {t('alreadyRegistered')}{' '}
        <button onClick={onGoToLogin} className="font-medium text-blue-500 hover:text-blue-600 focus:outline-none">
          {t('loginHere')}
        </button>
      </p>
    </div>
  );
};

export default DoctorRegistrationPage;