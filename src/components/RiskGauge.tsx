import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";

interface RiskGaugeProps {
  score: number;
  verdict: "LIKELY_LEGITIMATE" | "SUSPICIOUS" | "LIKELY_FAKE";
  confidence: number;
}

export function RiskGauge({ score, verdict, confidence }: RiskGaugeProps) {
  const getVerdictConfig = () => {
    switch (verdict) {
      case "LIKELY_LEGITIMATE":
        return { label: "Likely Legitimate", icon: ShieldCheck, colorClass: "text-safe", glowClass: "glow-green", bgClass: "bg-safe/5 border-safe/20" };
      case "SUSPICIOUS":
        return { label: "Suspicious", icon: Shield, colorClass: "text-warning", glowClass: "glow-yellow", bgClass: "bg-warning/5 border-warning/20" };
      case "LIKELY_FAKE":
        return { label: "Likely Fake", icon: ShieldAlert, colorClass: "text-danger", glowClass: "glow-red", bgClass: "bg-danger/5 border-danger/20" };
      default:
        return { label: "Unknown", icon: Shield, colorClass: "text-muted-foreground", glowClass: "", bgClass: "bg-muted/5 border-muted/20" };
    }
  };

  const config = getVerdictConfig();
  const Icon = config.icon;

  return (
    <div className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-500 ease-in-out ${config.bgClass} ${config.glowClass}`}>
      <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-current opacity-5 blur-3xl" />
      
      <div className="relative flex items-center gap-5">
        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-card shadow-inner ${config.colorClass}`}>
          <Icon className="h-8 w-8" strokeWidth={2.5} />
        </div>
        <div>
          <p className={`font-display text-3xl font-bold tracking-tight ${config.colorClass}`}>{config.label}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Risk Score: <span className="font-display font-semibold text-foreground">{score}/100</span>
            <span className="mx-2 text-border">•</span>
            Confidence: <span className="font-display font-semibold text-foreground">{confidence}%</span>
          </p>
        </div>
      </div>

      <div className="relative mt-6 h-3 w-full overflow-hidden rounded-full bg-secondary/60 p-0.5 shadow-inner">
        <div
          className={`relative h-full rounded-full transition-all duration-1000 ease-out ${
            score < 35 ? "bg-safe shadow-[0_0_10px_rgba(16,185,129,0.5)]" : score < 65 ? "bg-warning shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "bg-danger shadow-[0_0_10px_rgba(239,68,68,0.5)]"
          }`}
          style={{ width: `${score}%` }}
        >
          <div className="absolute inset-0 bg-white/20 blur-[1px]" />
        </div>
      </div>
    </div>
  );
}