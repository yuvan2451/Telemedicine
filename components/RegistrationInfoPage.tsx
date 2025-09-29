

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Gender } from '../types';
import { logo } from '../assets/logo';

interface RegistrationInfoPageProps {
  fullName: string;
  setFullName: (value: string) => void;
  dateOfBirth: string;
  setDateOfBirth: (value: string) => void;
  gender: Gender;
  setGender: (value: Gender) => void;
  onNext: () => void;
  onGoToLogin: () => void;
}

const RegistrationInfoPage: React.FC<RegistrationInfoPageProps> = ({
  fullName, setFullName, dateOfBirth, setDateOfBirth, gender, setGender, onNext, onGoToLogin
}) => {
  const { t } = useLanguage();
  const isFormValid = fullName.trim() !== '' && dateOfBirth.trim() !== '' && gender !== '';

  return (
    <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg">
      <img src={logo} alt="Sanjeevani Logo" className="mx-auto h-20" />
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">{t('registerTitle')}</h1>
        <p className="mt-2 text-slate-500">{t('registerSubtitle')}</p>
      </div>
      
      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onNext(); }}>
        <div>
          <label htmlFor="full-name" className="sr-only">Full Name</label>
          <input
            id="full-name"
            name="full-name"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 placeholder:text-slate-500"
            placeholder={t('fullNamePlaceholder')}
          />
        </div>

        <div>
          <label htmlFor="dob" className="text-slate-500 text-sm">{t('dateOfBirth')}</label>
          <input
            id="dob"
            name="dob"
            type="date"
            required
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full px-4 py-3 mt-1 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 placeholder:text-slate-500"
            max={new Date().toISOString().split("T")[0]}
          />
        </div>

        <div>
          <span id="gender-label" className="text-slate-500 text-sm">{t('gender')}</span>
          <div role="radiogroup" aria-labelledby="gender-label" className="grid grid-cols-3 gap-2 mt-2">
            {(['Male', 'Female', 'Other'] as const).map((g) => (
              <button
                key={g}
                type="button"
                role="radio"
                aria-checked={gender === g}
                onClick={() => setGender(g)}
                className={`px-4 py-3 text-sm font-semibold rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                  gender === g
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t(g.toLowerCase() as 'male' | 'female' | 'other')}
              </button>
            ))}
          </div>
        </div>
        
        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full py-4 text-lg font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
        >
          {t('next')}
        </button>
      </form>
      
      <p className="text-center text-sm text-slate-500">
        {t('alreadyUser')}{' '}
        <button onClick={onGoToLogin} className="font-medium text-blue-500 hover:text-blue-600 focus:outline-none">
          {t('loginHere')}
        </button>
      </p>
    </div>
  );
};

export default RegistrationInfoPage;