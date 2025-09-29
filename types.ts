export enum Page {
  PatientLogin,
  RegistrationInfo,
  RegistrationPhone,
  RegistrationOtp,
  Dashboard,
  FindDoctor,
  SymptomChecker,
  HealthRecords,
  Alerts,
  LanguageSelection,
  RoleSelection,
  DoctorLogin,
  DoctorRegistration,
  Profile,
  MedicinesAvailable,
  EditProfile,
  DoctorDashboard,
  ManageAppointments,
  UploadPrescription,
  PatientDetails,
  ViewPatients,
  VideoCall,
}

export type Gender = 'Male' | 'Female' | 'Other' | '';

export type LoggedInUser = {
  name: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
};

export type AppointmentRequest = {
  id: number;
  patientName: string;
  patientAvatar: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  reason: string;
  timeSlot: string;
  type: 'Online' | 'In-person';
  status: 'pending' | 'confirmed' | 'rejected';
};

export type Medicine = {
  id: number;
  name: string;
  dosage: string;
  duration: string;
  instructions: string;
};

export type Prescription = {
  patientName: string;
  diagnosis: string;
  medicines: Medicine[];
  notes: string;
};

export type PatientStatus = 'Stable' | 'Critical' | 'Recovering';

export type Patient = {
  id: string;
  name: string;
  avatar: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  lastVisit: string;
  status: PatientStatus;
};