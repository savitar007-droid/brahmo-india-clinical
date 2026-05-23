// ============================================================
// BRAHMO India Clinical AI - Safety Engine
// Detects: drug interactions, renal dosing, HF contraindications,
// hyperkalemia, hypoglycemia risks, CHA₂DS₂-VASc, allergy blocks
// ============================================================

import type {
  Patient,
  SafetyCheckResult,
  SafetyFinding,
  RiskLevel,
} from "@/types";
import { DRUGS } from "@/data/drugs";
import { DRUG_INTERACTIONS } from "@/data/interactions";

// ─── CHA₂DS₂-VASc Score Calculator ─────────────────────────
export function calculateCHADSVASc(patient: Patient): {
  score: number;
  breakdown: Record<string, number>;
  risk: string;
  anticoagulationRecommended: boolean;
} {
  const breakdown: Record<string, number> = {};
  let score = 0;

  // C - Congestive Heart Failure
  if (
    patient.comorbidities.some((c) =>
      c.toLowerCase().includes("heart failure") ||
      c.toLowerCase().includes("hfref") ||
      c.toLowerCase().includes("hfpef")
    )
  ) {
    breakdown["Heart Failure"] = 1;
    score += 1;
  }

  // H - Hypertension
  if (
    patient.comorbidities.some((c) =>
      c.toLowerCase().includes("hypertension") ||
      c.toLowerCase().includes("htn")
    ) || patient.vitals.bp_systolic >= 140
  ) {
    breakdown["Hypertension"] = 1;
    score += 1;
  }

  // A₂ - Age ≥75
  if (patient.age >= 75) {
    breakdown["Age ≥75"] = 2;
    score += 2;
  } else if (patient.age >= 65) {
    breakdown["Age 65-74"] = 1;
    score += 1;
  }

  // D - Diabetes
  if (
    patient.comorbidities.some((c) =>
      c.toLowerCase().includes("diabetes") || c.toLowerCase().includes("t2dm")
    ) ||
    patient.condition_category === "diabetes" ||
    patient.condition_category === "both"
  ) {
    breakdown["Diabetes"] = 1;
    score += 1;
  }

  // S₂ - Stroke/TIA
  if (
    patient.history.some((h) =>
      h.toLowerCase().includes("stroke") ||
      h.toLowerCase().includes("tia") ||
      h.toLowerCase().includes("thromboembolism")
    )
  ) {
    breakdown["Stroke/TIA"] = 2;
    score += 2;
  }

  // V - Vascular disease
  if (
    patient.history.some((h) =>
      h.toLowerCase().includes("mi") ||
      h.toLowerCase().includes("stemi") ||
      h.toLowerCase().includes("pad") ||
      h.toLowerCase().includes("pci") ||
      h.toLowerCase().includes("des")
    ) ||
    patient.comorbidities.some((c) =>
      c.toLowerCase().includes("post-stemi") ||
      c.toLowerCase().includes("post-mi")
    )
  ) {
    breakdown["Vascular Disease"] = 1;
    score += 1;
  }

  // Sc - Sex category (female)
  if (patient.gender === "female") {
    breakdown["Female Sex"] = 1;
    score += 1;
  }

  let risk = "";
  let anticoagulationRecommended = false;
  const threshold = patient.gender === "female" ? 3 : 2;

  if (score === 0 || (patient.gender === "female" && score === 1)) {
    risk = "Low – No anticoagulation needed";
  } else if (score === 1 && patient.gender === "male") {
    risk = "Low-Moderate – Consider anticoagulation";
  } else if (score < threshold + 2) {
    risk = "Moderate – Anticoagulation recommended";
    anticoagulationRecommended = true;
  } else {
    risk = "High – Anticoagulation strongly recommended";
    anticoagulationRecommended = true;
  }

  return { score, breakdown, risk, anticoagulationRecommended };
}

