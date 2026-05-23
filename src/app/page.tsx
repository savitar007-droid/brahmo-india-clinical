"use client";

import { useState, useEffect } from "react";
import type { Patient } from "@/types";
import type { DashboardTab } from "@/components/dashboard/TabNav";

import { PATIENTS } from "@/data/patients";
import { useAnalysis } from "@/hooks/useAnalysis";
import { runSafetyCheck } from "@/lib/safety-engine";

import { Header } from "@/components/dashboard/Header";
import { TabNav } from "@/components/dashboard/TabNav";
import { HospitalContacts } from "@/components/dashboard/HospitalContacts";
import { PatientCard } from "@/components/patient/PatientCard";
import { PatientDetail } from "@/components/patient/PatientDetail";
import { AnalysisPanel } from "@/components/analysis/AnalysisPanel";
import { SafetyPanel } from "@/components/safety/SafetyPanel";
import { ComparisonPanel } from "@/components/analysis/ComparisonPanel";
import { GuidelinesViewer } from "@/components/guidelines/GuidelinesViewer";
import { AnalysisLoading, LoadingSpinner } from "@/components/ui/LoadingSpinner";

import { AlertTriangle, RefreshCw, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BrahmoDashboard() {
  const [selectedPatient, setSelectedPatient] = useState<Patient>(PATIENTS[0]);
  const [activeTab, setActiveTab] = useState<DashboardTab>("safety");

  const {
    analysis,
    safety,
    comparison,
    isLoading,
    isLoadingComparison,
    error,
    analyze,
    fetchComparison,
    reset,
  } = useAnalysis();

  // Run safety check immediately on patient select (sync, no API)
  const [localSafety, setLocalSafety] = useState(() => runSafetyCheck(PATIENTS[0]));

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    reset();
    setLocalSafety(runSafetyCheck(patient));
    setActiveTab("safety");
  };

  const handleAnalyze = () => {
    analyze(selectedPatient, false);
    setActiveTab("analysis");
  };

  const handleFetchComparison = () => {
    if (!comparison) {
      fetchComparison(selectedPatient);
    }
    setActiveTab("compare");
  };

  const activeSafety = safety ?? localSafety;
  const hasCritical = activeSafety.findings.some(
    (f) => f.severity === "contraindication" || f.type === "stemi_protocol"
  );

  return (
    <div className="min-h-screen bg-clinical-bg bg-grid flex flex-col">
      <Header />

      <div className="flex-1 flex max-w-[1800px] mx-auto w-full">
        {/* ── LEFT: Patient Selector ── */}
        <aside className="w-72 xl:w-80 flex-shrink-0 border-r border-clinical-border flex flex-col h-[calc(100vh-53px)] sticky top-[53px]">
          <div className="px-4 py-3 border-b border-clinical-border">
            <h2 className="text-xs font-semibold text-clinical-dim uppercase tracking-widest">
              Patient Selector · {PATIENTS.length} Scenarios
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
            {PATIENTS.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                isSelected={selectedPatient.id === patient.id}
                onClick={() => handlePatientSelect(patient)}
              />
            ))}
          </div>
        </aside>

        {/* ── CENTER: Patient Detail + Analysis ── */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Critical Safety Banner */}
          {hasCritical && (
            <div className="border-b border-red-500/40 bg-red-500/10 px-6 py-2 flex items-center gap-3 animate-fade-in">
              <AlertTriangle className="h-4 w-4 text-red-400 flex-shrink-0 animate-pulse" />
              <p className="text-sm text-red-300 font-medium">
                {activeSafety.findings.filter((f) => f.severity === "contraindication" || f.type === "stemi_protocol").length} critical safety alert(s) detected for {selectedPatient.name}
              </p>
              <button
                onClick={() => setActiveTab("safety")}
                className="ml-auto text-xs text-red-400 border border-red-500/40 px-3 py-1 rounded-lg hover:bg-red-500/20 transition-colors"
              >
                View Safety Panel →
              </button>
            </div>
          )}

          <div className="flex flex-1 min-h-0">
            {/* Patient detail sidebar */}
            <div className="w-80 xl:w-96 flex-shrink-0 border-r border-clinical-border h-[calc(100vh-53px-${hasCritical ? '41px' : '0px'})] sticky top-[53px] overflow-hidden flex flex-col">
              <PatientDetail
                patient={selectedPatient}
                onAnalyze={handleAnalyze}
                isAnalyzing={isLoading}
              />
            </div>

            {/* Right panel: tabs + content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
              <TabNav
                active={activeTab}
                onChange={setActiveTab}
                safetyCritical={hasCritical}
                hasAnalysis={!!analysis}
              />

              <div className="flex-1 overflow-y-auto p-5">
                {/* Error state */}
                {error && (
                  <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 mb-4 flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-300">Analysis Error</p>
                      <p className="text-xs text-red-400/80 mt-1">{error}</p>
                      {error.includes("GEMINI_API_KEY") && (
                        <p className="text-xs text-amber-400 mt-2">
                          💡 Add GEMINI_API_KEY to your .env.local file and restart the server.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* ANALYSIS TAB */}
                {activeTab === "analysis" && (
                  <div className="animate-fade-in">
                    {isLoading ? (
                      <AnalysisLoading />
                    ) : analysis ? (
                      <AnalysisPanel analysis={analysis} />
                    ) : (
                      <EmptyAnalysis onAnalyze={handleAnalyze} patientName={selectedPatient.name} />
                    )}
                  </div>
                )}

                {/* SAFETY TAB */}
                {activeTab === "safety" && (
                  <div className="animate-fade-in">
                    <SafetyPanel safety={activeSafety} />
                  </div>
                )}

                {/* COMPARE TAB */}
                {activeTab === "compare" && (
                  <div className="animate-fade-in">
                    {isLoadingComparison ? (
                      <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <LoadingSpinner size="lg" />
                        <div className="text-center">
                          <p className="text-clinical-text font-medium">Running parallel comparison…</p>
                          <p className="text-clinical-dim text-sm mt-1">Generic AI vs India Option C — both generating simultaneously</p>
                        </div>
                      </div>
                    ) : comparison ? (
                      <ComparisonPanel comparison={comparison} />
                    ) : (
                      <EmptyComparison onFetch={handleFetchComparison} patientName={selectedPatient.name} isLoading={isLoadingComparison} />
                    )}
                  </div>
                )}

                {/* GUIDELINES TAB */}
                {activeTab === "guidelines" && (
                  <div className="animate-fade-in">
                    <GuidelinesViewer />
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* ── RIGHT: Hospital Contacts ── */}
        <aside className="hidden xl:flex w-72 flex-shrink-0 border-l border-clinical-border flex-col h-[calc(100vh-53px)] sticky top-[53px] overflow-y-auto p-4">
          <HospitalContacts />
        </aside>
      </div>
    </div>
  );
}

function EmptyAnalysis({ onAnalyze, patientName }: { onAnalyze: () => void; patientName: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="h-16 w-16 rounded-full bg-brahmo-500/10 border border-brahmo-500/20 flex items-center justify-center mb-4">
        <span className="text-3xl">🧠</span>
      </div>
      <h3 className="text-lg font-semibold text-clinical-text mb-2">Ready to Analyze</h3>
      <p className="text-sm text-clinical-dim mb-6 max-w-sm">
        Generate a comprehensive India-specific clinical analysis for <strong className="text-clinical-text">{patientName}</strong> using RSSDI, CSI, and MoHFW guidelines with ₹ pricing context.
      </p>
      <button
        onClick={onAnalyze}
        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brahmo-600 to-brahmo-500 text-white font-semibold text-sm hover:from-brahmo-500 hover:to-brahmo-400 transition-all shadow-lg shadow-brahmo-500/20"
      >
        Run BRAHMO Analysis
      </button>
    </div>
  );
}

function EmptyComparison({ onFetch, patientName, isLoading }: { onFetch: () => void; patientName: string; isLoading: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="h-16 w-16 rounded-full bg-india-saffron/10 border border-india-saffron/20 flex items-center justify-center mb-4">
        <Globe className="h-8 w-8 text-india-saffron" />
      </div>
      <h3 className="text-lg font-semibold text-clinical-text mb-2">Side-by-Side Comparison</h3>
      <p className="text-sm text-clinical-dim mb-2 max-w-sm">
        See how Generic AI (ADA/ACC-AHA) differs from India-specific BRAHMO guidance for <strong className="text-clinical-text">{patientName}</strong>.
      </p>
      <p className="text-xs text-clinical-dim mb-6 max-w-sm">
        Both responses are generated in parallel. Highlights pricing, guideline differences, and India-specific considerations.
      </p>
      <button
        onClick={onFetch}
        disabled={isLoading}
        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold text-sm hover:from-orange-500 hover:to-orange-400 transition-all shadow-lg shadow-orange-500/20 flex items-center gap-2"
      >
        <RefreshCw className={cn("h-4 w-4", isLoading && "animate-spin")} />
        Generate Comparison
      </button>
    </div>
  );
}
