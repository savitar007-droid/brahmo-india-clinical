"use client";

import { cn } from "@/lib/utils";
import { Brain, Shield, Globe, BookOpen } from "lucide-react";

export type DashboardTab = "analysis" | "safety" | "compare" | "guidelines";

const TABS = [
  { id: "analysis" as DashboardTab, label: "AI Analysis", icon: Brain },
  { id: "safety" as DashboardTab, label: "Safety Check", icon: Shield },
  { id: "compare" as DashboardTab, label: "Generic vs India", icon: Globe },
  { id: "guidelines" as DashboardTab, label: "Guidelines", icon: BookOpen },
];

interface TabNavProps {
  active: DashboardTab;
  onChange: (tab: DashboardTab) => void;
  safetyCritical?: boolean;
  hasAnalysis?: boolean;
}

export function TabNav({ active, onChange, safetyCritical, hasAnalysis }: TabNavProps) {
  return (
    <div className="flex items-center gap-1 border-b border-clinical-border px-4 pt-3">
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-t-lg border-b-2 transition-all relative",
            active === id
              ? "border-brahmo-500 text-brahmo-400 bg-brahmo-500/10"
              : "border-transparent text-clinical-dim hover:text-clinical-text hover:border-clinical-border"
          )}
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
          {/* Red dot for safety critical */}
          {id === "safety" && safetyCritical && (
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          )}
          {/* Indicator for analysis ready */}
          {id === "analysis" && hasAnalysis && (
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500" />
          )}
        </button>
      ))}
    </div>
  );
}
