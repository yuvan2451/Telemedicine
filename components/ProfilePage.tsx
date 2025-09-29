

import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import BottomNavBar from './BottomNavBar';
import { Page, LoggedInUser } from '../types';

const Icon = ({ path, className = 'w-6 h-6' }: { path: string, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

interface ProfilePageProps {
  user: LoggedInUser;
  onLogout: () => void;
  onEditProfile: () => void;
  // Nav bar props
  onHome: () => void;
  onRecords: () => void;
  onConsults: () => void;
  onAlerts: () => void;
  onProfile: () => void;
}

const ProfileSettingItem = ({ iconPath, label, onClick, isDestructive = false }: { iconPath: string, label: string, onClick?: () => void, isDestructive?: boolean }) => (
    <button onClick={onClick} className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-50 transition-colors">
      <div className="flex items-center space-x-4">
        <Icon path={iconPath} className={`w-6 h-6 ${isDestructive ? 'text-red-500' : 'text-slate-500'}`}/>
        <span className={`font-medium ${isDestructive ? 'text-red-600' : 'text-slate-700'}`}>{label}</span>
      </div>
      {!isDestructive && <Icon path="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" className="text-slate-400 w-5 h-5" />}
    </button>
);


const ProfilePage: React.FC<ProfilePageProps> = ({ user, onLogout, onHome, onRecords, onConsults, onAlerts, onProfile, onEditProfile }) => {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-md mx-auto bg-blue-50 min-h-screen pb-24">
      {/* Profile Header */}
      <div className="flex flex-col items-center pt-12 pb-8">
        <div className="relative mb-4">
          <img src="https://xsgames.co/randomusers/assets/avatars/female/68.jpg" alt="Profile" className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg" />
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white border-2 border-white hover:bg-blue-600 transition-colors" aria-label="Edit profile picture">
            <Icon path="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" className="w-4 h-4" />
          </button>
        </div>
        <h1 className="text-2xl font-bold text-slate-800">{user.name}</h1>
        <p className="mt-2 text-sm text-blue-800 bg-blue-100 px-4 py-1 rounded-full">{user.phone}</p>
      </div>

      {/* Settings List */}
      <main className="px-4">
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden divide-y divide-slate-100">
            <ProfileSettingItem 
                iconPath="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
                label={t('editProfile')}
                onClick={onEditProfile}
            />
             <ProfileSettingItem 
                iconPath="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69-.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49.42l.38-2.65c.61-.25 1.17-.59-1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"
                label={t('settings')}
            />
             <ProfileSettingItem 
                iconPath="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"
                label={t('addFamilyMember')}
            />
            <ProfileSettingItem 
                iconPath="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"
                label={t('logout')}
                onClick={onLogout}
                isDestructive
            />
        </section>
      </main>

      <BottomNavBar 
        activePage={Page.Profile}
        onHome={onHome}
        onRecords={onRecords}
        onConsults={onConsults}
        onAlerts={onAlerts}
        onProfile={onProfile}
      />
    </div>
  );
};

export default ProfilePage;
