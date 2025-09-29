import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { logo } from '../assets/logo';

interface PatientLoginPageProps {
  onLoginSuccess: (phoneNumber: string) => void;
  onGoToRegister: (phoneNumber: string) => void;
}

const PatientLoginPage: React.FC<PatientLoginPageProps> = ({ onLoginSuccess, onGoToRegister }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');

  const handlePhoneInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 10) {
      setPhoneNumber(value);
    }
  };

  const handleOtpInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 6) {
      setOtp(value);
    }
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length === 10) {
      console.log(`Requesting OTP for ${phoneNumber}`);
      // In a real app, you would make an API call here to send the OTP.
      setStep('otp');
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 6) {
      // In a real app, you would verify the OTP via an API call.
      onLoginSuccess(phoneNumber);
    }
  };
  
  const handleResend = () => {
    alert(`Resending OTP to ${phoneNumber}`);
    setOtp('');
  };

  const handleEditNumber = () => {
    setStep('phone');
    setOtp('');
  };

  const renderPhoneStep = () => (
    <>
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">{t('loginTitle')}</h1>
        <p className="mt-2 text-slate-500">{t('loginSubtitle')}</p>
      </div>
      
      <form className="space-y-6" onSubmit={handleContinue}>
        <div>
          <label htmlFor="phone-number" className="sr-only">Phone Number</label>
          <input
            id="phone-number"
            name="phone-number"
            type="tel"
            autoComplete="tel"
            required
            value={phoneNumber}
            onChange={handlePhoneInputChange}
            className="w-full px-4 py-3 text-lg text-black text-center bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 placeholder:text-slate-500"
            placeholder={t('phoneNumberPlaceholder')}
          />
        </div>
        
        <button
          type="submit"
          disabled={phoneNumber.length < 10}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {t('continue')}
        </button>
      </form>
    </>
  );

  const renderOtpStep = () => (
    <>
       <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">{t('verifyOtpTitle')}</h1>
        <p className="mt-2 text-slate-500">
          {t('otpSentMessage')} <br />
          <span className="font-semibold text-slate-700">{phoneNumber}</span>
           <button onClick={handleEditNumber} className="ml-2 text-sm font-medium text-blue-500 hover:text-blue-600 focus:outline-none">({t('editPhoneNumber')})</button>
        </p>
      </div>
      
      <form className="space-y-6" onSubmit={handleVerify}>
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
            onChange={handleOtpInputChange}
            className="w-full px-4 py-3 text-3xl text-black text-center tracking-[0.75em] bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
            maxLength={6}
          />
        </div>
        
        <p className="text-center">
            <button
            type="button"
            onClick={handleResend}
            className="font-medium text-sm text-blue-500 hover:text-blue-600 focus:outline-none"
            >
            {t('resendOtp')}
            </button>
        </p>

        <button
          type="submit"
          disabled={otp.length < 6}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {t('verify')}
        </button>
      </form>
    </>
  );

  return (
     <div className="w-full max-w-sm p-8 space-y-8 bg-white rounded-2xl shadow-lg animate-fade-in">
      <img src={logo} alt="Sanjeevani Logo" className="mx-auto h-20" />
      {step === 'phone' ? renderPhoneStep() : renderOtpStep()}
      <p className="text-center text-sm text-slate-500">
        {t('newUser')}{' '}
        <button onClick={() => onGoToRegister(phoneNumber)} className="font-medium text-blue-500 hover:text-blue-600 focus:outline-none">
          {t('registerHere')}
        </button>
      </p>
    </div>
  )
};

export default PatientLoginPage;