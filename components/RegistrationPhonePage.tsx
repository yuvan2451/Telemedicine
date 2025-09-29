import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { logo } from '../assets/logo';

interface RegistrationPhonePageProps {
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
  onSendOtp: () => void;
  onGoToLogin: () => void;
}

const RegistrationPhonePage: React.FC<RegistrationPhonePageProps> = ({ phoneNumber, setPhoneNumber, onSendOtp, onGoToLogin }) => {
  const { t } = useLanguage();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 10) {
      setPhoneNumber(value);
    }
  };

  return (
    <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg">
      <img src={logo} alt="Sanjeevani Logo" className="mx-auto h-20" />
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">{t('regPhoneTitle')}</h1>
        <p className="mt-2 text-slate-500">{t('regPhoneSubtitle')}</p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="phone-number" className="sr-only">Phone Number</label>
          <input
            id="phone-number"
            name="phone-number"
            type="tel"
            autoComplete="tel"
            required
            value={phoneNumber}
            onChange={handleInputChange}
            className="w-full px-4 py-3 text-lg text-black text-center bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 placeholder:text-slate-500"
            placeholder={t('phoneNumberPlaceholder')}
          />
        </div>
        
        <button
          onClick={onSendOtp}
          disabled={phoneNumber.length < 10}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {t('sendOtp')}
        </button>
      </div>
      
      <p className="text-center text-sm text-slate-500">
        {t('alreadyUser')}{' '}
        <button onClick={onGoToLogin} className="font-medium text-blue-500 hover:text-blue-600 focus:outline-none">
          {t('loginHere')}
        </button>
      </p>
    </div>
  );
};

export default RegistrationPhonePage;