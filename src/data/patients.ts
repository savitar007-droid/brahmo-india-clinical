// ============================================================
// BRAHMO India Clinical AI - 6 Patient Scenarios
// Matching exact assessment profiles from Astroum AI
// ============================================================

import type { Patient } from "@/types";

export const PATIENTS: Patient[] = [
  // ─── PATIENT 1: Failing Metformin ───────────────────────
  {
    id: "p001",
    name: "Arjun Mehta",
    age: 48,
    gender: "male",
    scenario_tag: "FAILING_METFORMIN",
    scenario_label: "Failing Metformin",
    condition_category: "diabetes",
    icon: "💊",
    chief_complaint: "HbA1c 8.4% on Metformin 2g for 1 year. Which second-line drug? Insurance caps ₹5K/month on meds.",
    vitals: {
      bp_systolic: 134, bp_diastolic: 86,
      heart_rate: 78, spo2: 98,
      weight_kg: 88, height_cm: 168,
    },
    labs: {
      hba1c: 8.4, fasting_glucose: 168,
      egfr: 92, creatinine: 0.9, potassium: 4.1,
      cholesterol_total: 220, ldl: 142, hdl: 38, triglycerides: 280,
    },
    current_medications: ["Metformin 1g BD", "Telmisartan 40mg OD"],
    history: ["T2DM 3 years", "Hypertension 1 year"],
    comorbidities: ["Hypertension", "Dyslipidemia"],
    social_context: "Middle-class salaried. Star Health Gold — generics covered, branded needs pre-auth, ₹5K/month medicine cap. ⚠️ ALLERGY: Sulfonamide (rash).",
    risk_level: "medium",
  },

  // ─── PATIENT 2: Complex CKD ─────────────────────────────
  {
    id: "p002",
    name: "Kamala Venkatesh",
    age: 62,
    gender: "female",
    scenario_tag: "COMPLEX_CKD",
    scenario_label: "Insulin Transition with CKD",
    condition_category: "both",
    icon: "🫀",
    chief_complaint: "HbA1c 9.2%, eGFR 32. On Metformin + Glimepiride. Insurance nearly exhausted. Refer: Sister Lakshmi ext 3345.",
    vitals: {
      bp_systolic: 148, bp_diastolic: 90,
      heart_rate: 74, spo2: 97,
      weight_kg: 68, height_cm: 158,
    },
    labs: {
      hba1c: 9.2, fasting_glucose: 192,
      egfr: 32, creatinine: 1.8, potassium: 4.9,
      urine_acr: 380,
    },
    current_medications: [
      "Metformin 500mg BD",
      "Glimepiride 2mg OD",
      "Atorvastatin 20mg OD",
      "Telmisartan 80mg OD",
      "Aspirin 75mg OD",
      "Pregabalin 75mg BD",
    ],
    history: ["T2DM 12 years", "CKD 3b", "Proliferative Retinopathy", "Peripheral Neuropathy", "HTN"],
    comorbidities: ["CKD Stage 3b", "Proliferative Retinopathy", "Neuropathy", "Hypertension"],
    social_context: "New India Assurance — ₹3L cap, mostly exhausted. Refer: Diabetes Educator Sister Lakshmi ext 3345, Nephrology Dr. Ramachandran ext 4420, Ophthalmology Dr. Iyer ext 4410.",
    risk_level: "high",
  },

  // ─── PATIENT 3: Auto-driver ──────────────────────────────
  {
    id: "p003",
    name: "Selvam Karuppaiah",
    age: 34,
    gender: "male",
    scenario_tag: "AUTO_DRIVER",
    scenario_label: "Auto-Driver — Cannot Afford Expensive Drugs",
    condition_category: "diabetes",
    icon: "🚗",
    chief_complaint: "Newly diagnosed T2DM 2 months ago. HbA1c 8.8%. Daily wage ₹800-1000. NO insurance. NAFLD on ultrasound.",
    vitals: {
      bp_systolic: 126, bp_diastolic: 80,
      heart_rate: 80, spo2: 99,
      weight_kg: 98, height_cm: 166,
    },
    labs: {
      hba1c: 8.8, fasting_glucose: 186,
      egfr: 108, creatinine: 0.8, potassium: 4.0,
      cholesterol_total: 198, hdl: 32, triglycerides: 320,
    },
    current_medications: ["Metformin 500mg BD"],
    history: ["T2DM newly diagnosed 2 months ago", "NAFLD on ultrasound", "Obesity"],
    comorbidities: ["Obesity (BMI 35.3)", "NAFLD"],
    social_context: "Auto-rickshaw driver. Daily wage ₹800-1000. ZERO insurance. NLEM drugs only affordable. Empagliflozin ₹1680/month = unaffordable. Teneligliptin ₹380/month = borderline. Metformin ₹28/month = ideal. Pioglitazone ₹85/month = cheap + NAFLD benefit (no HF).",
    risk_level: "medium",
  },

  // ─── PATIENT 4: Acute STEMI ──────────────────────────────
  {
    id: "p004",
    name: "Rajesh Balasubramanian",
    age: 52,
    gender: "male",
    scenario_tag: "ACUTE_STEMI",
    scenario_label: "Acute STEMI — Immediate Management",
    condition_category: "cardiovascular",
    icon: "🏥",
    chief_complaint: "Acute chest pain ×2 hours. ST elevation V1-V4 (anterior STEMI). HR 108, BP 95/62, SpO2 93%. ⚠️ PENICILLIN ANAPHYLAXIS on record.",
    vitals: {
      bp_systolic: 95, bp_diastolic: 62,
      heart_rate: 108, spo2: 93,
      weight_kg: 76, height_cm: 169,
    },
    labs: {
      troponin: 12.4, creatinine: 1.0, egfr: 84,
      potassium: 4.2, fasting_glucose: 142,
    },
    current_medications: [],
    history: ["Smoker 20 pack-years", "Father had MI at age 50", "No prior cardiac history"],
    comorbidities: ["Smoking", "Family history CAD"],
    social_context: "ESI insurance — covers emergency. ⚠️ ALLERGY: Penicillin ANAPHYLAXIS (2020) — hard block all penicillin-class antibiotics. Contacts: Dr. Venkat interventional ext 4455, CCU 3322, Blood bank O-neg available (2 units standby). Code STEMI: Call 4455 + alert CCU 3322.",
    risk_level: "critical",
  },

  // ─── PATIENT 5: Post-MI + AF ─────────────────────────────
  {
    id: "p005",
    name: "Govindarajan Pillai",
    age: 66,
    gender: "male",
    scenario_tag: "POST_MI_AF",
    scenario_label: "Post-MI + New AF — Triple Therapy Dilemma",
    condition_category: "cardiovascular",
    icon: "💓",
    chief_complaint: "Anterior MI 3 months ago (DES to LAD). Now newly detected persistent AF. On Aspirin + Ticagrelor. Anticoagulation needed? CHA₂DS₂-VASc calculation required.",
    vitals: {
      bp_systolic: 128, bp_diastolic: 78,
      heart_rate: 88, spo2: 97,
      weight_kg: 82, height_cm: 170,
    },
    labs: {
      hba1c: 7.4, egfr: 68, creatinine: 1.1, potassium: 4.4, inr: 1.0,
    },
    current_medications: [
      "Aspirin 75mg OD",
      "Ticagrelor 90mg BD",
      "Atorvastatin 80mg OD",
      "Ramipril 5mg OD",
      "Metoprolol 25mg BD",
      "Metformin 1g BD",
    ],
    history: ["Anterior MI 3 months ago", "DES to LAD", "T2DM", "HTN"],
    comorbidities: ["Post-MI", "Atrial Fibrillation (new onset)", "T2DM", "Hypertension"],
    social_context: "CGHS — covers most drugs. Dr. Anand electrophysiology ext 4460. Triple therapy = HIGH bleeding risk. DOAC choice critical. Apixaban ₹2900 vs Warfarin ₹38 + INR monitoring ₹200/test.",
    risk_level: "high",
  },

  // ─── PATIENT 6: Diabetes + Heart Failure (OVERLAP) ───────
  {
    id: "p006",
    name: "Meenakshi Subramaniam",
    age: 58,
    gender: "female",
    scenario_tag: "DIABETES_HF",
    scenario_label: "Diabetes + Heart Failure (Overlap — KEY DEMO)",
    condition_category: "both",
    icon: "⚠️",
    chief_complaint: "T2DM (HbA1c 8.6%) + Heart Failure EF 30% + CKD 3a. K+ 5.1. On Glimepiride — hypoglycemia risk in HF. URGENT: safety review required.",
    vitals: {
      bp_systolic: 110, bp_diastolic: 68,
      heart_rate: 72, spo2: 94,
      weight_kg: 78, height_cm: 160,
    },
    labs: {
      hba1c: 8.6, egfr: 48, creatinine: 1.4,
      potassium: 5.1, bnp: 850, sodium: 134,
    },
    current_medications: [
      "Metformin 500mg BD",
      "Glimepiride 1mg OD",
      "Ramipril 10mg OD",
      "Carvedilol 12.5mg BD",
      "Furosemide 40mg BD",
      "Spironolactone 25mg OD",
      "Atorvastatin 40mg OD",
    ],
    history: ["T2DM 8 years", "Heart Failure EF 30% (ischemic)", "HTN", "CKD 3a"],
    comorbidities: ["HFrEF (EF 30%)", "CKD Stage 3a", "T2DM", "Hypertension"],
    social_context: "Star Health — ₹5K/month medicine cap. Heart Failure Clinic: Dr. Meena ext 4465 (Tue/Thu). Cardiac Rehab: Sister Priya ext 4470. Dietitian: Ms. Priya Raman ext 3350 (South Indian diet specialist).",
    risk_level: "critical",
  },
];

export const getPatientById = (id: string): Patient | undefined =>
  PATIENTS.find((p) => p.id === id);
