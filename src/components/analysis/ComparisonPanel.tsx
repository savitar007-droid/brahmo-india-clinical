"use client";

import type { ComparisonResult } from "@/types";
import { Globe, MapPin, CheckCircle } from "lucide-react";

interface ComparisonPanelProps {
  comparison: ComparisonResult;
}

export function ComparisonPanel({ comparison }: ComparisonPanelProps) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Globe className="h-5 w-5 text-brahmo-400" />
        <h3 className="text-base font-semibold text-clinical-text">Generic AI vs India Option C</h3>
      </div>

      {/* Key Differences */}
      <div className="rounded-xl border border-brahmo-500/30 bg-brahmo-500/5 p-4">
        <h4 className="text-xs font-semibold text-brahmo-400 uppercase tracking-wider mb-3">Key Differentiators</h4>
        <div className="space-y-2">
          {comparison.key_differences.map((diff, i) => (
            <div key={i} className="flex items-start gap-2.5">
              <CheckCircle className="h-4 w-4 text-brahmo-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-clinical-text leading-relaxed">{diff}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Side-by-side */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Generic */}
        <div className="rounded-xl border border-gray-500/30 bg-gray-500/5 flex flex-col">
          <div className="flex items-center gap-2 p-4 border-b border-gray-500/20">
            <Globe className="h-4 w-4 text-gray-400" />
            <h4 className="text-sm font-semibold text-gray-300">Generic AI Response</h4>
            <span className="ml-auto text-xs text-gray-500 bg-gray-500/10 border border-gray-500/20 px-2 py-0.5 rounded">
              ADA / ACC-AHA / ESC
            </span>
          </div>
          <div className="p-4 flex-1">
            <p className="text-sm text-clinical-dim leading-relaxed whitespace-pre-wrap">{comparison.generic_response}</p>
          </div>
        </div>

        {/* India Option C */}
        <div className="rounded-xl border border-india-saffron/30 bg-orange-500/5 flex flex-col">
          <div className="flex items-center gap-2 p-4 border-b border-india-saffron/20">
            <MapPin className="h-4 w-4 text-india-saffron" />
            <h4 className="text-sm font-semibold text-india-saffron">BRAHMO India Response</h4>
            <span className="ml-auto text-xs text-india-saffron/70 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded">
              RSSDI / CSI / MoHFW
            </span>
          </div>
          <div className="p-4 flex-1">
            <p className="text-sm text-clinical-text leading-relaxed whitespace-pre-wrap">{comparison.india_option_c_response}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
