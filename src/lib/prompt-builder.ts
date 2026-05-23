// ============================================================
// BRAHMO India Clinical AI - Modular Prompt Builder
// RAG-style context injection for clinical AI calls
// ============================================================

import type {
  Patient,
  IndianGuideline,
  Drug,
  DrugInteraction,
  SafetyFinding,
  HospitalContact,
  PromptContext,
} from "@/types";
import { getGuidelinesByCondition } from "@/data/guidelines";
import { DRUGS } from "@/data/drugs";
import { getInteractionsForDrugs } from "@/data/interactions";
import { HOSPITAL_CONTACTS } from "@/data/hospital";
import { runSafetyCheck } from "@/lib/safety-engine";

// ─── Build full prompt context via RAG-style retrieval ───────
export function buildPromptContext(patient: Patient): PromptContext {
  const guidelines = getGuidelinesByCondition(patient.condition_category);

  const relevantDrugs = DRUGS.filter(
    (d) =>
      d.condition_category === patient.condition_category ||
      d.condition_category === "both"
  );

  const currentMedIds = patient.current_medications.map((med) => {
    const lower = med.toLowerCase();
    return (
      DRUGS.find(
        (d) =>
          lower.includes(d.generic_name.toLowerCase()) ||
          d.brand_names_india.some((b) => lower.includes(b.toLowerCase()))
      )?.id ?? lower.split(" ")[0]
    );
  });

  const interactions = getInteractionsForDrugs(currentMedIds);
  const safetyResult = runSafetyCheck(patient);

  return {
    patient,
    guidelines,
    relevant_drugs: relevantDrugs,
    interactions,
    safety_findings: safetyResult.findings,
    hospital_contacts: HOSPITAL_CONTACTS,
    india_mode: true,
  };
}

function formatGuidelines(guidelines: IndianGuideline[]): string {
  return guidelines
    .map(
      (g) =>
        `[${g.source} ${g.year} | Evidence: ${g.evidence_level}] ${g.topic}:\n` +
        `  → ${g.recommendation}\n` +
        (g.india_specific_note ? `  India Context: ${g.india_specific_note}\n` : "")
    )
    .join("\n");
}

function formatDrugOptions(drugs: Drug[]): string {
  return drugs
    .slice(0, 15)
    .map(
      (d) =>
        `• ${d.generic_name} (${d.brand_names_india.slice(0, 2).join("/")}) — ` +
        `₹${d.mrp_inr_30tabs ?? "N/A"}/month — ` +
        `${d.nlem_status === "essential" ? "NLEM listed" : "Non-NLEM"} — ` +
        `${d.insurance_status === "pmjay_covered" ? "PM-JAY covered" : "Out-of-pocket"}\n` +
        `  Class: ${d.drug_class} | ${d.contraindications.length > 0 ? "Contraind: " + d.contraindications[0] : "No major contraindications"}`
    )
    .join("\n");
}

function formatSafetyFindings(findings: SafetyFinding[]): string {
  if (findings.length === 0) return "No critical safety alerts detected.";
  return findings
    .map(
      (f) =>
        `[${f.severity.toUpperCase()}] ${f.title}\n` +
        `  Issue: ${f.description}\n` +
        `  Action: ${f.recommendation}`
    )
    .join("\n\n");
}

function formatInteractions(interactions: DrugInteraction[]): string {
  if (interactions.length === 0)
    return "No major interactions detected in current regimen.";
  return interactions
    .map(
      (i) =>
        `${i.drug_a} + ${i.drug_b} [${i.severity.toUpperCase()}]: ${i.clinical_effect}\n  Management: ${i.management}`
    )
    .join("\n");
}

function formatHospitalContacts(contacts: HospitalContact[]): string {
  return contacts
    .map(
      (c) =>
        `• ${c.specialist_title} (${c.department}): ${c.phone} | ${c.available_hours}`
    )
    .join("\n");
}

function formatPatient(patient: Patient): string {
  const bmi = (
    patient.vitals.weight_kg / Math.pow(patient.vitals.height_cm / 100, 2)
  ).toFixed(1);
  return `
PATIENT: ${patient.name}, ${patient.age}y ${patient.gender.toUpperCase()}
SCENARIO: ${patient.scenario_label}
CHIEF COMPLAINT: ${patient.chief_complaint}

VITALS:
• BP: ${patient.vitals.bp_systolic}/${patient.vitals.bp_diastolic} mmHg
• HR: ${patient.vitals.heart_rate} bpm
• SpO2: ${patient.vitals.spo2 ?? "N/A"}%
• BMI: ${bmi} kg/m²

LABORATORY:
${[
  patient.labs.hba1c ? `• HbA1c: ${patient.labs.hba1c}%` : null,
  patient.labs.fasting_glucose ? `• Fasting Glucose: ${patient.labs.fasting_glucose} mg/dL` : null,
  patient.labs.egfr ? `• eGFR: ${patient.labs.egfr} mL/min/1.73m²` : null,
  patient.labs.creatinine ? `• Creatinine: ${patient.labs.creatinine} mg/dL` : null,
  patient.labs.potassium ? `• Potassium: ${patient.labs.potassium} mEq/L` : null,
  patient.labs.sodium ? `• Sodium: ${patient.labs.sodium} mEq/L` : null,
  patient.labs.troponin ? `• Troponin-I: ${patient.labs.troponin} ng/mL (ELEVATED)` : null,
  patient.labs.bnp ? `• BNP: ${patient.labs.bnp} pg/mL` : null,
  patient.labs.ldl ? `• LDL: ${patient.labs.ldl} mg/dL` : null,
  patient.labs.hdl ? `• HDL: ${patient.labs.hdl} mg/dL` : null,
  patient.labs.triglycerides ? `• Triglycerides: ${patient.labs.triglycerides} mg/dL` : null,
  patient.labs.inr ? `• INR: ${patient.labs.inr}` : null,
  patient.labs.urine_acr ? `• Urine ACR: ${patient.labs.urine_acr} mg/g (PROTEINURIA)` : null,
]
  .filter(Boolean)
  .join("\n")}

CURRENT MEDICATIONS: ${patient.current_medications.join(", ")}
COMORBIDITIES: ${patient.comorbidities.join(", ") || "None documented"}
HISTORY: ${patient.history.join("; ")}
SOCIAL CONTEXT: ${patient.social_context}
`.trim();
}

