// ============================================================
// BRAHMO India Clinical AI - Core TypeScript Types
// ============================================================

export type ConditionCategory = "diabetes" | "cardiovascular" | "both";
export type RiskLevel = "low" | "medium" | "high" | "critical";
export type NlemStatus = "essential" | "non-essential" | "not_listed";
export type InsuranceStatus = "pmjay_covered" | "partial" | "out_of_pocket";

// ─────────────────────────────────────────────
// PATIENT
// ─────────────────────────────────────────────
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  scenario_tag: string;
  scenario_label: string;
  condition_category: ConditionCategory;
  icon: string;
  chief_complaint: string;
  vitals: PatientVitals;
  labs: PatientLabs;
  current_medications: string[];
  history: string[];
  comorbidities: string[];
  social_context: string;
  risk_level: RiskLevel;
}

export interface PatientVitals {
  bp_systolic: number;
  bp_diastolic: number;
  heart_rate: number;
  spo2?: number;
  weight_kg: number;
  height_cm: number;
  temperature_c?: number;
}

export interface PatientLabs {
  hba1c?: number;
  fasting_glucose?: number;
  pp_glucose?: number;
  egfr?: number;
  creatinine?: number;
  potassium?: number;
  sodium?: number;
  troponin?: number;
  bnp?: number;
  cholesterol_total?: number;
  ldl?: number;
  hdl?: number;
  triglycerides?: number;
  hemoglobin?: number;
  platelets?: number;
  inr?: number;
  urine_acr?: number;
}

// ─────────────────────────────────────────────
// DRUG
// ─────────────────────────────────────────────
export interface Drug {
  id: string;
  generic_name: string;
  brand_names_india: string[];
  drug_class: string;
  condition_category: ConditionCategory;
  indication: string[];
  contraindications: string[];
  renal_cutoff_egfr?: number;
  dose_renal_adjustment?: string;
  mrp_inr_30tabs?: number;
  nlem_status: NlemStatus;
  insurance_status: InsuranceStatus;
  pmjay_price_inr?: number;
  is_affordable: boolean;
  notes?: string;
}

export interface DrugInteraction {
  id: string;
  drug_a: string;
  drug_b: string;
  severity: "minor" | "moderate" | "major" | "contraindicated";
  mechanism: string;
  clinical_effect: string;
  management: string;
}

// ─────────────────────────────────────────────
// GUIDELINES
// ─────────────────────────────────────────────
export interface IndianGuideline {
  id: string;
  source: "RSSDI" | "CSI" | "MoHFW" | "ACC_AHA_India" | "ICMR";
  condition_category: ConditionCategory;
  topic: string;
  recommendation: string;
  evidence_level: "A" | "B" | "C";
  year: number;
  key_tags: string[];
  india_specific_note?: string;
}

// ─────────────────────────────────────────────
// SAFETY ENGINE
// ─────────────────────────────────────────────
export interface SafetyFinding {
  id: string;
  type: SafetyFindingType;
  severity: "warning" | "contraindication" | "alert";
  title: string;
  description: string;
  drug_involved?: string;
  recommendation: string;
  guideline_reference?: string;
}

export type SafetyFindingType =
  | "drug_interaction"
  | "renal_dosing"
  | "hf_contraindication"
  | "hyperkalemia_risk"
  | "hypoglycemia_risk"
  | "chads_vasc"
  | "stemi_protocol"
  | "pregnancy_caution"
  | "hepatic_caution";

export interface SafetyCheckResult {
  patient_id: string;
  chads_vasc_score?: number;
  chads_vasc_risk?: string;
  anticoagulation_recommended?: boolean;
  findings: SafetyFinding[];
  overall_risk: RiskLevel;
  blocked_drugs: string[];
}

// ─────────────────────────────────────────────
// AI ANALYSIS
// ─────────────────────────────────────────────
export interface ClinicalAnalysis {
  patient_id: string;
  generated_at: string;
  model_used: string;
  diagnosis_summary: string;
  risk_analysis: string;
  medication_recommendations: MedicationRecommendation[];
  lifestyle_suggestions: string[];
  follow_up_plan: FollowUpItem[];
  guideline_adherence_notes: string;
  india_specific_considerations: string;
  safety_notes: string;
  raw_response?: string;
}

export interface MedicationRecommendation {
  drug_generic: string;
  brand_options: string[];
  dose: string;
  rationale: string;
  affordability_note: string;
  safety_note?: string;
  priority: "continue" | "add" | "modify" | "stop" | "consider";
}

export interface FollowUpItem {
  timeframe: string;
  action: string;
  target?: string;
}

// ─────────────────────────────────────────────
// COMPARISON
// ─────────────────────────────────────────────
export interface ComparisonResult {
  patient_id: string;
  generic_response: string;
  india_option_c_response: string;
  key_differences: string[];
}

// ─────────────────────────────────────────────
// HOSPITAL
// ─────────────────────────────────────────────
export interface HospitalContact {
  id: string;
  hospital_name: string;
  department: string;
  specialist_title: string;
  phone: string;
  available_hours: string;
  notes?: string;
}

// ─────────────────────────────────────────────
// API REQUEST / RESPONSE
// ─────────────────────────────────────────────
export interface AnalyzeRequest {
  patient: Patient;
  include_comparison?: boolean;
}

export interface AnalyzeResponse {
  success: boolean;
  analysis?: ClinicalAnalysis;
  safety?: SafetyCheckResult;
  comparison?: ComparisonResult;
  error?: string;
}

export interface SafetyCheckRequest {
  patient: Patient;
  proposed_drugs?: string[];
}

export interface GuidelinesRequest {
  condition_category: ConditionCategory;
  tags?: string[];
}

export interface GuidelinesResponse {
  success: boolean;
  guidelines?: IndianGuideline[];
  error?: string;
}

// ─────────────────────────────────────────────
// PROMPT CONTEXT
// ─────────────────────────────────────────────
export interface PromptContext {
  patient: Patient;
  guidelines: IndianGuideline[];
  relevant_drugs: Drug[];
  interactions: DrugInteraction[];
  safety_findings: SafetyFinding[];
  hospital_contacts: HospitalContact[];
  india_mode: boolean;
}
