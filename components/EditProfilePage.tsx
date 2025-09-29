import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Gender, LoggedInUser } from '../types';

interface EditProfilePageProps {
  user: LoggedInUser;
  onBack: () => void;
  onSaveChanges: (updatedUser: { name: string; dateOfBirth: string; gender: Gender }) => void;
}

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const EditProfilePage: React.FC<EditProfilePageProps> = ({ user, onBack, onSaveChanges }) => {
  const { t } = useLanguage();
  
  const [fullName, setFullName] = useState(user.name);
  const [dateOfBirth, setDateOfBirth] = useState(user.dateOfBirth);
  const [gender, setGender] = useState<Gender>(user.gender);
  
  const [isChanged, setIsChanged] = useState(false);

  useEffect(() => {
    const hasChanged = fullName !== user.name || dateOfBirth !== user.dateOfBirth || gender !== user.gender;
    setIsChanged(hasChanged);
  }, [fullName, dateOfBirth, gender, user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isChanged) {
      onSaveChanges({ name: fullName, dateOfBirth, gender });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-slate-50 min-h-screen">
       <header className="p-4 flex items-center sticky top-0 bg-white/80 backdrop-blur-sm shadow-sm z-10 border-b border-slate-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
          <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-slate-700" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 ml-4">{t('editProfileTitle')}</h1>
      </header>
      
      <main className="p-4">
        <form className="p-6 space-y-6 bg-white rounded-2xl shadow-sm" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="full-name" className="text-slate-500 text-sm">{t('fullNamePlaceholder')}</label>
            <input
              id="full-name"
              name="full-name"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full mt-1 px-4 py-3 text-lg text-black bg-slate-100 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 placeholder:text-slate-500"
            />
          </div>

          <div>
            <label htmlFor="phone-number" className="text-slate-500 text-sm">{t('phoneNumber')}</label>
            <input
              id="phone-number"
              name="phone-number"
              type="tel"
              value={user.phone}
              disabled
              className="w-full mt-1 px-4 py-3 text-lg text-slate-500 bg-slate-200 border border-slate-300 rounded-lg cursor-not-allowed"
            />
            <p className="mt-2 text-xs text-slate-400">{t('phoneNumberReadOnlyHelp')}</p>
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
            disabled={!isChanged}
            className="w-full py-4 text-lg font-semibold text-white bg-blue-500 rounded-full hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            {t('saveChanges')}
          </button>
        </form>
      </main>
    </div>
  );
};

export default EditProfilePage;
