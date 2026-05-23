// ============================================================
// BRAHMO India Clinical AI - /api/generate-prompt
// Returns assembled RAG prompt for debugging/transparency
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import type { Patient } from "@/types";
import {
  buildPromptContext,
  buildIndiaSystemPrompt,
  composeIndiaClinicalPrompt,
} from "@/lib/prompt-builder";
import { runSafetyCheck } from "@/lib/safety-engine";

export async function POST(req: NextRequest) {
  try {
    const { patient }: { patient: Patient } = await req.json();

    if (!patient) {
      return NextResponse.json({ success: false, error: "Patient required" }, { status: 400 });
    }

    const context = buildPromptContext(patient);
    const safetyResult = runSafetyCheck(patient);
    const systemPrompt = buildIndiaSystemPrompt();
    const userPrompt = composeIndiaClinicalPrompt(context);

    return NextResponse.json({
      success: true,
      system_prompt: systemPrompt,
      user_prompt: userPrompt,
      context_summary: {
        guidelines_injected: context.guidelines.length,
        drugs_retrieved: context.relevant_drugs.length,
        interactions_found: context.interactions.length,
        safety_findings: context.safety_findings.length,
        hospital_contacts: context.hospital_contacts.length,
        total_prompt_chars: userPrompt.length,
      },
      safety_findings: safetyResult.findings,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Prompt generation failed",
      },
      { status: 500 }
    );
  }
}
