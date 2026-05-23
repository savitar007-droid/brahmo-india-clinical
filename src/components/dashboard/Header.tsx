"use client";

import { Activity, Shield, BookOpen, IndianRupee } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-clinical-border bg-clinical-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-[1800px] mx-auto px-6 py-3 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-brahmo-500 to-brahmo-700 shadow-lg shadow-brahmo-500/20">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <h1 className="text-lg font-bold text-clinical-text tracking-tight">BRAHMO</h1>
              <span className="text-xs text-brahmo-400 font-medium">India</span>
            </div>
            <p className="text-xs text-clinical-dim leading-none">Clinical AI Assistant · Apollo Chennai</p>
          </div>
        </div>

        {/* Status chips */}
        <div className="hidden md:flex items-center gap-3">
          <StatusChip icon={<Shield className="h-3 w-3" />} label="Safety Engine" status="active" />
          <StatusChip icon={<BookOpen className="h-3 w-3" />} label="RSSDI · CSI · MoHFW" status="loaded" />
          <StatusChip icon={<IndianRupee className="h-3 w-3" />} label="30+ Indian Drugs" status="loaded" />
        </div>

        {/* India flag strip */}
        <div className="flex items-center gap-2">
          <div className="flex h-5 w-8 overflow-hidden rounded-sm shadow-sm">
            <div className="flex-1 bg-india-saffron" />
            <div className="flex-1 bg-white flex items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full border border-india-blue" />
            </div>
            <div className="flex-1 bg-india-green" />
          </div>
          <span className="text-xs text-clinical-dim font-medium">India-First AI</span>
        </div>
      </div>
    </header>
  );
}

function StatusChip({
  icon, label, status
}: { icon: React.ReactNode; label: string; status: "active" | "loaded" | "error" }) {
  const colors = {
    active: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    loaded: "text-blue-400 border-blue-500/30 bg-blue-500/10",
    error: "text-red-400 border-red-500/30 bg-red-500/10",
  };
  const dotColors = {
    active: "bg-emerald-400",
    loaded: "bg-blue-400",
    error: "bg-red-400",
  };

  return (
    <div className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border ${colors[status]}`}>
      <div className={`h-1.5 w-1.5 rounded-full ${dotColors[status]} ${status === "active" ? "animate-pulse" : ""}`} />
      {icon}
      <span className="hidden lg:inline">{label}</span>
    </div>
  );
}
