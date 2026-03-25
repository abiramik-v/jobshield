import { useState } from "react";
import { Search, Loader2, RotateCcw } from "lucide-react";
import { Button } from "./ui/button";

interface JobInputFormProps {
  onSubmit: (data: { jobDescription: string; jobTitle: string; company: string }) => void;
  onClear: () => void;
  isLoading: boolean;
}

export function JobInputForm({ onSubmit, onClear, isLoading }: JobInputFormProps) {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (jobDescription.trim().length < 20) return;
    onSubmit({ jobDescription, jobTitle, company });
  };

  const handleClear = () => {
    setJobTitle("");
    setCompany("");
    setJobDescription("");
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Job Title <span className="text-muted-foreground/50 lowercase tracking-normal">(optional)</span>
          </label>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="e.g. Software Engineer"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 shadow-inner transition-all hover:border-white/20 focus:border-primary focus:bg-black/40 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Company <span className="text-muted-foreground/50 lowercase tracking-normal">(optional)</span>
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Acme Corp"
            className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 shadow-inner transition-all hover:border-white/20 focus:border-primary focus:bg-black/40 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span>Job Description <span className="text-destructive">*</span></span>
          <span className={`text-[10px] tracking-normal ${jobDescription.length < 20 ? 'text-warning' : 'text-safe'}`}>
            {jobDescription.length < 20
              ? `${20 - jobDescription.length} more chars`
              : `${jobDescription.length} chars`}
          </span>
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the full job description here..."
          rows={10}
          className="w-full resize-none rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 shadow-inner transition-all hover:border-white/20 focus:border-primary focus:bg-black/40 focus:outline-none focus:ring-1 focus:ring-primary"
          required
          minLength={20}
        />
      </div>

      <div className="mt-2 flex gap-3">
        <button
          type="button"
          onClick={handleClear}
          disabled={isLoading || (!jobTitle && !company && !jobDescription)}
          className="inline-flex w-1/3 items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3.5 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={2.5} />
          Clear
        </button>
        <Button type="submit" disabled={isLoading || jobDescription.trim().length < 20} className="w-full text-base">
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" strokeWidth={2.5} />
              Analyzing DB...
            </>
          ) : (
            <>
              <Search className="h-5 w-5" strokeWidth={2.5} />
              Analyze
            </>
          )}
        </Button>
      </div>
    </form>
  );
}