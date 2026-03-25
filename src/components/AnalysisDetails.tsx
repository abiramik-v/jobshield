import { CheckCircle, Lightbulb, FileText } from "lucide-react";

interface AnalysisDetailsProps {
  summary: string;
  positiveSignals: string[];
  recommendations: string[];
}

export function AnalysisDetails({ summary, positiveSignals, recommendations }: AnalysisDetailsProps) {
  return (
    <div className="space-y-6">
      {/* Summary Panel */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/10 p-6 shadow-inner transition-all hover:bg-primary/20">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-primary/20 text-primary shadow-sm shadow-primary/20">
            <FileText className="h-5 w-5" strokeWidth={2.5} />
          </div>
          <h3 className="font-display text-lg font-bold tracking-wide text-foreground">Analysis Summary</h3>
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">{summary}</p>
      </div>

      {/* Positive Signals Panel */}
      {positiveSignals.length > 0 && (
        <div className="rounded-2xl border border-safe/20 bg-card/40 p-6 shadow-sm backdrop-blur-sm transition-all hover:bg-card/60">
          <div className="mb-5 flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-safe" strokeWidth={2} />
            <h3 className="font-display text-lg font-bold tracking-wide text-foreground">Positive Signals</h3>
          </div>
          <ul className="space-y-3.5">
            {positiveSignals.map((signal, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-safe/70" />
                <span className="leading-snug">{signal}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommendations Panel */}
      {recommendations.length > 0 && (
        <div className="rounded-2xl border border-accent/20 bg-card/40 p-6 shadow-sm backdrop-blur-sm transition-all hover:bg-card/60">
          <div className="mb-5 flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-accent" strokeWidth={2} />
            <h3 className="font-display text-lg font-bold tracking-wide text-foreground">Recommendations</h3>
          </div>
          <ul className="space-y-3.5">
            {recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
                <span className="leading-snug">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}