"use client";

import { useState } from "react";
import type { IndianGuideline } from "@/types";
import { INDIAN_GUIDELINES } from "@/data/guidelines";
import { getSourceColor, cn } from "@/lib/utils";
import { BookOpen, Filter } from "lucide-react";

const SOURCES = ["All", "RSSDI", "CSI", "MoHFW", "ICMR"] as const;
const EVIDENCE_COLORS: Record<string, string> = {
  A: "text-emerald-300 bg-emerald-500/20 border-emerald-500/40",
  B: "text-blue-300 bg-blue-500/20 border-blue-500/40",
  C: "text-gray-300 bg-gray-500/20 border-gray-500/40",
};

export function GuidelinesViewer() {
  const [activeSource, setActiveSource] = useState<string>("All");
  const [activeCondition, setActiveCondition] = useState<string>("all");

  const filtered = INDIAN_GUIDELINES.filter((g) => {
    const srcMatch = activeSource === "All" || g.source === activeSource;
    const condMatch = activeCondition === "all" || g.condition_category === activeCondition || g.condition_category === "both";
    return srcMatch && condMatch;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <BookOpen className="h-5 w-5 text-brahmo-400" />
        <h3 className="text-base font-semibold text-clinical-text">Indian Guideline Sources</h3>
        <span className="text-xs text-clinical-dim bg-clinical-muted/50 border border-clinical-border px-2 py-0.5 rounded ml-auto">
          {filtered.length} guidelines
        </span>
      </div>

      {/* Source Filter */}
      <div className="flex gap-2 flex-wrap">
        {SOURCES.map((src) => (
          <button
            key={src}
            onClick={() => setActiveSource(src)}
            className={cn(
              "text-xs px-3 py-1.5 rounded-lg border transition-all",
              activeSource === src
                ? "bg-brahmo-500 border-brahmo-500 text-white"
                : "border-clinical-border text-clinical-dim hover:border-brahmo-500/50"
            )}
          >
            {src}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          {["all", "diabetes", "cardiovascular", "both"].map((cond) => (
            <button
              key={cond}
              onClick={() => setActiveCondition(cond)}
              className={cn(
                "text-xs px-2.5 py-1.5 rounded-lg border transition-all capitalize",
                activeCondition === cond
                  ? "bg-brahmo-600 border-brahmo-500 text-white"
                  : "border-clinical-border text-clinical-dim hover:border-brahmo-500/50"
              )}
            >
              {cond}
            </button>
          ))}
        </div>
      </div>

      {/* Guidelines List */}
      <div className="space-y-3">
        {filtered.map((g) => (
          <GuidelineCard key={g.id} guideline={g} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-clinical-dim text-sm">No guidelines match current filters</div>
        )}
      </div>
    </div>
  );
}

function GuidelineCard({ guideline }: { guideline: IndianGuideline }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="rounded-xl border border-clinical-border bg-clinical-card/50 p-4 cursor-pointer hover:border-brahmo-500/40 transition-all"
    >
      <div className="flex items-start gap-3">
        <div className="flex flex-col gap-1.5 flex-shrink-0">
          <span className={cn("text-xs px-2 py-0.5 rounded border font-semibold text-center", getSourceColor(guideline.source))}>
            {guideline.source}
          </span>
          <span className={cn("text-xs px-2 py-0.5 rounded border font-bold text-center", EVIDENCE_COLORS[guideline.evidence_level])}>
            Lvl {guideline.evidence_level}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <p className="text-sm font-semibold text-clinical-text">{guideline.topic}</p>
            <span className="text-xs text-clinical-dim">{guideline.year}</span>
            <span className={cn(
              "text-xs px-1.5 py-0.5 rounded border",
              guideline.condition_category === "both"
                ? "text-purple-300 border-purple-500/30 bg-purple-500/10"
                : guideline.condition_category === "diabetes"
                ? "text-blue-300 border-blue-500/30 bg-blue-500/10"
                : "text-red-300 border-red-500/30 bg-red-500/10"
            )}>
              {guideline.condition_category}
            </span>
          </div>
          <p className="text-xs text-clinical-dim leading-relaxed line-clamp-2">{guideline.recommendation}</p>

          {expanded && (
            <div className="mt-3 space-y-2 animate-fade-in">
              <div className="rounded-lg border border-clinical-border/50 bg-clinical-bg/50 p-3">
                <p className="text-xs text-clinical-text leading-relaxed">{guideline.recommendation}</p>
              </div>
              {guideline.india_specific_note && (
                <div className="rounded-lg border border-india-saffron/20 bg-orange-500/5 p-3">
                  <p className="text-xs font-semibold text-india-saffron mb-1">📍 India-Specific Context</p>
                  <p className="text-xs text-clinical-text leading-relaxed">{guideline.india_specific_note}</p>
                </div>
              )}
              <div className="flex flex-wrap gap-1.5">
                {guideline.key_tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-brahmo-500/10 border border-brahmo-500/20 text-brahmo-400 font-mono">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