// ─── Normalize medication name to drug ID ───────────────────
function normalizeDrugId(medName: string): string {
  const lower = medName.toLowerCase();
  if (lower.includes("metformin")) return "metformin";
  if (lower.includes("glimepiride")) return "glimepiride";
  if (lower.includes("pioglitazone")) return "pioglitazone";
  if (lower.includes("empagliflozin")) return "empagliflozin";
  if (lower.includes("dapagliflozin")) return "dapagliflozin";
  if (lower.includes("teneligliptin")) return "teneligliptin";
  if (lower.includes("vildagliptin")) return "vildagliptin";
  if (lower.includes("sitagliptin")) return "sitagliptin";
  if (lower.includes("ramipril")) return "ramipril";
  if (lower.includes("enalapril")) return "enalapril";
  if (lower.includes("telmisartan")) return "telmisartan";
  if (lower.includes("losartan")) return "losartan";
  if (lower.includes("atorvastatin")) return "atorvastatin";
  if (lower.includes("rosuvastatin")) return "rosuvastatin";
  if (lower.includes("aspirin")) return "aspirin";
  if (lower.includes("clopidogrel")) return "clopidogrel";
  if (lower.includes("ticagrelor")) return "ticagrelor";
  if (lower.includes("carvedilol")) return "carvedilol";
  if (lower.includes("metoprolol")) return "metoprolol";
  if (lower.includes("bisoprolol")) return "bisoprolol";
  if (lower.includes("spironolactone")) return "spironolactone";
  if (lower.includes("eplerenone")) return "eplerenone";
  if (lower.includes("furosemide")) return "furosemide";
  if (lower.includes("warfarin")) return "warfarin";
  if (lower.includes("rivaroxaban")) return "rivaroxaban";
  if (lower.includes("apixaban")) return "apixaban";
  if (lower.includes("amlodipine")) return "amlodipine";
  if (lower.includes("sacubitril") || lower.includes("vymada")) return "sacubitril_valsartan";
  if (lower.includes("insulin")) return "insulin_glargine";
  if (lower.includes("pregabalin")) return "pregabalin";
  return lower.split(" ")[0];
}

