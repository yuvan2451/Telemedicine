import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface PhoneInputPageProps {
  phoneNumber: string;
  setPhoneNumber: (value: string) => void;
  onContinue: () => void;
  onGoToRegister: () => void;
}

const PhoneInputPage: React.FC<PhoneInputPageProps> = ({ phoneNumber, setPhoneNumber, onContinue, onGoToRegister }) => {
  const { t } = useLanguage();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers and limit length
    if (/^\d*$/.test(value) && value.length <= 10) {
      setPhoneNumber(value);
    }
  };

  return (
    <div className="w-full max-w-sm p-8 space-y-8 bg-white rounded-2xl shadow-lg">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">{t('loginTitle')}</h1>
        <p className="mt-2 text-slate-500">{t('loginSubtitle')}</p>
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
          onClick={onContinue}
          disabled={phoneNumber.length < 10}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {t('continue')}
        </button>
      </div>
      
      <p className="text-center text-sm text-slate-500">
        {t('newUser')}{' '}
        <button onClick={onGoToRegister} className="font-medium text-blue-500 hover:text-blue-600 focus:outline-none">
          {t('registerHere')}
        </button>
      </p>
    </div>
  );
};

export default PhoneInputPage;