"use client";

import type { Patient } from "@/types";
import { getRiskBadge, getRiskDot, cn } from "@/lib/utils";
import { Activity, User, FlaskConical } from "lucide-react";

interface PatientCardProps {
  patient: Patient;
  isSelected: boolean;
  onClick: () => void;
}

const CONDITION_COLORS: Record<string, string> = {
  diabetes: "from-blue-500/20 to-transparent border-blue-500/30",
  cardiovascular: "from-red-500/20 to-transparent border-red-500/30",
  both: "from-purple-500/20 to-transparent border-purple-500/30",
};

const CONDITION_LABEL: Record<string, string> = {
  diabetes: "Diabetes",
  cardiovascular: "Cardiology",
  both: "Overlap",
};

export function PatientCard({ patient, isSelected, onClick }: PatientCardProps) {
  const condColor = CONDITION_COLORS[patient.condition_category];
  const bmi = (patient.vitals.weight_kg / Math.pow(patient.vitals.height_cm / 100, 2)).toFixed(1);

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left rounded-xl border bg-gradient-to-b transition-all duration-200 p-4 group",
        condColor,
        isSelected
          ? "border-brahmo-500 ring-2 ring-brahmo-500/30 shadow-lg shadow-brahmo-500/10"
          : "hover:border-brahmo-500/50 hover:shadow-md hover:shadow-brahmo-500/5"
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl leading-none">{patient.icon}</span>
          <div>
            <p className="font-semibold text-clinical-text text-sm leading-tight">{patient.name}</p>
            <p className="text-clinical-dim text-xs">{patient.age}y · {patient.gender}</p>
          </div>
        </div>
        <span className={cn("text-xs px-2 py-0.5 rounded-full border font-medium", getRiskBadge(patient.risk_level))}>
          {patient.risk_level.toUpperCase()}
        </span>
      </div>

      {/* Scenario tag */}
      <div className="mb-3">
        <span className="text-xs font-mono text-brahmo-400 bg-brahmo-500/10 px-2 py-0.5 rounded border border-brahmo-500/20">
          {patient.scenario_label}
        </span>
      </div>

      {/* Chief complaint */}
      <p className="text-xs text-clinical-dim leading-relaxed line-clamp-2 mb-3">
        {patient.chief_complaint}
      </p>

      {/* Key vitals row */}
      <div className="grid grid-cols-3 gap-1.5 mb-3">
        {patient.labs.hba1c && (
          <div className="rounded-lg bg-clinical-bg/60 p-1.5 text-center">
            <p className="text-xs text-clinical-dim">HbA1c</p>
            <p className={cn("text-sm font-bold", patient.labs.hba1c > 9 ? "text-red-400" : patient.labs.hba1c > 7.5 ? "text-amber-400" : "text-emerald-400")}>
              {patient.labs.hba1c}%
            </p>
          </div>
        )}
        {patient.labs.egfr && (
          <div className="rounded-lg bg-clinical-bg/60 p-1.5 text-center">
            <p className="text-xs text-clinical-dim">eGFR</p>
            <p className={cn("text-sm font-bold", patient.labs.egfr < 30 ? "text-red-400" : patient.labs.egfr < 60 ? "text-amber-400" : "text-emerald-400")}>
              {patient.labs.egfr}
            </p>
          </div>
        )}
        {patient.labs.troponin && (
          <div className="rounded-lg bg-clinical-bg/60 p-1.5 text-center">
            <p className="text-xs text-clinical-dim">TropI</p>
            <p className="text-sm font-bold text-red-400">{patient.labs.troponin}</p>
          </div>
        )}
        {patient.labs.bnp && (
          <div className="rounded-lg bg-clinical-bg/60 p-1.5 text-center">
            <p className="text-xs text-clinical-dim">BNP</p>
            <p className="text-sm font-bold text-red-400">{patient.labs.bnp}</p>
          </div>
        )}
        <div className="rounded-lg bg-clinical-bg/60 p-1.5 text-center">
          <p className="text-xs text-clinical-dim">BP</p>
          <p className={cn("text-sm font-bold", patient.vitals.bp_systolic >= 140 ? "text-amber-400" : "text-clinical-text")}>
            {patient.vitals.bp_systolic}/{patient.vitals.bp_diastolic}
          </p>
        </div>
        <div className="rounded-lg bg-clinical-bg/60 p-1.5 text-center">
          <p className="text-xs text-clinical-dim">BMI</p>
          <p className="text-sm font-bold text-clinical-text">{bmi}</p>
        </div>
      </div>

      {/* Condition + comorbidities */}
      <div className="flex flex-wrap gap-1">
        <span className={cn(
          "text-xs px-1.5 py-0.5 rounded border",
          patient.condition_category === "both" ? "text-purple-300 bg-purple-500/10 border-purple-500/30" :
          patient.condition_category === "diabetes" ? "text-blue-300 bg-blue-500/10 border-blue-500/30" :
          "text-red-300 bg-red-500/10 border-red-500/30"
        )}>
          {CONDITION_LABEL[patient.condition_category]}
        </span>
        {patient.comorbidities.slice(0, 2).map((c) => (
          <span key={c} className="text-xs px-1.5 py-0.5 rounded border text-clinical-dim bg-clinical-muted/50 border-clinical-border">
            {c.length > 15 ? c.slice(0, 15) + "…" : c}
          </span>
        ))}
        {patient.comorbidities.length > 2 && (
          <span className="text-xs px-1.5 py-0.5 text-clinical-dim">+{patient.comorbidities.length - 2}</span>
        )}
      </div>

      {/* Selected indicator */}
      {isSelected && (
        <div className="mt-3 pt-3 border-t border-brahmo-500/20 flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-brahmo-400 animate-pulse" />
          <span className="text-xs text-brahmo-400 font-medium">Selected for analysis</span>
        </div>
      )}
    </button>
  );
}
