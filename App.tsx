



import React, { useState } from 'react';
import { Page, Gender, LoggedInUser, AppointmentRequest, Patient } from './types';
import PatientLoginPage from './components/PatientLoginPage';
import RegistrationInfoPage from './components/RegistrationInfoPage';
import RegistrationPhonePage from './components/RegistrationPhonePage';
import RegistrationOtpPage from './components/RegistrationOtpPage';
import DashboardPage from './components/DashboardPage';
import LanguageSelectionPage from './components/LanguageSelectionPage';
import RoleSelectionPage from './components/RoleSelectionPage';
import DoctorLoginPage from './components/DoctorLoginPage';
import DoctorRegistrationPage from './components/DoctorRegistrationPage';
import DoctorDashboardPage from './components/DoctorDashboardPage';
import FindDoctorPage from './components/FindDoctorPage';
import SymptomCheckerPage from './components/SymptomCheckerPage';
import SplashScreen from './components/SplashScreen';
import HealthRecordsPage from './components/HealthRecordsPage';
import AlertsPage from './components/AlertsPage';
import ProfilePage from './components/ProfilePage';
import MedicinesAvailablePage from './components/MedicinesAvailablePage';
import EditProfilePage from './components/EditProfilePage';
import ManageAppointmentsPage from './components/ManageAppointmentsPage';
import UploadPrescriptionPage from './components/UploadPrescriptionPage';
import PatientDetailsPage from './components/PatientDetailsPage';
import ViewPatientsPage from './components/ViewPatientsPage';
import VideoCallPage from './components/VideoCallPage';
import { LanguageProvider, useLanguage, Language } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  const { t, setLanguage } = useLanguage();
  const [showSplash, setShowSplash] = useState(true);
  const [languageSelected, setLanguageSelected] = useState(false);
  const [roleSelected, setRoleSelected] = useState(false);
  
  const [currentPage, setCurrentPage] = useState<Page>(Page.LanguageSelection);
  
  // User states
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null);
  const [loggedInDoctor, setLoggedInDoctor] = useState<{ name: string } | null>(null);
  const [viewingPatient, setViewingPatient] = useState<AppointmentRequest | null>(null);
  const [callingPatient, setCallingPatient] = useState<AppointmentRequest | null>(null);
  const [patientDetailsOrigin, setPatientDetailsOrigin] = useState<Page | null>(null);

  // Registration state
  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<Gender>('');
  const [regPhoneNumber, setRegPhoneNumber] = useState('');
  const [regOtp, setRegOtp] = useState('');

  // Doctor Login state
  const [doctorEmail, setDoctorEmail] = useState('');
  const [doctorPassword, setDoctorPassword] = useState('');

  // Doctor Registration state
  const [doctorRegName, setDoctorRegName] = useState('');
  const [doctorRegEmail, setDoctorRegEmail] = useState('');
  const [doctorRegPhone, setDoctorRegPhone] = useState('');
  const [doctorRegNumber, setDoctorRegNumber] = useState('');
  const [doctorRegSpecialization, setDoctorRegSpecialization] = useState('');
  const [doctorRegExperience, setDoctorRegExperience] = useState('');
  const [doctorRegPassword, setDoctorRegPassword] = useState('');
  const [doctorRegConfirmPassword, setDoctorRegConfirmPassword] = useState('');


  const handleSplashFinished = () => {
    setShowSplash(false);
  };

  const clearLoginState = () => {
    // State is now managed inside PatientLoginPage
  };
  
  const clearRegistrationState = () => {
    setFullName('');
    setDateOfBirth('');
    setGender('');
    setRegPhoneNumber('');
    setRegOtp('');
  };

  const clearDoctorRegistrationState = () => {
    setDoctorRegName('');
    setDoctorRegEmail('');
    setDoctorRegPhone('');
    setDoctorRegNumber('');
    setDoctorRegSpecialization('');
    setDoctorRegExperience('');
    setDoctorRegPassword('');
    setDoctorRegConfirmPassword('');
  };

  // --- Login Handlers ---
  const handleLoginSuccess = (phone: string) => {
    alert(`Verifying OTP for number ${phone}. Login successful!`);
    // In a real app, you would fetch the user's full profile here
    setLoggedInUser({ name: 'User', phone: phone, dateOfBirth: '1990-01-01', gender: 'Other' });
    setCurrentPage(Page.Dashboard);
  };

  // --- Registration Handlers ---
  const handleRegistrationInfoNext = () => {
    if (fullName.trim() && dateOfBirth && gender) {
      setCurrentPage(Page.RegistrationPhone);
    }
  };

  const handleRegistrationSendOtp = () => {
    console.log(`Sending OTP to ${regPhoneNumber} for registration.`);
    setCurrentPage(Page.RegistrationOtp);
  };

  const handleRegistrationVerify = () => {
    alert(`Registration successful for ${fullName}! Welcome.`);
    setLoggedInUser({ name: fullName, phone: regPhoneNumber, dateOfBirth, gender });
    setCurrentPage(Page.Dashboard);
    clearRegistrationState();
  };

  const handleRegistrationResend = () => {
    alert(`Resending OTP to ${regPhoneNumber}`);
    setRegOtp('');
  };
  
  // --- Auth/Navigation ---
  const handleLogout = () => {
    setLoggedInUser(null);
    setLoggedInDoctor(null);
    setLanguageSelected(false);
    setRoleSelected(false);
    setShowSplash(true); // show splash on logout
    setCurrentPage(Page.PatientLogin);
  };

  const handleLanguageSelect = (lang: string) => {
    console.log(`Language selected: ${lang}`);
    let langCode: Language = 'en';
    if (lang === 'Hindi') langCode = 'hi';
    if (lang === 'Punjabi') langCode = 'pu';
    setLanguage(langCode);
    setLanguageSelected(true);
    setCurrentPage(Page.RoleSelection);
  };
  
  const handleRoleSelect = (role: 'patient' | 'doctor') => {
    console.log(`Role selected: ${role}`);
    setRoleSelected(true);
    if (role === 'doctor') {
      setCurrentPage(Page.DoctorLogin);
    } else { // Patient flow
      setCurrentPage(Page.PatientLogin);
    }
  };

  const handleBackToRoleSelection = () => {
    setRoleSelected(false);
    setDoctorEmail('');
    setDoctorPassword('');
    setCurrentPage(Page.RoleSelection);
  };

  const handleDoctorLogin = () => {
    if (!doctorEmail.trim() || !doctorPassword.trim()) {
      alert("Please enter email and password.");
      return;
    }
    alert(`Doctor login successful for ${doctorEmail}. This is a demo.`);
    const doctorName = doctorEmail.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());
    setLoggedInDoctor({ name: doctorName });
    setCurrentPage(Page.DoctorDashboard);
  };

  const handleGoToDoctorRegister = () => {
    clearDoctorRegistrationState();
    setCurrentPage(Page.DoctorRegistration);
  };

  const handleGoToDoctorLogin = () => {
    clearDoctorRegistrationState();
    setCurrentPage(Page.DoctorLogin);
  };

  const handleDoctorRegister = () => {
    if (doctorRegPassword !== doctorRegConfirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    alert(`Doctor registration successful for ${doctorRegName}. This is a demo. Please login.`);
    handleGoToDoctorLogin();
  };

  const handleChangeLanguage = () => {
    setRoleSelected(false);
    setCurrentPage(Page.LanguageSelection);
  };
  
  const handleProfile = () => {
    setCurrentPage(Page.Profile);
  };

  const handleGoToEditProfile = () => {
    setCurrentPage(Page.EditProfile);
  };

  const handleSaveChanges = (updatedUser: Omit<LoggedInUser, 'phone'>) => {
    if (loggedInUser) {
      setLoggedInUser({
        ...loggedInUser,
        ...updatedUser,
      });
      alert(t('profileUpdated'));
      setCurrentPage(Page.Profile);
    }
  };

  const goToRegistration = (phone: string) => {
    clearRegistrationState();
    setRegPhoneNumber(phone);
    setCurrentPage(Page.RegistrationInfo);
  };
  
  const goToLogin = () => {
    clearLoginState();
    clearRegistrationState();
    setCurrentPage(Page.PatientLogin);
  };
  
  const handleConsultDoctor = () => {
    setCurrentPage(Page.FindDoctor);
  };

  const handleSymptomChecker = () => {
    setCurrentPage(Page.SymptomChecker);
  };
  
  const handleMyHealthRecords = () => {
    setCurrentPage(Page.HealthRecords);
  };
  
  const handleAlerts = () => {
    setCurrentPage(Page.Alerts);
  };

  const handleMedicinesAvailable = () => {
    setCurrentPage(Page.MedicinesAvailable);
  };
  
  const goToDashboard = () => {
    setCurrentPage(Page.Dashboard);
  };

  const goToDoctorDashboard = () => {
    setViewingPatient(null);
    setCurrentPage(Page.DoctorDashboard);
  };

  const handleManageAppointments = () => {
    setCurrentPage(Page.ManageAppointments);
  };

  const handleViewPatients = () => {
    setCurrentPage(Page.ViewPatients);
  };

  const handleUploadPrescription = () => {
    setCurrentPage(Page.UploadPrescription);
  };

  const handleViewPatientDetailsFromAppointment = (patient: AppointmentRequest) => {
    setViewingPatient(patient);
    setPatientDetailsOrigin(Page.ManageAppointments);
    setCurrentPage(Page.PatientDetails);
  };
  
  const handleViewPatientDetailsFromList = (patient: Patient) => {
    const dummyRequest: AppointmentRequest = {
        id: parseInt(patient.id, 10) || Date.now(),
        patientName: patient.name,
        patientAvatar: patient.avatar,
        age: patient.age,
        gender: patient.gender,
        reason: 'Viewing patient record',
        timeSlot: patient.lastVisit,
        type: 'In-person',
        status: 'confirmed',
    };
    setViewingPatient(dummyRequest);
    setPatientDetailsOrigin(Page.ViewPatients);
    setCurrentPage(Page.PatientDetails);
  };
  
  const handleStartVideoCall = (patient: AppointmentRequest) => {
    setCallingPatient(patient);
    setCurrentPage(Page.VideoCall);
  };
  
  const handleEndVideoCall = () => {
    setCallingPatient(null);
    setCurrentPage(Page.DoctorDashboard);
  };

  const renderPage = () => {
    if (showSplash) {
      return <SplashScreen onFinished={handleSplashFinished} />;
    }

    if (!languageSelected) {
      return <LanguageSelectionPage onSelectLanguage={handleLanguageSelect} />;
    }
    
    if (!roleSelected) {
      return <RoleSelectionPage onSelectRole={handleRoleSelect} />;
    }
    
    // Authenticated Doctor View
    if (loggedInDoctor) {
      switch (currentPage) {
        case Page.DoctorDashboard:
          return <DoctorDashboardPage doctor={loggedInDoctor} onLogout={handleLogout} onViewPatients={handleViewPatients} onManageAppointments={handleManageAppointments} onUploadPrescription={handleUploadPrescription} onStartVideoCall={handleStartVideoCall} />;
        case Page.ManageAppointments:
          return <ManageAppointmentsPage onBack={goToDoctorDashboard} onViewDetails={handleViewPatientDetailsFromAppointment} />;
        case Page.ViewPatients:
          return <ViewPatientsPage onBack={goToDoctorDashboard} onViewDetails={handleViewPatientDetailsFromList} />;
        case Page.UploadPrescription:
          return <UploadPrescriptionPage onBack={goToDoctorDashboard} />;
        case Page.PatientDetails:
          if (viewingPatient) {
            const backTarget = patientDetailsOrigin === Page.ManageAppointments ? Page.ManageAppointments : Page.ViewPatients;
            return <PatientDetailsPage patient={viewingPatient} onBack={() => setCurrentPage(backTarget)} onStartVideoCall={handleStartVideoCall} />;
          }
          // Fallback if no patient is selected
          return <ManageAppointmentsPage onBack={goToDoctorDashboard} onViewDetails={handleViewPatientDetailsFromAppointment} />;
        case Page.VideoCall:
          if (callingPatient) {
            return <VideoCallPage patientName={callingPatient.patientName} onEndCall={handleEndVideoCall} />;
          }
          return <DoctorDashboardPage doctor={loggedInDoctor} onLogout={handleLogout} onViewPatients={handleViewPatients} onManageAppointments={handleManageAppointments} onUploadPrescription={handleUploadPrescription} onStartVideoCall={handleStartVideoCall} />;
        default:
          return <DoctorDashboardPage doctor={loggedInDoctor} onLogout={handleLogout} onViewPatients={handleViewPatients} onManageAppointments={handleManageAppointments} onUploadPrescription={handleUploadPrescription} onStartVideoCall={handleStartVideoCall} />;
      }
    }
    
    // Authenticated Patient View
    if (loggedInUser) {
      switch (currentPage) {
        case Page.Dashboard:
          return <DashboardPage name={loggedInUser.name} onConsultDoctor={handleConsultDoctor} onSymptomChecker={handleSymptomChecker} onMyHealthRecords={handleMyHealthRecords} onAlerts={handleAlerts} onChangeLanguage={handleChangeLanguage} onProfile={handleProfile} onMedicinesAvailable={handleMedicinesAvailable} onHome={goToDashboard} />;
        case Page.FindDoctor:
          return <FindDoctorPage onBack={goToDashboard} />;
        case Page.SymptomChecker:
          return <SymptomCheckerPage onBack={goToDashboard} />;
        case Page.HealthRecords:
          return <HealthRecordsPage onBack={goToDashboard} />;
        case Page.Alerts:
          return <AlertsPage onBack={goToDashboard} />;
        case Page.Profile:
          return <ProfilePage user={loggedInUser} onLogout={handleLogout} onHome={goToDashboard} onRecords={handleMyHealthRecords} onConsults={handleConsultDoctor} onAlerts={handleAlerts} onProfile={handleProfile} onEditProfile={handleGoToEditProfile} />;
        case Page.MedicinesAvailable:
          return <MedicinesAvailablePage onBack={goToDashboard} />;
        case Page.EditProfile:
          return <EditProfilePage user={loggedInUser} onBack={() => setCurrentPage(Page.Profile)} onSaveChanges={handleSaveChanges} />;
        default:
          return <DashboardPage name={loggedInUser.name} onConsultDoctor={handleConsultDoctor} onSymptomChecker={handleSymptomChecker} onMyHealthRecords={handleMyHealthRecords} onAlerts={handleAlerts} onChangeLanguage={handleChangeLanguage} onProfile={handleProfile} onMedicinesAvailable={handleMedicinesAvailable} onHome={goToDashboard} />;
      }
    }

    // Unauthenticated Views
    switch (currentPage) {
      case Page.PatientLogin:
        return <PatientLoginPage onLoginSuccess={handleLoginSuccess} onGoToRegister={goToRegistration} />;
      case Page.RegistrationInfo:
        return <RegistrationInfoPage fullName={fullName} setFullName={setFullName} dateOfBirth={dateOfBirth} setDateOfBirth={setDateOfBirth} gender={gender} setGender={setGender} onNext={handleRegistrationInfoNext} onGoToLogin={goToLogin} />;
      case Page.RegistrationPhone:
        return <RegistrationPhonePage phoneNumber={regPhoneNumber} setPhoneNumber={setRegPhoneNumber} onSendOtp={handleRegistrationSendOtp} onGoToLogin={goToLogin} />;
      case Page.RegistrationOtp:
        return <RegistrationOtpPage phoneNumber={regPhoneNumber} otp={regOtp} setOtp={setRegOtp} onVerify={handleRegistrationVerify} onResend={handleRegistrationResend} onGoToLogin={goToLogin} />;
      case Page.DoctorLogin:
        return <DoctorLoginPage email={doctorEmail} setEmail={setDoctorEmail} password={doctorPassword} setPassword={setDoctorPassword} onLogin={handleDoctorLogin} onRegister={handleGoToDoctorRegister} onBack={handleBackToRoleSelection} />;
      case Page.DoctorRegistration:
        return <DoctorRegistrationPage 
          fullName={doctorRegName} setFullName={setDoctorRegName}
          email={doctorRegEmail} setEmail={setDoctorRegEmail}
          phone={doctorRegPhone} setPhone={setDoctorRegPhone}
          regNumber={doctorRegNumber} setRegNumber={setDoctorRegNumber}
          specialization={doctorRegSpecialization} setSpecialization={setDoctorRegSpecialization}
          experience={doctorRegExperience} setExperience={setDoctorRegExperience}
          password={doctorRegPassword} setPassword={setDoctorRegPassword}
          confirmPassword={doctorRegConfirmPassword} setConfirmPassword={setDoctorRegConfirmPassword}
          onRegister={handleDoctorRegister}
          onGoToLogin={handleGoToDoctorLogin}
          onBack={handleGoToDoctorLogin}
        />;
      default:
        return <PatientLoginPage onLoginSuccess={handleLoginSuccess} onGoToRegister={goToRegistration} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans">
      {renderPage()}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;