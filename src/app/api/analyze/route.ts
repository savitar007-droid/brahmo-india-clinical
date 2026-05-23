// ============================================================
// BRAHMO India Clinical AI - /api/analyze
// Main clinical analysis endpoint with full RAG injection
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import type { AnalyzeRequest, AnalyzeResponse, ClinicalAnalysis } from "@/types";
import { callAI, callAIJSON } from "@/lib/ai-engine";
import { runSafetyCheck } from "@/lib/safety-engine";
import {
  buildPromptContext,
  buildIndiaSystemPrompt,
  buildGenericSystemPrompt,
  composeIndiaClinicalPrompt,
  composeGenericPrompt,
} from "@/lib/prompt-builder";

export async function POST(req: NextRequest) {
  try {
    const body: AnalyzeRequest = await req.json();
    const { patient, include_comparison = false } = body;

    if (!patient) {
      return NextResponse.json<AnalyzeResponse>(
        { success: false, error: "Patient data is required" },
        { status: 400 }
      );
    }

    // ── Step 1: Run safety engine (synchronous, no AI needed) ──
    const safetyResult = runSafetyCheck(patient);

    // ── Step 2: Build RAG prompt context ──────────────────────
    const promptContext = buildPromptContext(patient);

    // ── Step 3: Call AI with full India RAG context ───────────
    const indiaPrompt = composeIndiaClinicalPrompt(promptContext);
    const indiaSystemPrompt = buildIndiaSystemPrompt();

    const analysisRaw = await callAIJSON<{
      diagnosis_summary: string;
      risk_analysis: string;
      medication_recommendations: ClinicalAnalysis["medication_recommendations"];
      lifestyle_suggestions: string[];
      follow_up_plan: ClinicalAnalysis["follow_up_plan"];
      guideline_adherence_notes: string;
      india_specific_considerations: string;
      safety_notes: string;
    }>({
      system: indiaSystemPrompt,
      prompt: indiaPrompt,
      maxTokens: 4096,
    });

    const analysis: ClinicalAnalysis = {
      patient_id: patient.id,
      generated_at: new Date().toISOString(),
      model_used: "gemini-2.0-flash",
      ...analysisRaw,
    };

    // ── Step 4: Optional generic comparison ───────────────────
    let comparison = undefined;
    if (include_comparison) {
      const genericPrompt = composeGenericPrompt(patient);
      const genericResult = await callAI({
        system: buildGenericSystemPrompt(),
        prompt: genericPrompt,
        maxTokens: 1500,
      });

      comparison = {
        patient_id: patient.id,
        generic_response: genericResult.content,
        india_option_c_response: `
**India-Specific Analysis (BRAHMO):**

**Diagnosis:** ${analysis.diagnosis_summary}

**Key India Differences:**
${analysis.india_specific_considerations}

**Safety Alerts:** ${safetyResult.findings.length} finding(s) detected
${safetyResult.findings.map((f) => `• ${f.title}`).join("\n")}

**Affordability-First Prescribing:**
${analysis.medication_recommendations
  .slice(0, 3)
  .map((m) => `• ${m.drug_generic} (${m.brand_options?.[0] ?? ""}) — ${m.affordability_note}`)
  .join("\n")}
        `.trim(),
        key_differences: [
          "Indian guideline sources (RSSDI, CSI) vs international (ADA, ACC/AHA)",
          "₹ pricing and NLEM/PM-JAY affordability context vs no cost data",
          "India-specific occupational and dietary lifestyle advice",
          "Teneligliptin (India-developed) and regional brand recommendations",
          `${safetyResult.findings.length} pre-computed safety check(s) injected into prompt`,
        ],
      };
    }

    return NextResponse.json<AnalyzeResponse>({
      success: true,
      analysis,
      safety: safetyResult,
      comparison,
    });
  } catch (error) {
    console.error("Analyze API error:", error);
    return NextResponse.json<AnalyzeResponse>(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Internal server error during analysis",
      },
      { status: 500 }
    );
  }
}
