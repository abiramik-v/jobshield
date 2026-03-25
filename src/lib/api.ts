import type { AnalysisRequest, JobAnalysis } from "../types/job-analysis";

export async function analyzeJob(request: AnalysisRequest): Promise<JobAnalysis> {
  // Use a simulated delay to show off the cool loading animations
  await new Promise(resolve => setTimeout(resolve, 2000));

  try {
    const resp = await fetch("/api/analyze-job", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    });

    if (!resp.ok) {
      const errorData = await resp.json().catch(() => ({ error: "Analysis failed" }));
      throw new Error(errorData.error || `Analysis failed (${resp.status})`);
    }

    return await resp.json();
  } catch (err) {
    console.error("Backend fetch failed:", err);
    throw new Error(err instanceof Error ? err.message : "Failed to connect to the backend ML server.");
  }
}