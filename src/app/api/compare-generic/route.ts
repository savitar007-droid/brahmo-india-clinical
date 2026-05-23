// ============================================================
// BRAHMO India Clinical AI - /api/compare-generic
// Side-by-side generic vs India-specific comparison
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import type { Patient, ComparisonResult } from "@/types";
import { callAI } from "@/lib/ai-engine";
import {
  buildPromptContext,
  buildIndiaSystemPrompt,
  buildGenericSystemPrompt,
  composeIndiaClinicalPrompt,
  composeGenericPrompt,
} from "@/lib/prompt-builder";
import { runSafetyCheck } from "@/lib/safety-engine";

export async function POST(req: NextRequest) {
  try {
    const { patient }: { patient: Patient } = await req.json();

    if (!patient) {
      return NextResponse.json({ success: false, error: "Patient required" }, { status: 400 });
    }

    const safetyResult = runSafetyCheck(patient);
    const promptContext = buildPromptContext(patient);

    // Run both in parallel for speed
    const [genericResult, indiaResult] = await Promise.all([
      callAI({
        system: buildGenericSystemPrompt(),
        prompt: composeGenericPrompt(patient) + "\n\nRespond in plain text (no JSON). 3-4 paragraphs.",
        maxTokens: 1000,
      }),
      callAI({
        system: buildIndiaSystemPrompt(),
        prompt:
          composeIndiaClinicalPrompt(promptContext) +
          "\n\nRespond in plain text summary (no JSON). 4-5 paragraphs covering diagnosis, medications with ₹ pricing, lifestyle, and follow-up.",
        maxTokens: 1200,
      }),
    ]);

    const comparison: ComparisonResult = {
      patient_id: patient.id,
      generic_response: genericResult.content,
      india_option_c_response: indiaResult.content,
      key_differences: [
        "Guideline source: ADA/ACC-AHA/ESC (Generic) vs RSSDI/CSI/MoHFW (India)",
        "Pricing: No cost context (Generic) vs ₹ MRP + NLEM/PM-JAY coverage (India)",
        "Drug choice: International brands (Generic) vs Indian generics + Jan Aushadhi (India)",
        `Safety alerts: ${safetyResult.findings.length} pre-computed check(s) injected into India prompt`,
        "Occupational risk: Not addressed (Generic) vs India-specific driver/worker context",
        "Lifestyle: Generic advice (Generic) vs South Indian diet + yoga + cultural context (India)",
      ],
    };

    return NextResponse.json({
      success: true,
      comparison,
      safety_summary: {
        total_findings: safetyResult.findings.length,
        blocked_drugs: safetyResult.blocked_drugs,
        overall_risk: safetyResult.overall_risk,
      },
    });
  } catch (error) {
    console.error("Compare API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Comparison failed",
      },
      { status: 500 }
    );
  }
}
