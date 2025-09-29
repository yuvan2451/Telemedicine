import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { logo } from '../assets/logo';

interface RegistrationOtpPageProps {
  phoneNumber: string;
  otp: string;
  setOtp: (value: string) => void;
  onVerify: () => void;
  onResend: () => void;
  onGoToLogin: () => void;
}

const RegistrationOtpPage: React.FC<RegistrationOtpPageProps> = ({ phoneNumber, otp, setOtp, onVerify, onResend, onGoToLogin }) => {
  const { t } = useLanguage();
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 6) {
      setOtp(value);
    }
  };

  return (
    <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg">
      <img src={logo} alt="Sanjeevani Logo" className="mx-auto h-20" />
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">{t('verifyOtpTitle')}</h1>
        <p className="mt-2 text-slate-500">
          {t('regOtpSubtitle')} <br />
          <span className="font-semibold text-slate-700">{phoneNumber}</span>
        </p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label htmlFor="otp" className="sr-only">OTP</label>
          <input
            id="otp"
            name="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            value={otp}
            onChange={handleInputChange}
            className="w-full px-4 py-3 text-3xl text-black text-center tracking-[0.75em] bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
            maxLength={6}
          />
        </div>
        
        <p className="text-center">
            <button
            onClick={onResend}
            className="font-medium text-sm text-blue-500 hover:text-blue-600 focus:outline-none"
            >
            {t('resendOtp')}
            </button>
        </p>

        <button
          onClick={onVerify}
          disabled={otp.length < 6}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {t('verify')}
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

export default RegistrationOtpPage;