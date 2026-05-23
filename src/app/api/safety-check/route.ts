// ============================================================
// BRAHMO India Clinical AI - /api/safety-check
// Standalone safety engine endpoint
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import type { SafetyCheckRequest, SafetyCheckResult } from "@/types";
import { runSafetyCheck } from "@/lib/safety-engine";

export async function POST(req: NextRequest) {
  try {
    const body: SafetyCheckRequest = await req.json();
    const { patient } = body;

    if (!patient) {
      return NextResponse.json({ success: false, error: "Patient required" }, { status: 400 });
    }

    const result: SafetyCheckResult = runSafetyCheck(patient);

    return NextResponse.json({
      success: true,
      safety: result,
    });
  } catch (error) {
    console.error("Safety check API error:", error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Safety check failed" },
      { status: 500 }
    );
  }
}
