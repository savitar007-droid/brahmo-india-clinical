"use client";

import type { Patient } from "@/types";
import { getRiskBadge, cn, getBMI, getBMICategory } from "@/lib/utils";
import {
  Activity, User, FlaskConical, Pill, MapPin, AlertTriangle, Heart, Microscope
} from "lucide-react";

interface PatientDetailProps {
  patient: Patient;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

function LabValue({ label, value, unit, status }: {
  label: string; value: number | string | undefined; unit?: string; status?: "normal" | "warning" | "critical";
}) {
  if (value === undefined) return null;
  const colors = {
    normal: "text-emerald-400",
    warning: "text-amber-400",
    critical: "text-red-400",
  };
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-clinical-border/50 last:border-0">
      <span className="text-xs text-clinical-dim">{label}</span>
      <span className={cn("text-xs font-semibold font-mono", status ? colors[status] : "text-clinical-text")}>
        {value}{unit && <span className="text-clinical-dim ml-0.5 font-normal">{unit}</span>}
      </span>
    </div>
  );
}

export function PatientDetail({ patient, onAnalyze, isAnalyzing }: PatientDetailProps) {
  const bmi = getBMI(patient.vitals.weight_kg, patient.vitals.height_cm);
  const bmiCat = getBMICategory(bmi);

  const getHbA1cStatus = (v?: number) => !v ? undefined : v > 9 ? "critical" : v > 7.5 ? "warning" : "normal";
  const getEGFRStatus = (v?: number) => !v ? undefined : v < 30 ? "critical" : v < 60 ? "warning" : "normal";
  const getKStatus = (v?: number) => !v ? undefined : v > 5.5 ? "critical" : v > 5.0 ? "warning" : "normal";
  const getBPStatus = (s: number) => s >= 160 ? "critical" : s >= 140 ? "warning" : "normal";

  return (
    <div className="h-full flex flex-col">
      {/* Patient Header */}
      <div className="p-5 border-b border-clinical-border bg-gradient-to-r from-brahmo-950/50 to-transparent">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{patient.icon}</span>
            <div>
              <h2 className="text-xl font-bold text-clinical-text">{patient.name}</h2>
              <p className="text-clinical-dim text-sm">{patient.age} years · {patient.gender} · {patient.scenario_label}</p>
            </div>
          </div>
          <span className={cn("text-sm px-3 py-1 rounded-full border font-semibold", getRiskBadge(patient.risk_level))}>
            {patient.risk_level.toUpperCase()} RISK
          </span>
        </div>

        {/* Chief Complaint */}
        <div className="rounded-lg border border-brahmo-500/30 bg-brahmo-500/5 p-3">
          <p className="text-xs font-semibold text-brahmo-400 mb-1 flex items-center gap-1.5">
            <Activity className="h-3 w-3" /> CHIEF COMPLAINT
          </p>
          <p className="text-sm text-clinical-text leading-relaxed">{patient.chief_complaint}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Vitals */}
        <section>
          <h3 className="text-xs font-semibold text-clinical-dim uppercase tracking-widest mb-2 flex items-center gap-2">
            <Heart className="h-3 w-3 text-red-400" /> Vitals
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Blood Pressure", value: `${patient.vitals.bp_systolic}/${patient.vitals.bp_diastolic}`, unit: "mmHg", status: getBPStatus(patient.vitals.bp_systolic) },
              { label: "Heart Rate", value: patient.vitals.heart_rate, unit: "bpm", status: patient.vitals.heart_rate > 100 ? "warning" : "normal" },
              { label: "SpO₂", value: patient.vitals.spo2, unit: "%", status: patient.vitals.spo2 !== undefined ? (patient.vitals.spo2 < 94 ? "critical" : "normal") : undefined },
              { label: "BMI", value: `${bmi} (${bmiCat})`, status: bmi > 27.5 ? "warning" : "normal" },
              { label: "Weight", value: patient.vitals.weight_kg, unit: "kg", status: "normal" },
            ].map((v) => (
              <div key={v.label} className="rounded-lg bg-clinical-muted/30 p-2.5 flex items-center justify-between">
                <span className="text-xs text-clinical-dim">{v.label}</span>
                <span className={cn("text-xs font-bold font-mono",
                  v.status === "critical" ? "text-red-400" :
                  v.status === "warning" ? "text-amber-400" : "text-clinical-text"
                )}>
                  {v.value}{v.unit && <span className="text-clinical-dim font-normal text-xs ml-0.5">{v.unit}</span>}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Labs */}
        <section>
          <h3 className="text-xs font-semibold text-clinical-dim uppercase tracking-widest mb-2 flex items-center gap-2">
            <Microscope className="h-3 w-3 text-blue-400" /> Laboratory
          </h3>
          <div className="rounded-xl border border-clinical-border bg-clinical-card/50 p-3">
            <LabValue label="HbA1c" value={patient.labs.hba1c} unit="%" status={getHbA1cStatus(patient.labs.hba1c)} />
            <LabValue label="Fasting Glucose" value={patient.labs.fasting_glucose} unit="mg/dL" status={patient.labs.fasting_glucose !== undefined ? (patient.labs.fasting_glucose > 200 ? "critical" : patient.labs.fasting_glucose > 126 ? "warning" : "normal") : undefined} />
            <LabValue label="eGFR" value={patient.labs.egfr} unit="mL/min" status={getEGFRStatus(patient.labs.egfr)} />
            <LabValue label="Creatinine" value={patient.labs.creatinine} unit="mg/dL" status={patient.labs.creatinine !== undefined ? (patient.labs.creatinine > 2 ? "critical" : patient.labs.creatinine > 1.3 ? "warning" : "normal") : undefined} />
            <LabValue label="Potassium" value={patient.labs.potassium} unit="mEq/L" status={getKStatus(patient.labs.potassium)} />
            <LabValue label="LDL" value={patient.labs.ldl} unit="mg/dL" status={patient.labs.ldl !== undefined ? (patient.labs.ldl > 160 ? "critical" : patient.labs.ldl > 100 ? "warning" : "normal") : undefined} />
            <LabValue label="Troponin-I" value={patient.labs.troponin} unit="ng/mL" status={patient.labs.troponin ? "critical" : undefined} />
            <LabValue label="BNP" value={patient.labs.bnp} unit="pg/mL" status={patient.labs.bnp !== undefined ? (patient.labs.bnp > 400 ? "critical" : "warning") : undefined} />
            <LabValue label="INR" value={patient.labs.inr} status={patient.labs.inr !== undefined ? (patient.labs.inr > 3 ? "critical" : "normal") : undefined} />
            <LabValue label="Urine ACR" value={patient.labs.urine_acr} unit="mg/g" status={patient.labs.urine_acr !== undefined ? (patient.labs.urine_acr > 300 ? "critical" : patient.labs.urine_acr > 30 ? "warning" : "normal") : undefined} />
          </div>
        </section>

        {/* Current Medications */}
        <section>
          <h3 className="text-xs font-semibold text-clinical-dim uppercase tracking-widest mb-2 flex items-center gap-2">
            <Pill className="h-3 w-3 text-purple-400" /> Current Medications
          </h3>
          <div className="space-y-1.5">
            {patient.current_medications.map((med) => (
              <div key={med} className="flex items-center gap-2 rounded-lg border border-clinical-border bg-clinical-card/40 px-3 py-2">
                <div className="h-1.5 w-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                <span className="text-sm text-clinical-text">{med}</span>
              </div>
            ))}
          </div>
        </section>

        {/* History & Comorbidities */}
        <section>
          <h3 className="text-xs font-semibold text-clinical-dim uppercase tracking-widest mb-2 flex items-center gap-2">
            <FlaskConical className="h-3 w-3 text-amber-400" /> History & Comorbidities
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[...patient.comorbidities, ...patient.history].map((item) => (
              <span key={item} className="text-xs px-2.5 py-1 rounded-full border border-clinical-border bg-clinical-muted/40 text-clinical-dim">
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Social Context */}
        <section>
          <h3 className="text-xs font-semibold text-clinical-dim uppercase tracking-widest mb-2 flex items-center gap-2">
            <MapPin className="h-3 w-3 text-india-saffron" /> Social & Insurance Context
          </h3>
          <div className="rounded-lg border border-india-saffron/20 bg-orange-500/5 p-3">
            <p className="text-sm text-clinical-text leading-relaxed">{patient.social_context}</p>
          </div>
        </section>
      </div>

      {/* Analyze Button */}
      <div className="p-4 border-t border-clinical-border">
        <button
          onClick={onAnalyze}
          disabled={isAnalyzing}
          className={cn(
            "w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2",
            isAnalyzing
              ? "bg-brahmo-900 text-brahmo-400 cursor-not-allowed"
              : "bg-gradient-to-r from-brahmo-600 to-brahmo-500 text-white hover:from-brahmo-500 hover:to-brahmo-400 shadow-lg shadow-brahmo-500/20 hover:shadow-brahmo-500/30"
          )}
        >
          {isAnalyzing ? (
            <>
              <div className="h-4 w-4 rounded-full border-2 border-brahmo-400 border-t-transparent animate-spin" />
              Generating India-Specific Analysis…
            </>
          ) : (
            <>
              <Activity className="h-4 w-4" />
              Run BRAHMO Clinical Analysis
            </>
          )}
        </button>
      </div>
    </div>
  );
}
