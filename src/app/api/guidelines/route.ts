// ============================================================
// BRAHMO India Clinical AI - /api/guidelines
// Indian guideline retrieval endpoint
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import type { GuidelinesRequest, GuidelinesResponse } from "@/types";
import { getGuidelinesByCondition, getGuidelinesByTags } from "@/data/guidelines";

export async function POST(req: NextRequest) {
  try {
    const body: GuidelinesRequest = await req.json();
    const { condition_category, tags } = body;

    let guidelines = getGuidelinesByCondition(condition_category);

    if (tags && tags.length > 0) {
      guidelines = getGuidelinesByTags(tags);
    }

    return NextResponse.json<GuidelinesResponse>({
      success: true,
      guidelines,
    });
  } catch (error) {
    return NextResponse.json<GuidelinesResponse>(
      { success: false, error: error instanceof Error ? error.message : "Failed to fetch guidelines" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") ?? "both";
  const source = searchParams.get("source");

  let guidelines = getGuidelinesByCondition(category);

  if (source) {
    guidelines = guidelines.filter((g) => g.source === source);
  }

  return NextResponse.json<GuidelinesResponse>({
    success: true,
    guidelines,
  });
}
