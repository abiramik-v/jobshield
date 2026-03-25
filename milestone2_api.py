from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

# This mimics your ML model input/output
class JobRequest(BaseModel):
    jobDescription: str
    jobTitle: str = ""
    company: str = ""

class RedFlag(BaseModel):
    flag: str
    severity: str
    explanation: str

class JobAnalysisResponse(BaseModel):
    riskScore: int
    verdict: str
    confidence: int
    redFlags: List[RedFlag]
    positiveSignals: List[str]
    summary: str
    recommendations: List[str]

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze-job", response_model=JobAnalysisResponse)
def analyze_job(request: JobRequest):
    desc = request.jobDescription.lower()
    
    red_flags = []
    positive_signals = []
    score = 10
    
    # 1. Salary / Money checks
    if "$" in desc or "earn" in desc or "income" in desc or "salary" in desc:
        if "100k" in desc or "100,000" in desc or "unlimited" in desc or "six figure" in desc:
            red_flags.append(RedFlag(flag="Unrealistic Compensation", severity="high", explanation="The salary offered seems unrealistic or overly exaggerated for normal postings."))
            score += 40
        else:
            positive_signals.append("Compensation details are explicitly stated inline.")
    else:
        red_flags.append(RedFlag(flag="Missing Salary Information", severity="low", explanation="No clear salary or compensation details were detected in the description."))
        score += 15

    # 2. Urgency language
    urgency_words = ["urgent", "immediately", "act fast", "hiring now!!!", "hurry"]
    if any(word in desc for word in urgency_words):
        red_flags.append(RedFlag(flag="Urgency Indicators", severity="medium", explanation="The description uses pressing language to rush applicants."))
        score += 20
        
    # 3. Payment / Fees
    fee_words = ["fee\\b", "deposit", "wire", "transfer", "western union", "starter kit", "training fee"]
    import re
    if any(re.search(word, desc) for word in fee_words):
        red_flags.append(RedFlag(flag="Upfront Payment Requested", severity="high", explanation="Legitimate jobs do NOT ask for upfront fees. This breaks employment standards."))
        score += 50
        
    # 4. Length / Vagueness
    if len(desc) < 150:
        red_flags.append(RedFlag(flag="Extremely Vague Description", severity="medium", explanation="The job description is too short to provide meaningful details about technical skills responsibilities."))
        score += 25
    elif len(desc) > 800:
        positive_signals.append("Comprehensive description of role requirements and responsibilities.")
        
    # 5. Company / Title Info
    if request.company and request.company.strip() != "":
        positive_signals.append(f"Company name provided ({request.company}).")
    else:
        red_flags.append(RedFlag(flag="No Company Name", severity="medium", explanation="The employer's identity is completely hidden, making verification difficult."))
        score += 15

    if request.jobTitle and request.jobTitle.strip() != "":
        positive_signals.append(f"Specific Job Title ({request.jobTitle}) is stated.")
        
    # Standardize score safely
    score = min(max(score, 5), 98)
    
    if score >= 65:
        verdict = "LIKELY_FAKE"
    elif score >= 35:
        verdict = "SUSPICIOUS"
    else:
        verdict = "LIKELY_LEGITIMATE"
        
    summary = f"Based on our NLP algorithm, this job posting scored {score}/100 on our risk scale."
    if verdict == "LIKELY_FAKE":
        summary += " We detected multiple severe red flags that strongly correlate with known employment scams."
    elif verdict == "SUSPICIOUS":
        summary += " Proceed with caution. While not definitively a scam, several elements require further verification."
    else:
        summary += " This posting appears standard and no significant fraud markers were detected."
        
    return JobAnalysisResponse(
        riskScore=score,
        verdict=verdict,
        confidence=88 + (10 - score//10), # Pseudo confidence algorithm 
        redFlags=red_flags,
        positiveSignals=positive_signals,
        summary=summary,
        recommendations=[
            "Always verify the employer through external channels like LinkedIn.",
            "Never send money or provide banking details before formal employment."
        ]
    )