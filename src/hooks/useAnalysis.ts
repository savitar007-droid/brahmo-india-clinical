"use client";

import { useState, useCallback } from "react";
import type {
  Patient,
  ClinicalAnalysis,
  SafetyCheckResult,
  ComparisonResult,
} from "@/types";
import { runSafetyCheck } from "@/lib/safety-engine";

interface AnalysisState {
  analysis: ClinicalAnalysis | null;
  safety: SafetyCheckResult | null;
  comparison: ComparisonResult | null;
  isLoading: boolean;
  isLoadingComparison: boolean;
  error: string | null;
}

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>({
    analysis: null,
    safety: null,
    comparison: null,
    isLoading: false,
    isLoadingComparison: false,
    error: null,
  });

  // Run safety check synchronously (no API call needed)
  const runLocalSafetyCheck = useCallback((patient: Patient): SafetyCheckResult => {
    return runSafetyCheck(patient);
  }, []);

  // Full AI analysis
  const analyze = useCallback(async (patient: Patient, includeComparison = false) => {
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
      analysis: null,
      comparison: null,
    }));

    // Run safety check immediately (sync)
    const localSafety = runSafetyCheck(patient);
    setState((prev) => ({ ...prev, safety: localSafety }));

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patient, include_comparison: includeComparison }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error ?? "Analysis failed");
      }

      setState((prev) => ({
        ...prev,
        analysis: data.analysis ?? null,
        safety: data.safety ?? localSafety,
        comparison: data.comparison ?? null,
        isLoading: false,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : "Unknown error occurred",
      }));
    }
  }, []);

  // Standalone comparison (cheaper, parallel)
  const fetchComparison = useCallback(async (patient: Patient) => {
    setState((prev) => ({ ...prev, isLoadingComparison: true }));
    try {
      const response = await fetch("/api/compare-generic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patient }),
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.error);
      setState((prev) => ({
        ...prev,
        comparison: data.comparison,
        isLoadingComparison: false,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isLoadingComparison: false,
        error: err instanceof Error ? err.message : "Comparison failed",
      }));
    }
  }, []);

  const reset = useCallback(() => {
    setState({
      analysis: null,
      safety: null,
      comparison: null,
      isLoading: false,
      isLoadingComparison: false,
      error: null,
    });
  }, []);

  return {
    ...state,
    analyze,
    fetchComparison,
    runLocalSafetyCheck,
    reset,
  };
}
