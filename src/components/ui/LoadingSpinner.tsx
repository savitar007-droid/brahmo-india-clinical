import { cn } from "@/lib/utils";

export function LoadingSpinner({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-10 w-10" };
  return (
    <div className={cn("animate-spin rounded-full border-2 border-clinical-border border-t-brahmo-500", sizes[size], className)} />
  );
}

export function LoadingPulse({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-3 rounded bg-clinical-muted" style={{ width: `${85 - i * 10}%` }} />
      ))}
    </div>
  );
}

export function AnalysisLoading() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-3">
        <LoadingSpinner size="lg" />
        <div>
          <p className="text-clinical-text font-medium">Generating clinical analysis…</p>
          <p className="text-clinical-dim text-sm">Injecting RSSDI · CSI · MoHFW guidelines + safety checks</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {["Diagnosis Summary", "Risk Analysis", "Medications", "Follow-Up Plan"].map((label) => (
          <div key={label} className="rounded-xl border border-clinical-border bg-clinical-card p-4 space-y-2">
            <div className="h-3 w-24 rounded bg-clinical-muted animate-pulse" />
            <LoadingPulse lines={3} />
          </div>
        ))}
      </div>
    </div>
  );
}
