"use client";

import type { SafetyCheckResult, SafetyFinding } from "@/types";
import { getRiskBadge, getSeverityColor, cn } from "@/lib/utils";
import { Shield, AlertTriangle, XCircle, Zap } from "lucide-react";

interface SafetyPanelProps {
  safety: SafetyCheckResult;
}

function FindingCard({ finding }: { finding: SafetyFinding }) {
  const isContradiction = finding.severity === "contraindication";
  const isAlert = finding.type === "stemi_protocol";

  return (
    <div className={cn(
      "rounded-xl border p-4 transition-all",
      getSeverityColor(finding.severity),
      isContradiction && "ring-1 ring-red-500/30"
    )}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex-shrink-0">
          {isContradiction || isAlert ? (
            <XCircle className="h-4 w-4 text-red-400" />
          ) : (
            <AlertTriangle className="h-4 w-4 text-amber-400" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className={cn(
            "font-semibold text-sm leading-tight mb-1",
            isContradiction ? "text-red-300" : isAlert ? "text-red-300" : "text-amber-300"
          )}>
            {finding.title}
          </p>
          <p className="text-xs text-clinical-dim leading-relaxed mb-2">{finding.description}</p>
          <div className="rounded-lg bg-clinical-bg/50 border border-clinical-border/50 p-2.5">
            <p className="text-xs font-medium text-emerald-400 mb-0.5 flex items-center gap-1">
              <Zap className="h-3 w-3" /> Recommended Action
            </p>
            <p className="text-xs text-clinical-text leading-relaxed">{finding.recommendation}</p>
          </div>
          {finding.guideline_reference && (
            <p className="text-xs text-brahmo-400/70 mt-1.5 font-mono">
              📚 {finding.guideline_reference}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function SafetyPanel({ safety }: SafetyPanelProps) {
  const contraindications = safety.findings.filter((f) => f.severity === "contraindication" || f.type === "stemi_protocol");
  const warnings = safety.findings.filter((f) => f.severity === "warning" && f.type !== "stemi_protocol");

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-brahmo-400" />
          <h3 className="text-base font-semibold text-clinical-text">Safety Engine Results</h3>
        </div>
        <span className={cn("text-xs px-3 py-1 rounded-full border font-semibold", getRiskBadge(safety.overall_risk))}>
          {safety.overall_risk.toUpperCase()} RISK
        </span>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center">
          <p className="text-2xl font-bold text-red-400">{contraindications.length}</p>
          <p className="text-xs text-red-300/70 mt-0.5">Contraindications</p>
        </div>
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-center">
          <p className="text-2xl font-bold text-amber-400">{warnings.length}</p>
          <p className="text-xs text-amber-300/70 mt-0.5">Warnings</p>
        </div>
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center">
          <p className="text-2xl font-bold text-red-400">{safety.blocked_drugs.length}</p>
          <p className="text-xs text-red-300/70 mt-0.5">Drugs Blocked</p>
        </div>
      </div>

      {/* CHA₂DS₂-VASc */}
      {safety.chads_vasc_score !== undefined && (
        <div className="rounded-xl border border-brahmo-500/30 bg-brahmo-500/10 p-4">
          <p className="text-xs font-semibold text-brahmo-400 mb-2 uppercase tracking-wider">
            CHA₂DS₂-VASc Score
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center h-14 w-14 rounded-full border-2 border-brahmo-500 bg-brahmo-500/20">
              <span className="text-2xl font-bold text-brahmo-300">{safety.chads_vasc_score}</span>
            </div>
            <div>
              <p className="text-sm text-clinical-text font-medium">{safety.chads_vasc_risk}</p>
              {safety.anticoagulation_recommended && (
                <p className="text-xs text-amber-400 mt-1 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> Anticoagulation recommended
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Blocked Drugs */}
      {safety.blocked_drugs.length > 0 && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-3">
          <p className="text-xs font-semibold text-red-400 mb-2 flex items-center gap-1.5 uppercase tracking-wider">
            <XCircle className="h-3.5 w-3.5" /> Blocked Drugs (Contraindicated)
          </p>
          <div className="flex flex-wrap gap-2">
            {safety.blocked_drugs.map((drug) => (
              <span key={drug} className="text-xs px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 font-medium capitalize">
                🚫 {drug}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Contraindications first */}
      {contraindications.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-semibold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
            <XCircle className="h-3.5 w-3.5" /> Critical Contraindications
          </p>
          {contraindications.map((f) => <FindingCard key={f.id} finding={f} />)}
        </div>
      )}

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" /> Clinical Warnings
          </p>
          {warnings.map((f) => <FindingCard key={f.id} finding={f} />)}
        </div>
      )}

      {/* No findings */}
      {safety.findings.length === 0 && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5 text-center">
          <Shield className="h-8 w-8 text-emerald-400 mx-auto mb-2" />
          <p className="text-sm font-medium text-emerald-300">No critical safety alerts</p>
          <p className="text-xs text-clinical-dim mt-1">All safety checks passed for current medications</p>
        </div>
      )}
    </div>
  );
}
