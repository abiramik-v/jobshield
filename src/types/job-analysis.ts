export interface AnalysisRequest {
  jobTitle: string;
  company: string;
  jobDescription: string;
}

export interface RedFlag {
  flag: string;
  severity: "low" | "medium" | "high";
  explanation: string;
}

export interface JobAnalysis {
  riskScore: number;
  verdict: "LIKELY_LEGITIMATE" | "SUSPICIOUS" | "LIKELY_FAKE";
  confidence: number;
  redFlags: RedFlag[];
  positiveSignals: string[];
  recommendations: string[];
  summary: string;
}