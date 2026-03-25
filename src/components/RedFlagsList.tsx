import { AlertTriangle, Info } from "lucide-react";

interface RedFlag {
  flag: string;
  severity: "low" | "medium" | "high";
  explanation: string;
}

interface RedFlagsListProps {
  flags: RedFlag[];
}

export function RedFlagsList({ flags }: RedFlagsListProps) {
  if (flags.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-safe/20 bg-safe/5 p-8 text-center shadow-inner transition-all hover:bg-safe/10">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-safe/20 text-safe shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <Info className="h-6 w-6" strokeWidth={2.5} />
        </div>
        <h4 className="font-display text-lg font-semibold text-foreground">No Red Flags Detected</h4>
        <p className="mt-1 text-sm text-muted-foreground">This job posting looks clean based on our analysis.</p>
      </div>
    );
  }

  const severityConfig = {
    high: { border: "border-danger/40", bg: "bg-danger", badge: "bg-danger/20 text-danger ring-1 ring-danger/30 text-[10px]", icon: "text-danger" },
    medium: { border: "border-warning/40", bg: "bg-warning", badge: "bg-warning/20 text-warning ring-1 ring-warning/30 text-[10px]", icon: "text-warning" },
    low: { border: "border-muted/40", bg: "bg-muted", badge: "bg-white/10 text-muted-foreground ring-1 ring-white/10 text-[10px]", icon: "text-muted-foreground" },
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-6 w-6 text-danger" strokeWidth={2.5} />
        <h3 className="font-display text-xl font-bold tracking-tight text-foreground">Red Flags Detected</h3>
        <span className="ml-2 flex h-6 w-6 items-center justify-center rounded-full bg-danger/20 text-xs font-bold text-danger ring-1 ring-danger/30">
          {flags.length}
        </span>
      </div>
      
      <div className="grid gap-3">
        {flags.map((flag, i) => {
          const config = severityConfig[flag.severity];
          return (
            <div key={i} className={`group relative overflow-hidden rounded-xl border ${config.border} bg-card/40 p-5 shadow-sm backdrop-blur-sm transition-all hover:bg-card/60`}>
              <div className={`absolute top-0 left-0 h-full w-1 ${config.bg} opacity-80`} />
              <div className="flex items-start gap-4">
                <AlertTriangle className={`mt-0.5 h-5 w-5 shrink-0 ${config.icon}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-semibold tracking-wide text-foreground">{flag.flag}</span>
                    <span className={`rounded-full px-2.5 py-0.5 font-display font-bold uppercase tracking-wider ${config.badge}`}>
                      {flag.severity}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{flag.explanation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}