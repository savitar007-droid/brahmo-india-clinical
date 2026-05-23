"use client";

import type { ClinicalAnalysis } from "@/types";
import { getPriorityColor, cn } from "@/lib/utils";
import {
  Brain, Pill, Activity, Heart, Calendar, BookOpen, MapPin, Shield,
  ChevronRight, IndianRupee, CheckCircle2, PlusCircle, MinusCircle, RefreshCw
} from "lucide-react";

interface AnalysisPanelProps {
  analysis: ClinicalAnalysis;
}

const PRIORITY_ICONS: Record<string, React.ReactNode> = {
  add: <PlusCircle className="h-3.5 w-3.5" />,
  continue: <CheckCircle2 className="h-3.5 w-3.5" />,
  modify: <RefreshCw className="h-3.5 w-3.5" />,
  stop: <MinusCircle className="h-3.5 w-3.5" />,
  consider: <ChevronRight className="h-3.5 w-3.5" />,
};

export function AnalysisPanel({ analysis }: AnalysisPanelProps) {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-brahmo-400" />
          <h3 className="text-base font-semibold text-clinical-text">BRAHMO Clinical Analysis</h3>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-clinical-dim">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          BRAHMO AI Engine
        </div>
      </div>

      {/* Diagnosis Summary */}
      <section className="rounded-xl border border-brahmo-500/30 bg-brahmo-500/5 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Brain className="h-4 w-4 text-brahmo-400" />
          <h4 className="text-xs font-semibold text-brahmo-400 uppercase tracking-wider">Diagnosis Summary</h4>
        </div>
        <p className="text-sm text-clinical-text leading-relaxed">{analysis.diagnosis_summary}</p>
      </section>

      {/* Risk Analysis */}
      <section className="rounded-xl border border-orange-500/30 bg-orange-500/5 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="h-4 w-4 text-orange-400" />
          <h4 className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Risk Analysis</h4>
        </div>
        <p className="text-sm text-clinical-text leading-relaxed">{analysis.risk_analysis}</p>
      </section>

      {/* Medication Recommendations */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Pill className="h-4 w-4 text-purple-400" />
          <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
            Medication Recommendations ({analysis.medication_recommendations?.length ?? 0})
          </h4>
        </div>
        <div className="space-y-3">
          {(analysis.medication_recommendations ?? []).map((med, i) => (
            <div key={i} className="rounded-xl border border-clinical-border bg-clinical-card/60 p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-clinical-text text-sm">{med.drug_generic}</span>
                    <span className={cn("text-xs px-2 py-0.5 rounded-full border flex items-center gap-1", getPriorityColor(med.priority))}>
                      {PRIORITY_ICONS[med.priority]} {med.priority?.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-brahmo-400 mt-0.5 font-mono">{med.dose}</p>
                </div>
              </div>

              {/* Brand options */}
              {med.brand_options?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {med.brand_options.map((b) => (
                    <span key={b} className="text-xs px-2 py-0.5 rounded border border-clinical-border bg-clinical-muted/50 text-clinical-dim">
                      {b}
                    </span>
                  ))}
                </div>
              )}

              {/* Rationale */}
              <p className="text-xs text-clinical-text leading-relaxed mb-2">{med.rationale}</p>

              {/* Affordability */}
              {med.affordability_note && (
                <div className="flex items-start gap-1.5 text-xs text-emerald-300 bg-emerald-500/10 rounded-lg px-2.5 py-2 border border-emerald-500/20">
                  <IndianRupee className="h-3 w-3 mt-0.5 flex-shrink-0" />
                  <span>{med.affordability_note}</span>
                </div>
              )}

              {/* Safety note */}
              {med.safety_note && (
                <div className="mt-2 flex items-start gap-1.5 text-xs text-amber-300 bg-amber-500/10 rounded-lg px-2.5 py-2 border border-amber-500/20">
                  <Shield className="h-3 w-3 mt-0.5 flex-shrink-0" />
                  <span>{med.safety_note}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Lifestyle Suggestions */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Heart className="h-4 w-4 text-emerald-400" />
          <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Lifestyle Suggestions</h4>
        </div>
        <div className="rounded-xl border border-clinical-border bg-clinical-card/40 p-3 space-y-2">
          {(analysis.lifestyle_suggestions ?? []).map((item, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <div className="h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-emerald-400 font-bold">{i + 1}</span>
              </div>
              <p className="text-sm text-clinical-text leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Follow-Up Plan */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="h-4 w-4 text-blue-400" />
          <h4 className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Follow-Up Plan</h4>
        </div>
        <div className="space-y-2">
          {(analysis.follow_up_plan ?? []).map((item, i) => (
            <div key={i} className="flex items-start gap-3 rounded-lg border border-clinical-border bg-clinical-card/40 p-3">
              <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2 py-1 flex-shrink-0">
                <p className="text-xs font-semibold text-blue-300 whitespace-nowrap">{item.timeframe}</p>
              </div>
              <div>
                <p className="text-sm text-clinical-text">{item.action}</p>
                {item.target && (
                  <p className="text-xs text-brahmo-400 mt-0.5">Target: {item.target}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* India-Specific Considerations */}
      <section className="rounded-xl border border-india-saffron/30 bg-orange-500/5 p-4">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="h-4 w-4 text-india-saffron" />
          <h4 className="text-xs font-semibold text-india-saffron uppercase tracking-wider">India-Specific Considerations</h4>
        </div>
        <p className="text-sm text-clinical-text leading-relaxed">{analysis.india_specific_considerations}</p>
      </section>

      {/* Guideline Adherence */}
      <section className="rounded-xl border border-clinical-border bg-clinical-card/30 p-4">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen className="h-4 w-4 text-clinical-dim" />
          <h4 className="text-xs font-semibold text-clinical-dim uppercase tracking-wider">Guideline Adherence</h4>
        </div>
        <p className="text-sm text-clinical-dim leading-relaxed">{analysis.guideline_adherence_notes}</p>
      </section>

      {/* Safety Notes */}
      {analysis.safety_notes && (
        <section className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-4 w-4 text-red-400" />
            <h4 className="text-xs font-semibold text-red-400 uppercase tracking-wider">Safety Resolution Notes</h4>
          </div>
          <p className="text-sm text-clinical-text leading-relaxed">{analysis.safety_notes}</p>
        </section>
      )}

      {/* Timestamp */}
      <p className="text-xs text-clinical-dim/50 text-center font-mono">
        Generated {new Date(analysis.generated_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
      </p>
    </div>
  );
}
