// ============================================================
// BRAHMO India Clinical AI - Hospital Context
// Apollo Hospitals Chennai - Exact contacts from assessment
// ============================================================

import type { HospitalContact } from "@/types";

export const HOSPITAL_CONTACTS: HospitalContact[] = [
  {
    id: "apollo_diabetes_educator",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Endocrinology & Diabetology",
    specialist_title: "Diabetes Educator — Sister Lakshmi",
    phone: "+91-44-2829-3333 (Ext: 3345)",
    available_hours: "Mon-Sat 9AM-5PM",
    notes: "Hindi/Tamil/English. SMBG training, insulin injection technique, lifestyle counseling, group diabetes education sessions.",
  },
  {
    id: "apollo_dietitian",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Clinical Nutrition & Dietetics",
    specialist_title: "Dietitian — Ms. Priya Raman",
    phone: "+91-44-2829-3333 (Ext: 3350)",
    available_hours: "Mon-Sat 8AM-6PM",
    notes: "South Indian diet specialist. Carb-heavy South Indian diet modification, calorie counting for T2DM, cardiac diet (low sodium), cultural food preferences incorporated.",
  },
  {
    id: "apollo_podiatrist",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Podiatry",
    specialist_title: "Podiatrist — Dr. Suresh",
    phone: "+91-44-2829-3333 (Ext: 3360)",
    available_hours: "Mon/Wed/Fri only",
    notes: "Diabetic foot care, monofilament testing, wound care, orthotics.",
  },
  {
    id: "apollo_ophthalmology",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Ophthalmology",
    specialist_title: "Ophthalmologist — Dr. Iyer",
    phone: "+91-44-2829-3333 (Ext: 4410)",
    available_hours: "Mon-Fri 9AM-5PM",
    notes: "Retinal screening for diabetic retinopathy. Annual dilated eye exam recommended for all T2DM patients.",
  },
  {
    id: "apollo_nephrology",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Nephrology",
    specialist_title: "Nephrologist — Dr. Ramachandran",
    phone: "+91-44-2829-3333 (Ext: 4420)",
    available_hours: "Mon-Fri 10AM-4PM",
    notes: "CKD management, renal drug dosing, hemodialysis, peritoneal dialysis. eGFR monitoring protocols.",
  },
  {
    id: "apollo_cardiology_interventional",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Interventional Cardiology",
    specialist_title: "Interventional Cardiologist — Dr. Venkat",
    phone: "+91-44-2829-3333 (Ext: 4455)",
    available_hours: "24/7 for emergencies | Cath Lab available 24/7",
    notes: "Code STEMI: Call ext 4455 + alert CCU 3322 simultaneously. Primary PCI, complex PCI, structural interventions.",
  },
  {
    id: "apollo_electrophysiology",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Electrophysiology",
    specialist_title: "Electrophysiologist — Dr. Anand",
    phone: "+91-44-2829-3333 (Ext: 4460)",
    available_hours: "Mon-Fri 9AM-5PM; Emergency via CCU",
    notes: "AF management, ablation, device therapy (CRT/ICD). CHA₂DS₂-VASc assessment and anticoagulation decisions.",
  },
  {
    id: "apollo_hf_clinic",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Heart Failure Clinic",
    specialist_title: "Heart Failure Specialist — Dr. Meena",
    phone: "+91-44-2829-3333 (Ext: 4465)",
    available_hours: "Tuesday & Thursday only",
    notes: "HFrEF/HFpEF management, GDMT optimization, SGLT2i initiation in HF, device therapy referrals.",
  },
  {
    id: "apollo_cardiac_rehab",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Cardiac Rehabilitation",
    specialist_title: "Cardiac Rehab Nurse — Sister Priya",
    phone: "+91-44-2829-3333 (Ext: 4470)",
    available_hours: "Mon-Fri 7AM-7PM; Sat 8AM-2PM",
    notes: "Post-MI rehabilitation, HFrEF exercise programs, supervised walking protocols. 12-week structured CR program.",
  },
  {
    id: "apollo_ccu",
    hospital_name: "Apollo Hospitals, Greams Road, Chennai",
    department: "Coronary Care Unit (CCU)",
    specialist_title: "CCU Nurse Station",
    phone: "+91-44-2829-3333 (Ext: 3322)",
    available_hours: "24/7",
    notes: "Code STEMI activation. Blood bank: O-negative available (2 units standby). Emergency cardiac care.",
  },
];

export const getContactsByDepartment = (dept: string) =>
  HOSPITAL_CONTACTS.filter((c) =>
    c.department.toLowerCase().includes(dept.toLowerCase())
  );
