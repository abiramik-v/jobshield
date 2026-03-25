import { useState } from "react";
import { ShieldCheck, ScanSearch, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { JobInputForm } from "../components/JobInputForm";
import { RiskGauge } from "../components/RiskGauge";
import { RedFlagsList } from "../components/RedFlagsList";
import { AnalysisDetails } from "../components/AnalysisDetails";
import { analyzeJob } from "../lib/api";
import type { JobAnalysis } from "../types/job-analysis";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<JobAnalysis | null>(null);

  const handleAnalyze = async (data: { jobDescription: string; jobTitle: string; company: string }) => {
    setIsLoading(true);
    setResult(null);
    try {
      const analysis = await analyzeJob(data);
      setResult(analysis);
      toast.success("Analysis complete!");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to analyze job posting");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-background selection:bg-primary/30">
      {/* Background Mesh */}
      <div className="pointer-events-none absolute -top-1/2 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 rounded-full bg-primary/10 opacity-50 blur-[120px]" />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-4">
          <div className="flex items-center justify-center rounded-xl bg-primary/20 p-2 text-primary shadow-[0_0_15px_rgba(139,92,246,0.5)] ring-1 ring-primary/30">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold tracking-tight text-foreground">
              Job<span className="text-primary">Shield</span>
            </h1>
            <p className="text-xs font-medium text-muted-foreground shadow-sm">AI Fraud Detection</p>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-grow px-6 py-12 lg:py-20">
        {/* Hero */}
        <div className="mb-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[2rem] bg-primary/10 shadow-[0_0_40px_rgba(139,92,246,0.3)] ring-1 ring-primary/30">
            <ScanSearch className="h-10 w-10 text-primary" strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Detect Fake <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Job Postings</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground/90">
            Paste a job description and our advanced AI engine will analyze it for fraud indicators using natural language processing in real-time.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Input Section */}
          <div className="lg:col-span-5 animate-in fade-in slide-in-from-left-8 delay-150 duration-1000 fill-mode-both">
            <div className="rounded-[2rem] border border-white/10 bg-card/40 p-1 shadow-2xl backdrop-blur-md">
              <div className="rounded-[1.8rem] border border-white/5 bg-card/60 p-6 sm:p-8">
                <div className="mb-6 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold tracking-wide text-foreground">
                    Analyze Posting
                  </h3>
                </div>
                <JobInputForm onSubmit={handleAnalyze} onClear={() => setResult(null)} isLoading={isLoading} />
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-7 animate-in fade-in slide-in-from-right-8 delay-300 duration-1000 fill-mode-both">
            <div className="flex h-full flex-col">
              {!result && !isLoading && (
                <div className="flex h-full min-h-[500px] flex-col items-center justify-center rounded-[2rem] border border-dashed border-border/60 bg-card/20 p-12 backdrop-blur-sm transition-all hover:border-border/80 hover:bg-card/30">
                  <ShieldCheck className="mb-5 h-20 w-20 text-muted-foreground/20" strokeWidth={1} />
                  <h3 className="font-display text-2xl font-medium text-foreground">Ready to Analyze</h3>
                  <p className="mt-3 max-w-sm text-center text-muted-foreground">
                    Input a job posting on the left to securely verify its authenticity and risk factors.
                  </p>
                </div>
              )}

              {isLoading && (
                <div className="flex h-full min-h-[500px] flex-col items-center justify-center rounded-[2rem] border border-border/50 bg-card/40 p-12 shadow-2xl backdrop-blur-md">
                  <div className="relative mb-8">
                    <div className="absolute -inset-6 animate-pulse rounded-full bg-primary/20 blur-2xl" />
                    <ScanSearch className="relative h-20 w-20 animate-pulse text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">Scanning DB & NLP Models</h3>
                  <p className="mt-3 animate-pulse text-muted-foreground/80">Running advanced heuristics...</p>
                </div>
              )}

              {result && (
                <div className="space-y-6 animate-in fade-in zoom-in-95 duration-700">
                  <RiskGauge score={result.riskScore} verdict={result.verdict} confidence={result.confidence} />
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-6">
                      <RedFlagsList flags={result.redFlags} />
                    </div>
                    <div className="space-y-6">
                      <AnalysisDetails
                        summary={result.summary}
                        positiveSignals={result.positiveSignals}
                        recommendations={result.recommendations}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border/40 bg-card/30 py-8 text-center backdrop-blur-lg">
        <p className="text-sm font-medium text-muted-foreground/60">
          JobShield powered by Advanced AI. Results are advisory — always verify independently.
        </p>
      </footer>
    </div>
  );
};

export default Index;