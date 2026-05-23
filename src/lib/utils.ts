import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { RiskLevel } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getRiskColor(risk: RiskLevel): string {
  const map: Record<RiskLevel, string> = {
    low: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
    medium: "text-amber-400 bg-amber-400/10 border-amber-400/30",
    high: "text-orange-400 bg-orange-400/10 border-orange-400/30",
    critical: "text-red-400 bg-red-400/10 border-red-400/30",
  };
  return map[risk];
}

export function getRiskBadge(risk: RiskLevel): string {
  const map: Record<RiskLevel, string> = {
    low: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",
    medium: "bg-amber-500/20 text-amber-300 border border-amber-500/40",
    high: "bg-orange-500/20 text-orange-300 border border-orange-500/40",
    critical: "bg-red-500/20 text-red-300 border border-red-500/40",
  };
  return map[risk];
}

export function getRiskDot(risk: RiskLevel): string {
  const map: Record<RiskLevel, string> = {
    low: "bg-emerald-400",
    medium: "bg-amber-400",
    high: "bg-orange-400",
    critical: "bg-red-500",
  };
  return map[risk];
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getBMI(weightKg: number, heightCm: number): number {
  return parseFloat((weightKg / Math.pow(heightCm / 100, 2)).toFixed(1));
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 23) return "Normal (Asian)";
  if (bmi < 25) return "Overweight (Asian)";
  if (bmi < 30) return "Obese Class I";
  return "Obese Class II+";
}

export function getSeverityIcon(severity: string): string {
  const map: Record<string, string> = {
    contraindication: "⛔",
    warning: "⚠️",
    alert: "🚨",
    info: "ℹ️",
  };
  return map[severity] ?? "•";
}

export function getSeverityColor(severity: string): string {
  const map: Record<string, string> = {
    contraindication: "border-red-500/50 bg-red-500/10",
    warning: "border-amber-500/50 bg-amber-500/10",
    alert: "border-red-600/70 bg-red-600/20",
    info: "border-blue-500/50 bg-blue-500/10",
  };
  return map[severity] ?? "border-gray-500/50 bg-gray-500/10";
}

export function getPriorityColor(priority: string): string {
  const map: Record<string, string> = {
    add: "text-emerald-300 bg-emerald-500/20 border-emerald-500/40",
    continue: "text-blue-300 bg-blue-500/20 border-blue-500/40",
    modify: "text-amber-300 bg-amber-500/20 border-amber-500/40",
    stop: "text-red-300 bg-red-500/20 border-red-500/40",
    consider: "text-purple-300 bg-purple-500/20 border-purple-500/40",
  };
  return map[priority] ?? "text-gray-300 bg-gray-500/20 border-gray-500/40";
}

export function getSourceColor(source: string): string {
  const map: Record<string, string> = {
    RSSDI: "text-blue-300 bg-blue-500/20 border-blue-500/40",
    CSI: "text-red-300 bg-red-500/20 border-red-500/40",
    MoHFW: "text-india-saffron bg-orange-500/20 border-orange-500/40",
    ICMR: "text-emerald-300 bg-emerald-500/20 border-emerald-500/40",
    ACC_AHA_India: "text-purple-300 bg-purple-500/20 border-purple-500/40",
  };
  return map[source] ?? "text-gray-300 bg-gray-500/20 border-gray-500/40";
}

export function truncate(str: string, n: number): string {
  return str.length > n ? str.slice(0, n) + "..." : str;
}