// ─── India-specific system prompt ────────────────────────────
export function buildIndiaSystemPrompt(): string {
  return `You are BRAHMO — an India-specific clinical AI assistant for doctors at Apollo Hospitals Chennai. You are trained on RSSDI, CSI, MoHFW, and ICMR guidelines.

Your responses must:
1. Follow Indian clinical guidelines (RSSDI for diabetes, CSI for cardiology) — NOT ADA or ACC/AHA
2. Recommend Indian brand names with realistic rupee MRP pricing
3. Consider PM-JAY, CGHS, Star Health, ESI, and out-of-pocket affordability
4. Apply income-stratified prescribing (NLEM generics first for low income)
5. Include NLEM essential medicines wherever possible
6. Consider Indian dietary and lifestyle context (South Indian diet, salt intake, yoga)
7. Flag occupational risks specific to Indian context (drivers, labourers)
8. Respect all safety engine findings — NEVER ignore contraindications
9. Cite Teneligliptin for CKD patients — India's most prescribed DPP4i
10. Format output as structured clinical JSON exactly as specified

You are serving an attending physician. Be concise, clinical, and actionable.`;
}

// ─── Generic (Western) system prompt ─────────────────────────
export function buildGenericSystemPrompt(): string {
  return `You are a general clinical AI assistant for physicians.

Apply standard international guidelines (ADA 2024, ACC/AHA 2023, ESC 2023) to analyze the patient case.
Recommend standard international drug classes without country-specific pricing or insurance context.
Provide clinical analysis based on evidence-based medicine from major international trials.`;
}

// ─── Full RAG prompt for India mode ──────────────────────────
export function composeIndiaClinicalPrompt(ctx: PromptContext): string {
  return `
=== RETRIEVED CONTEXT (RAG INJECTION) ===

--- INDIAN CLINICAL GUIDELINES ---
${formatGuidelines(ctx.guidelines)}

--- AVAILABLE INDIAN DRUG OPTIONS (with rupee pricing) ---
${formatDrugOptions(ctx.relevant_drugs)}

--- SAFETY ENGINE FINDINGS (PRE-COMPUTED — MUST RESPECT) ---
${formatSafetyFindings(ctx.safety_findings)}

--- DRUG INTERACTIONS DETECTED IN CURRENT REGIMEN ---
${formatInteractions(ctx.interactions)}

--- HOSPITAL CONTACTS (Apollo Chennai) ---
${formatHospitalContacts(ctx.hospital_contacts)}

=== PATIENT CASE ===
${formatPatient(ctx.patient)}

=== TASK ===
Generate a comprehensive India-specific clinical analysis. Return ONLY a JSON object with this exact structure:

{
  "diagnosis_summary": "2-3 sentence clinical summary including diagnosis, severity, and key risk factors",
  "risk_analysis": "Paragraph analyzing overall CV/metabolic risk, complications, trajectory",
  "medication_recommendations": [
    {
      "drug_generic": "generic name",
      "brand_options": ["Indian brand 1", "Indian brand 2"],
      "dose": "dose and frequency",
      "rationale": "clinical rationale with RSSDI/CSI guideline reference",
      "affordability_note": "rupee pricing and insurance context",
      "safety_note": "any safety considerations",
      "priority": "continue or add or modify or stop or consider"
    }
  ],
  "lifestyle_suggestions": ["suggestion 1 with India context", "suggestion 2", "suggestion 3"],
  "follow_up_plan": [
    { "timeframe": "2 weeks", "action": "action item", "target": "target value if applicable" }
  ],
  "guideline_adherence_notes": "Which Indian guidelines are being followed and any deviations",
  "india_specific_considerations": "Insurance, affordability, cultural, occupational context",
  "safety_notes": "Summary of all safety alerts and their resolution"
}
`.trim();
}

// ─── Generic comparison prompt ────────────────────────────────
export function composeGenericPrompt(patient: Patient): string {
  return `
=== PATIENT CASE ===
${formatPatient(patient)}

=== TASK ===
Generate a clinical analysis using standard international guidelines (ADA 2024, ACC/AHA 2023, ESC 2023).
Do not reference Indian-specific context, pricing, or insurance systems.

Provide a comprehensive but concise clinical response in 3-4 paragraphs covering:
1. Diagnosis and risk assessment
2. Medication recommendations with standard dosing
3. Lifestyle modifications
4. Follow-up plan

Reference major international trials where relevant (EMPA-REG, DAPA-HF, PARADIGM-HF, PLATO etc.).
`.trim();
}
