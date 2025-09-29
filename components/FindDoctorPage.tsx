
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Icon = ({ path, className = 'w-6 h-6', viewBox = '0 0 24 24' }: { path: string, className?: string, viewBox?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox={viewBox} fill="currentColor" className={className}>
    <path d={path} />
  </svg>
);

const specialities = [
  { name: 'generalPhysician', icon: 'M20,6H16L15,3H9L8,6H4C2.9,6 2,6.9 2,8V20C2,21.1 2.9,22 4,22H20C21.1,22 22,21.1 22,20V8C22,6.9 21.1,6 20,6M13,14H11V16H13V18H11V20H9V18H7V16H9V14H7V12H9V10H11V12H13V10H15V12H13V14Z' },
  { name: 'skinHair', icon: 'M12,4A5,5 0 0,1 17,9V10A2,2 0 0,1 15,12H9A2,2 0 0,1 7,10V9A5,5 0 0,1 12,4M12,6A3,3 0 0,0 9,9V10H15V9A3,3 0 0,0 12,6M8,15A3,3 0 0,0 5,18V20H19V18A3,3 0 0,0 16,15H8Z' },
  { name: 'womensHealth', icon: 'M12,4A6,6 0 0,1 18,10C18,12.97 15.84,15.44 13,15.92V18H15V20H13V22H11V20H9V18H11V15.92C8.16,15.44 6,12.97 6,10A6,6 0 0,1 12,4M12,6A4,4 0 0,0 8,10A4,4 0 0,0 12,14A4,4 0 0,0 16,10A4,4 0 0,0 12,6Z' },
  { name: 'dentalCare', icon: 'M8.5,3C9.2,3 9.88,3.28 10.4,3.79L12,2L13.6,3.79C14.12,3.28 14.8,3 15.5,3C17.43,3 19,4.57 19,6.5V12C19,13.11 18.11,14 17,14H7C5.89,14 5,13.11 5,12V6.5C5,4.57 6.57,3 8.5,3M8.5,5C7.67,5 7,5.67 7,6.5V11H17V6.5C17,5.67 16.33,5 15.5,5C14.89,5 14.33,5.39 14,5.94L12,8L10,5.94C9.67,5.39 9.11,5 8.5,5Z' },
  { name: 'childSpecialist', icon: 'M12,2A3,3 0 0,0 9,5A3,3 0 0,0 12,8A3,3 0 0,0 15,5A3,3 0 0,0 12,2M12,10C10.6,10 9.2,10.4 8,11.2V14H6V11.2C4.1,12.5 3,14.6 3,17H5C5,15.2 6.2,13.7 8,13.2V22H10V16H14V22H16V13.2C17.8,13.7 19,15.2 19,17H21C21,14.6 19.9,12.5 18,11.2V14H16V11.2C14.8,10.4 13.4,10 12,10Z' },
  { name: 'earNoseThroat', icon: 'M12,4A4,4 0 0,1 16,8C16,9.95 14.6,11.58 12.75,11.93L12.7,12H11.3L11.25,11.93C9.4,11.58 8,9.95 8,8A4,4 0 0,1 12,4M12,2A6,6 0 0,0 6,8C6,11.31 8.7,14 12,14A6,6 0 0,0 18,8C18,4.69 15.3,2 12,2M12,15C10.33,15 8.82,15.83 8,17.17V17C8,17 9.33,18 12,18C14.67,18 16,17 16,17V17.17C15.18,15.83 13.67,15 12,15Z' },
  { name: 'mentalWellness', icon: 'M12,8.5C12.8,8.5 13.5,9.2 13.5,10C13.5,10.8 12.8,11.5 12,11.5C11.2,11.5 10.5,10.8 10.5,10C10.5,9.2 11.2,8.5 12,8.5M12,2L9.5,3.4L10.2,6.2L7.5,7.2L8,10L5,11L5.6,14L3,15.2V16.5C3,17.9 6.2,19.9 12,21.5C17.8,19.9 21,17.9 21,16.5V15.2L18.4,14L19,11L16,10L16.5,7.2L13.8,6.2L14.5,3.4L12,2Z' },
  { name: 'bonesJoints', icon: 'M12,2A2,2 0 0,1 14,4V13H15A1,1 0 0,1 16,14V21A1,1 0 0,1 15,22H9A1,1 0 0,1 8,21V14A1,1 0 0,1 9,13H10V4A2,2 0 0,1 12,2Z' },
  { name: 'gastroenterologist', icon: 'M12,8C10.9,8 10,8.9 10,10C10,11.1 10.9,12 12,12C13.1,12 14,11.1 14,10C14,8.9 13.1,8 12,8M12,2A7,7 0 0,0 5,9C5,12.42 7.5,15.27 10.5,15.83V22H13.5V15.83C16.5,15.27 19,12.42 19,9A7,7 0 0,0 12,2Z' },
];

const doctorsBySpeciality: { [key: string]: any[] } = {
  generalPhysician: [
    { name: 'Dr. Alok Gupta', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/male/74.jpg', speciality: 'General Physician', experience: 22, stories: 85, recommendation: 98, location: 'Nabha', hospital: 'Nabha General Hospital', fees: 600, assured: true, video: true, available: '10:00 AM, today' },
    { name: 'Dr. Sunita Sharma', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/46.jpg', speciality: 'General Physician', experience: 18, stories: 62, recommendation: 95, location: 'Nabha', hospital: 'City Clinic, Nabha', fees: 500, assured: false, video: true, available: '11:30 AM, today' },
  ],
  dermatologist: [
    { name: 'Dr. Priya Mehta', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/23.jpg', speciality: 'Dermatologist', experience: 15, stories: 120, recommendation: 99, location: 'Nabha', hospital: 'Nabha Skin & Hair Clinic', fees: 900, assured: true, video: true, available: '02:00 PM, today' },
    { name: 'Dr. Rohan Verma', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/male/32.jpg', speciality: 'Dermatologist', experience: 12, stories: 95, recommendation: 96, location: 'Nabha', hospital: 'Nabha Hospital', fees: 850, assured: true, video: false, available: '04:00 PM, tomorrow' },
  ],
  womensHealth: [
    { name: 'Dr. Anjali Singh', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/7.jpg', speciality: 'Gynecologist', experience: 25, stories: 150, recommendation: 98, location: 'Nabha', hospital: 'Nabha Women\'s Care', fees: 1000, assured: true, video: false, available: '11:00 AM, today' },
    { name: 'Dr. Meera Desai', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/11.jpg', speciality: 'Obstetrician', experience: 20, stories: 130, recommendation: 97, location: 'Nabha', hospital: 'Nabha Hospital', fees: 950, assured: true, video: true, available: '03:00 PM, today' },
  ],
  dentist: [
    { name: 'Dr. Vikram Rathore', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/male/18.jpg', speciality: 'Dentist', experience: 18, stories: 210, recommendation: 99, location: 'Nabha', hospital: 'Nabha Dental Clinic', fees: 500, assured: true, video: false, available: '09:00 AM, today' },
    { name: 'Dr. Sneha Patel', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/33.jpg', speciality: 'Dentist', experience: 10, stories: 88, recommendation: 94, location: 'Nabha', hospital: 'Smile Care, Nabha', fees: 450, assured: false, video: false, available: '12:00 PM, today' },
  ],
  childSpecialist: [
    { name: 'Dr. Rajesh Khanna', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/male/56.jpg', speciality: 'Pediatrician', experience: 28, stories: 180, recommendation: 98, location: 'Nabha', hospital: 'Nabha Child Health Center', fees: 700, assured: true, video: true, available: '05:00 PM, today' },
    { name: 'Dr. Fatima Khan', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/55.jpg', speciality: 'Pediatrician', experience: 15, stories: 95, recommendation: 96, location: 'Nabha', hospital: 'Nabha Hospital', fees: 650, assured: true, video: true, available: '06:00 PM, today' },
  ],
  ent: [
    { name: 'Dr. Harish Reddy', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/male/40.jpg', speciality: 'ENT Specialist', experience: 20, stories: 75, recommendation: 95, location: 'Nabha', hospital: 'Nabha ENT Center', fees: 800, assured: true, video: false, available: '10:30 AM, tomorrow' },
    { name: 'Dr. Kavita Joshi', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/40.jpg', speciality: 'ENT Specialist', experience: 16, stories: 60, recommendation: 94, location: 'Nabha', hospital: 'Nabha Hospital', fees: 750, assured: true, video: true, available: '01:00 PM, today' },
  ],
  mentalWellness: [
    { name: 'Dr. Sameer Shah', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/male/22.jpg', speciality: 'Psychiatrist', experience: 19, stories: 45, recommendation: 97, location: 'Nabha', hospital: 'Mind Wellness Clinic, Nabha', fees: 1200, assured: false, video: true, available: '03:30 PM, today' },
    { name: 'Dr. Nandini Rao', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/22.jpg', speciality: 'Psychologist', experience: 14, stories: 55, recommendation: 98, location: 'Nabha', hospital: 'Nabha Hospital', fees: 1100, assured: true, video: true, available: '04:30 PM, today' },
  ],
  bonesJoints: [
    { name: 'Dr. Arjun Bedi', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/male/1.jpg', speciality: 'Orthopedist', experience: 30, stories: 110, recommendation: 96, location: 'Nabha', hospital: 'Nabha Bone & Joint Clinic', fees: 900, assured: true, video: false, available: '09:30 AM, today' },
    { name: 'Dr. Rina Das', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/1.jpg', speciality: 'Orthopedist', experience: 22, stories: 80, recommendation: 95, location: 'Nabha', hospital: 'Nabha Hospital', fees: 850, assured: true, video: true, available: '11:00 AM, today' },
  ],
  gastroenterologist: [
    { name: 'Dr. Vivek Iyer', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/male/2.jpg', speciality: 'Gastroenterologist', experience: 31, stories: 70, recommendation: 97, location: 'Nabha', hospital: 'Nabha Hospital', fees: 800, assured: true, video: true, available: '12:00 PM, today' },
    { name: 'Dr. Aditi Chauhan', imageUrl: 'https://xsgames.co/randomusers/assets/avatars/female/3.jpg', speciality: 'Gastroenterologist', experience: 29, stories: 13, recommendation: 85, location: 'Nabha', hospital: 'Nabha Hospital', fees: 950, assured: true, video: false, available: '01:00 PM, today' },
  ]
};
doctorsBySpeciality.skinHair = doctorsBySpeciality.dermatologist;
doctorsBySpeciality.dentalCare = doctorsBySpeciality.dentist;
doctorsBySpeciality.earNoseThroat = doctorsBySpeciality.ent;


const categories = [
  { name: 'ent', icon: 'M12,4A4,4 0 0,1 16,8C16,9.95 14.6,11.58 12.75,11.93L12.7,12H11.3L11.25,11.93C9.4,11.58 8,9.95 8,8A4,4 0 0,1 12,4M12,2A6,6 0 0,0 6,8C6,11.31 8.7,14 12,14A6,6 0 0,0 18,8C18,4.69 15.3,2 12,2M12,15C10.33,15 8.82,15.83 8,17.17V17C8,17 9.33,18 12,18C14.67,18 16,17 16,17V17.17C15.18,15.83 13.67,15 12,15Z' },
  { name: 'dentist', icon: 'M8.5,3C9.2,3 9.88,3.28 10.4,3.79L12,2L13.6,3.79C14.12,3.28 14.8,3 15.5,3C17.43,3 19,4.57 19,6.5V12C19,13.11 18.11,14 17,14H7C5.89,14 5,13.11 5,12V6.5C5,4.57 6.57,3 8.5,3M8.5,5C7.67,5 7,5.67 7,6.5V11H17V6.5C17,5.67 16.33,5 15.5,5C14.89,5 14.33,5.39 14,5.94L12,8L10,5.94C9.67,5.39 9.11,5 8.5,5Z' },
  { name: 'dermatologist', icon: 'M12,4A5,5 0 0,1 17,9V10A2,2 0 0,1 15,12H9A2,2 0 0,1 7,10V9A5,5 0 0,1 12,4M12,6A3,3 0 0,0 9,9V10H15V9A3,3 0 0,0 12,6M8,15A3,3 0 0,0 5,18V20H19V18A3,3 0 0,0 16,15H8Z' },
  { name: 'gastroenterologist', icon: 'M12,8C10.9,8 10,8.9 10,10C10,11.1 10.9,12 12,12C13.1,12 14,11.1 14,10C14,8.9 13.1,8 12,8M12,2A7,7 0 0,0 5,9C5,12.42 7.5,15.27 10.5,15.83V22H13.5V15.83C16.5,15.27 19,12.42 19,9A7,7 0 0,0 12,2Z' },
];

const FindDoctorPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [selectedSpecialityKey, setSelectedSpecialityKey] = useState('');
  const [consultationType, setConsultationType] = useState('physical');

  const handleSelectSpeciality = (specialityKey: string) => {
    setSelectedSpecialityKey(specialityKey);
    setStep(2);
  };

  const goBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const renderHeader = (title: string) => (
    <header className="p-4 flex items-center sticky top-0 bg-white shadow-sm z-10">
      <button onClick={goBack} className="p-2 rounded-full hover:bg-slate-100" aria-label={t('back')}>
        <Icon path="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" className="w-6 h-6 text-black" />
      </button>
      <h1 className="text-xl font-bold text-slate-800 ml-4">{title}</h1>
      <div className="flex-grow"></div>
      <button className="flex items-center text-slate-700 font-semibold">
        {t('bangalore')}
        <Icon path="M7 10l5 5 5-5z" className="ml-1" />
      </button>
    </header>
  );

  const renderStep1 = () => (
    <>
      {renderHeader(t('findDoctors'))}
      <main className="p-4 space-y-6 bg-slate-50">
        <div className="relative">
          <Icon path="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
          <input type="search" placeholder={t('searchSymptoms')} className="w-full pl-12 pr-4 py-4 text-lg bg-slate-100 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-3">{t('mostSearched')}</h2>
          <div className="grid grid-cols-4 gap-4">
            {specialities.map(({ name, icon }) => (
              <button key={name} onClick={() => handleSelectSpeciality(name)} className="flex flex-col items-center space-y-2 text-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center">
                    <Icon path={icon} className="w-10 h-10 text-blue-500" />
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-700">{t(name as any)}</span>
              </button>
            ))}
          </div>
          <button className="w-full mt-6 py-3 border border-slate-300 rounded-lg text-slate-700 font-semibold hover:bg-slate-100">{t('viewAllSpecialities')}</button>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-bold text-slate-800 mb-3">{t('categories')}</h2>
          <div className="grid grid-cols-3 gap-x-4 gap-y-6">
            {categories.map(({ name, icon }) => (
              <button key={name} onClick={() => handleSelectSpeciality(name)} className="flex flex-col items-center space-y-2 text-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center">
                    <Icon path={icon} className="w-10 h-10 text-blue-500" />
                  </div>
                </div>
                <span className="text-sm font-medium text-slate-700">{t(name as any)}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </>
  );

  const renderStep2 = () => (
    <>
      {renderHeader(`${t('chooseConsultation')} for ${t(selectedSpecialityKey as any)}`)}
      <main className="p-4 space-y-6">
        <div className="flex rounded-lg shadow-md border border-slate-200">
          <button onClick={() => { setConsultationType('physical'); setStep(3); }} className="w-1/2 py-3 text-center font-semibold rounded-l-lg transition-colors flex flex-col items-center justify-center space-y-1 bg-white text-gray-500 hover:bg-blue-600 hover:text-white">
            <Icon path="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" className="h-8 w-8" />
            <span>{t('physicalAppointment')}</span>
          </button>
          <button onClick={() => { setConsultationType('video'); setStep(3); }} className="w-1/2 py-3 text-center font-semibold rounded-r-lg transition-colors flex flex-col items-center justify-center space-y-1 bg-white text-gray-500 hover:bg-blue-600 hover:text-white">
             <Icon path="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" className="h-8 w-8" />
            <span>{t('videoConsult')}</span>
          </button>
        </div>
      </main>
    </>
  );

  const renderStep3 = () => (
    <>
      {renderHeader(t('doctorsFor', { speciality: t(selectedSpecialityKey as any) }))}
      <main className="p-4 space-y-4 bg-slate-50">
        {(doctorsBySpeciality[selectedSpecialityKey] || []).map((doc, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4 space-y-3">
            <div className="flex space-x-4">
              <div className="relative">
                <img src={doc.imageUrl} alt={doc.name} className="w-20 h-20 rounded-full object-cover" />
                {doc.video && <div className="absolute bottom-0 right-0 bg-white p-1 rounded-full shadow"><Icon path="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" className="w-5 h-5 text-blue-600" /></div>}
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-700">{doc.name}</h3>
                <p className="text-slate-600">{doc.speciality}</p>
                <p className="text-sm text-slate-500">{doc.experience} years experience overall</p>
                <p className="text-sm text-green-700 font-semibold">{doc.stories} {t('patientStories')}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 bg-green-100 text-green-800 font-bold rounded text-sm">{doc.recommendation}%</span>
              <span className="text-slate-600 text-sm">{t('patientRecommendation')}</span>
            </div>
            
            {doc.assured && <div className="text-blue-600 font-bold text-sm border-t border-b py-2 my-2 border-dashed">{t('practoAssured')}</div>}

            <div>
              <p className="text-slate-600 font-semibold">{doc.location} <span className="text-slate-400">•</span> {doc.hospital}</p>
              <p className="text-slate-500">~ ₹{doc.fees} {t('consultationFees')}</p>
            </div>

            <div className="p-2 bg-green-50 text-green-700 rounded-md text-sm flex items-center">
              <Icon path="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" className="w-5 h-5 mr-2" />
              {t('performsSurgery', { speciality: doc.speciality })}
            </div>
            
            <div className="border-t pt-3 mt-3">
                <p className="text-sm font-bold text-green-600">{t('nextAvailable')}</p>
                <p className="font-semibold text-slate-800">{doc.available}</p>
            </div>

            <div className="flex space-x-2 pt-2">
              <button className="w-1/2 py-3 border border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50">{t('contactHospital')}</button>
              <button className="w-1/2 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700">{t('bookClinicVisit')}</button>
            </div>
          </div>
        ))}
      </main>
    </>
  );

  return (
    <div className="w-full max-w-md mx-auto bg-white min-h-screen">
      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
    </div>
  );
};

export default FindDoctorPage;