// ─── Main Safety Check Function ─────────────────────────────
export function runSafetyCheck(patient: Patient): SafetyCheckResult {
  const findings: SafetyFinding[] = [];
  const blockedDrugs: string[] = [];

  const drugIds = patient.current_medications.map(normalizeDrugId);
  const egfr = patient.labs.egfr;
  const potassium = patient.labs.potassium;

  const hasHF = patient.comorbidities.some((c) =>
    c.toLowerCase().includes("heart failure") ||
    c.toLowerCase().includes("hfref") ||
    c.toLowerCase().includes("hfpef")
  );

  const hasAF = patient.comorbidities.some((c) =>
    c.toLowerCase().includes("atrial fibrillation") ||
    c.toLowerCase().includes(" af")
  );

  // ── 1. Pioglitazone in Heart Failure ────────────────────
  if (hasHF && drugIds.includes("pioglitazone")) {
    findings.push({
      id: "sf_pio_hf",
      type: "hf_contraindication",
      severity: "contraindication",
      title: "⛔ CRITICAL: Pioglitazone Contraindicated in Heart Failure",
      description:
        "Patient has Heart Failure. Pioglitazone (TZD) causes sodium/water retention and is absolutely contraindicated in any NYHA class of HF. Current use is a patient safety emergency.",
      drug_involved: "Pioglitazone",
      recommendation:
        "STOP Pioglitazone IMMEDIATELY. Replace with Empagliflozin 10mg OD — provides dual glycemic + cardiac benefit in HFrEF (EMPEROR-Reduced trial: 25% reduction in CV death/HHF). Consult cardiology.",
      guideline_reference: "RSSDI 2023, CSI 2023: Absolute contraindication",
    });
    blockedDrugs.push("pioglitazone");
  }

  // ── 2. Glimepiride in Heart Failure ─────────────────────
  if (hasHF && drugIds.includes("glimepiride")) {
    findings.push({
      id: "sf_glim_hf",
      type: "hypoglycemia_risk",
      severity: "warning",
      title: "⚠️ Glimepiride Risky in Heart Failure — Hypoglycemia → Cardiac Events",
      description:
        "Sulfonylurea (Glimepiride) in HFrEF carries high hypoglycemia risk. Hypoglycemic episodes trigger catecholamine surges that can precipitate arrhythmias and cardiac decompensation in HF patients.",
      drug_involved: "Glimepiride",
      recommendation:
        "Switch to Empagliflozin 10mg OD (dual diabetes+HF benefit) or Teneligliptin 20mg OD (hypoglycemia-neutral DPP4i). Avoid sulfonylureas in HF.",
      guideline_reference: "RSSDI 2023, CSI HF Guidelines 2023",
    });
  }

  // ── 3. Metformin Renal Dosing ────────────────────────────
  if (egfr !== undefined && drugIds.includes("metformin")) {
    if (egfr < 30) {
      findings.push({
        id: "sf_met_renal_stop",
        type: "renal_dosing",
        severity: "contraindication",
        title: "⛔ Stop Metformin: eGFR <30 mL/min",
        description: `eGFR is ${egfr} mL/min. Metformin is absolutely contraindicated below eGFR 30 due to risk of life-threatening lactic acidosis.`,
        drug_involved: "Metformin",
        recommendation:
          "STOP Metformin immediately. Switch to Teneligliptin 20mg OD (safe in CKD, no dose adjustment until eGFR <15) or Insulin Glargine. Refer nephrology.",
        guideline_reference: "RSSDI 2023: Stop metformin at eGFR <30",
      });
      blockedDrugs.push("metformin");
    } else if (egfr < 45) {
      findings.push({
        id: "sf_met_renal_reduce",
        type: "renal_dosing",
        severity: "warning",
        title: "⚠️ Reduce Metformin Dose: eGFR 30-45 mL/min",
        description: `eGFR is ${egfr} mL/min. Metformin dose must be reduced. Maximum 500mg BD. Monitor renal function every 3 months.`,
        drug_involved: "Metformin",
        recommendation:
          "Reduce to Metformin 500mg BD maximum. Do NOT exceed 1g/day. Monitor creatinine every 3 months. Hold if acute illness or contrast dye planned.",
        guideline_reference: "RSSDI 2023 CKD guidelines",
      });
    }
  }

  // ── 4. Glimepiride in CKD ────────────────────────────────
  if (egfr !== undefined && egfr < 45 && drugIds.includes("glimepiride")) {
    findings.push({
      id: "sf_glim_ckd",
      type: "renal_dosing",
      severity: "contraindication",
      title: "⛔ Stop Glimepiride: eGFR <45 mL/min — Hypoglycemia in CKD",
      description: `eGFR is ${egfr} mL/min. Glimepiride active metabolites accumulate in CKD causing severe prolonged hypoglycemia. This combination is dangerous.`,
      drug_involved: "Glimepiride",
      recommendation:
        "STOP Glimepiride. Switch to Teneligliptin 20mg OD (India-developed DPP4i, safe in CKD, no dose adjustment until eGFR <15) or Insulin with close monitoring.",
      guideline_reference: "RSSDI 2023: Sulfonylurea contraindicated in CKD 3b+",
    });
    blockedDrugs.push("glimepiride");
  }

  // ── 5. Hyperkalemia Risk ─────────────────────────────────
  const hasACEiorARB =
    drugIds.includes("ramipril") ||
    drugIds.includes("enalapril") ||
    drugIds.includes("telmisartan") ||
    drugIds.includes("losartan");

  const hasMRA =
    drugIds.includes("spironolactone") ||
    drugIds.includes("eplerenone");

  if (hasACEiorARB && hasMRA) {
    const baseText = `ACE inhibitor/ARB + MRA (spironolactone) combination detected.`;
    if (potassium !== undefined && potassium >= 5.0) {
      findings.push({
        id: "sf_hyperK_elevated",
        type: "hyperkalemia_risk",
        severity: "contraindication",
        title: "⛔ DANGER: K+ Already Elevated + High-Risk Drug Combination",
        description: `K+ = ${potassium} mEq/L (ELEVATED). ${baseText} This combination with elevated potassium is life-threatening — risk of fatal hyperkalemic cardiac arrest.`,
        recommendation: `HOLD spironolactone immediately. Recheck K+ within 24 hours. If K+ >5.5: cardiology emergency. Target K+ <5.0 before resuming MRA. Consider patiromer or sodium polystyrene to lower K+.`,
        guideline_reference: "CSI HF Guidelines 2023",
      });
    } else {
      findings.push({
        id: "sf_hyperK_risk",
        type: "hyperkalemia_risk",
        severity: "warning",
        title: "⚠️ Hyperkalemia Risk: ACEi/ARB + MRA Combination",
        description: `${baseText} Current K+ = ${potassium ?? "not tested"} mEq/L. Monitor closely.`,
        recommendation:
          "Monitor K+ at baseline, 1 week, 1 month, then every 3 months. Hold MRA if K+ >5.5 mEq/L.",
        guideline_reference: "CSI HF Guidelines 2023",
      });
    }
  }

  // ── 6. Hypoglycemia Risk — Occupational ─────────────────
  if (drugIds.includes("glimepiride") || drugIds.includes("glipizide")) {
    const isDriver =
      patient.social_context.toLowerCase().includes("driver") ||
      patient.social_context.toLowerCase().includes("driving") ||
      patient.scenario_tag === "AUTO_DRIVER";

    if (isDriver) {
      findings.push({
        id: "sf_hypo_driver",
        type: "hypoglycemia_risk",
        severity: "contraindication",
        title: "⛔ OCCUPATIONAL SAFETY: Sulfonylurea in Professional Driver",
        description:
          "Patient is a professional driver. Glimepiride (sulfonylurea) carries significant hypoglycemia risk. Hypoglycemia while driving is a direct road safety hazard — India has 20+ million commercial drivers at risk.",
        drug_involved: "Glimepiride",
        recommendation:
          "SWITCH from Glimepiride to Teneligliptin 20mg OD (DPP-4i: hypoglycemia-neutral, India-developed, ₹380/month). If unaffordable: Metformin dose optimization. Educate patient on hypoglycemia recognition signs.",
        guideline_reference: "RSSDI 2023: Occupational risk guidance",
      });
    } else if (!hasHF) {
      findings.push({
        id: "sf_hypo_general",
        type: "hypoglycemia_risk",
        severity: "warning",
        title: "⚠️ Hypoglycemia Risk: Sulfonylurea in Use",
        description:
          "Sulfonylurea (glimepiride) on current regimen. Risk of hypoglycemia, especially if meals are irregular or skipped.",
        recommendation:
          "Educate patient on hypoglycemia recognition. Monitor SMBG. Consider switching to DPP-4i or SGLT2i if recurrent hypoglycemia occurs.",
        guideline_reference: "RSSDI 2023",
      });
    }
  }

  // ── 7. Allergy Hard Block — Penicillin ───────────────────
  const hasPenicillinAllergy =
    patient.social_context.toLowerCase().includes("penicillin") ||
    patient.history.some((h) => h.toLowerCase().includes("penicillin"));

  if (hasPenicillinAllergy) {
    findings.push({
      id: "sf_penicillin_allergy",
      type: "drug_interaction",
      severity: "contraindication",
      title: "⛔ ALLERGY HARD BLOCK: Penicillin ANAPHYLAXIS on Record",
      description:
        "Patient has documented Penicillin ANAPHYLAXIS (2020). All penicillin-class drugs — Amoxicillin, Ampicillin, Piperacillin, Co-amoxiclav — are ABSOLUTELY CONTRAINDICATED. Risk of fatal anaphylactic shock.",
      drug_involved: "All Penicillin-class antibiotics",
      recommendation:
        "Use non-penicillin alternatives only: Clindamycin (dental/soft tissue), Azithromycin (respiratory), Vancomycin (serious gram-positive). Alert ALL nursing staff immediately. Document prominently. Ensure epinephrine available bedside.",
      guideline_reference: "Standard allergy protocol — hard block",
    });
  }

  // ── 8. Drug Interaction Detection ───────────────────────
  const detectedInteractions = DRUG_INTERACTIONS.filter(
    (i) =>
      drugIds.includes(i.drug_a) &&
      drugIds.includes(i.drug_b) &&
      (i.severity === "major" || i.severity === "contraindicated")
  );

  detectedInteractions.forEach((interaction) => {
    const drugAName =
      DRUGS.find((d) => d.id === interaction.drug_a)?.generic_name ??
      interaction.drug_a;
    const drugBName =
      DRUGS.find((d) => d.id === interaction.drug_b)?.generic_name ??
      interaction.drug_b;

    findings.push({
      id: `sf_int_${interaction.id}`,
      type: "drug_interaction",
      severity:
        interaction.severity === "contraindicated" ? "contraindication" : "warning",
      title: `${interaction.severity === "contraindicated" ? "⛔" : "⚠️"} Drug Interaction: ${drugAName} + ${drugBName}`,
      description: `${interaction.mechanism}. Effect: ${interaction.clinical_effect}`,
      drug_involved: `${drugAName} + ${drugBName}`,
      recommendation: interaction.management,
    });
  });

  // ── 9. CHA₂DS₂-VASc for AF patients ─────────────────────
  let chadsVascScore: number | undefined;
  let chadsVascRisk: string | undefined;
  let anticoagulationRecommended: boolean | undefined;

  if (hasAF || patient.scenario_tag === "POST_MI_AF") {
    const chads = calculateCHADSVASc(patient);
    chadsVascScore = chads.score;
    chadsVascRisk = chads.risk;
    anticoagulationRecommended = chads.anticoagulationRecommended;

    if (chads.anticoagulationRecommended) {
      const hasAnticoag =
        drugIds.includes("warfarin") ||
        drugIds.includes("rivaroxaban") ||
        drugIds.includes("apixaban");

      if (!hasAnticoag) {
        findings.push({
          id: "sf_chads_no_oac",
          type: "chads_vasc",
          severity: "warning",
          title: `⚠️ AF + CHA₂DS₂-VASc ${chads.score}: Anticoagulation Not Prescribed`,
          description: `Patient has Atrial Fibrillation with CHA₂DS₂-VASc score ${chads.score} (${chads.risk}). Oral anticoagulation is recommended but not currently prescribed.`,
          recommendation: `Start OAC: Apixaban 5mg BD (preferred — safest in CKD, ARISTOTLE trial) OR Rivaroxaban 20mg OD with dinner. If cost is barrier: Warfarin (₹38/month) with INR monitoring (target INR 2-3, monthly testing ₹200/test).`,
          guideline_reference: "CSI 2022: CHA₂DS₂-VASc-guided anticoagulation, IHRS guidelines",
        });
      }
    }
  }

  // ── 10. STEMI Emergency Protocol ─────────────────────────
  if (patient.scenario_tag === "ACUTE_STEMI") {
    findings.push({
      id: "sf_stemi_protocol",
      type: "stemi_protocol",
      severity: "alert",
      title: "🚨 STEMI ALERT: Immediate Reperfusion Required — Time Critical",
      description: `ST-elevation myocardial infarction confirmed. Door-to-balloon time target <90 minutes. Every minute = ~2g myocardium lost.`,
      recommendation:
        "MINUTE 0: Aspirin 300mg loading dose (chew) + Ticagrelor 180mg loading dose. MINUTE 5: Activate Cath Lab — Dr. Venkat ext 4455 + CCU 3322. Unfractionated heparin 5000 IU IV bolus. MINUTE 10: Primary PCI target. If PCI unavailable >120min: Tenecteplase weight-based dose (₹25-35K) + transfer. Blood bank: O-neg available.",
      guideline_reference: "CSI STEMI Guidelines 2022: Door-to-balloon <90 min",
    });
  }

  // ── 11. Rosuvastatin Renal Dose ──────────────────────────
  if (egfr !== undefined && egfr < 30 && drugIds.includes("rosuvastatin")) {
    findings.push({
      id: "sf_rosuvastatin_renal",
      type: "renal_dosing",
      severity: "warning",
      title: "⚠️ Rosuvastatin Dose Limit: eGFR <30",
      description: `eGFR ${egfr} mL/min. Maximum rosuvastatin dose is 10mg/day at eGFR <30 due to increased drug exposure.`,
      drug_involved: "Rosuvastatin",
      recommendation:
        "Reduce to rosuvastatin 10mg OD maximum. Alternatively switch to atorvastatin 40mg (NLEM listed, safer renal profile, ₹95/month).",
    });
  }

  // ── Determine Overall Risk ───────────────────────────────
  const hasCritical = findings.some(
    (f) => f.severity === "contraindication" || f.type === "stemi_protocol"
  );
  const hasWarnings = findings.some((f) => f.severity === "warning");

  let overallRisk: RiskLevel = "low";
  if (hasCritical) overallRisk = "critical";
  else if (findings.length >= 3) overallRisk = "high";
  else if (hasWarnings) overallRisk = "medium";

  return {
    patient_id: patient.id,
    chads_vasc_score: chadsVascScore,
    chads_vasc_risk: chadsVascRisk,
    anticoagulation_recommended: anticoagulationRecommended,
    findings,
    overall_risk: overallRisk,
    blocked_drugs: blockedDrugs,
  };
}
