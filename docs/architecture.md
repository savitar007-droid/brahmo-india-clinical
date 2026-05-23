# BRAHMO India Clinical AI — Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    BRAHMO India Clinical AI                      │
│              Apollo Chennai — Astroum AI Assessment              │
└─────────────────────────────────────────────────────────────────┘

┌────────────────┐    ┌──────────────────────────────────────────┐
│   NEXT.JS 15   │    │              DATA LAYER                   │
│   App Router   │    │                                          │
│                │    │  src/data/patients.ts   (6 scenarios)    │
│  page.tsx      │    │  src/data/drugs.ts      (30+ drugs)      │
│  (Dashboard)   │    │  src/data/guidelines.ts (24 guidelines)  │
│                │    │  src/data/interactions.ts (23 pairs)     │
│  Components:   │    │  src/data/hospital.ts   (10 contacts)    │
│  PatientCard   │    │                                          │
│  PatientDetail │    │  Works WITHOUT Supabase (local fallback) │
│  AnalysisPanel │    │                                          │
│  SafetyPanel   │    │  Supabase PostgreSQL (optional):         │
│  ComparisonPanel│   │  drugs table (unified — ALL conditions)  │
│  GuidelinesView│    │  drug_interactions table                 │
│  HospitalCtacts│    │  indian_guidelines table                 │
└───────┬────────┘    │  hospital_formulary table               │
        │             │  patients table                          │
        │ HTTP        └──────────────────────────────────────────┘
        ▼
┌────────────────────────────────────────────────────────────────┐
│                    API ROUTES (Next.js)                         │
│                                                                │
│  POST /api/analyze          ← Main AI analysis + RAG           │
│  POST /api/safety-check     ← Standalone safety engine         │
│  POST /api/generate-prompt  ← RAG prompt inspection            │
│  POST /api/compare-generic  ← Generic vs India side-by-side    │
│  GET  /api/guidelines       ← Guideline retrieval              │
└───────────────────────────┬────────────────────────────────────┘
                            │
        ┌───────────────────┼─────────────────────┐
        │                   │                      │
        ▼                   ▼                      ▼
┌──────────────┐  ┌─────────────────┐   ┌─────────────────────┐
│ SAFETY ENGINE│  │  PROMPT BUILDER │   │  BRAHMO AI ENGINE   │
│ (sync, no AI)│  │  (RAG injection)│   │  (Google Gemini)    │
│              │  │                 │   │                     │
│ Checks:      │  │ 1. Retrieve     │   │  gemini-2.0-flash   │
│ - HF + Pio   │  │    guidelines   │   │                     │
│ - Glim in CKD│  │ 2. Drug pricing │   │  System prompt:     │
│ - Renal dose │  │ 3. Interactions │   │  India-specific     │
│ - Hyperkalem │  │ 4. Safety inject│   │  RSSDI/CSI/MoHFW   │
│ - Hypo risk  │  │ 5. Hospital ctx │   │                     │
│ - Drug inter │  └─────────────────┘   │  User prompt:       │
│ - CHA2DS2    │                        │  Patient + full     │
│ - STEMI      │                        │  RAG context        │
│ - Allergy    │                        └─────────────────────┘
└──────────────┘
```

## RAG / Context Injection Flow

Every AI call follows this pipeline:

```
Patient Selected
      │
      ▼
Safety Engine (synchronous — instant, no AI call)
  → Blocks/flags drugs before AI sees patient
      │
      ▼
Prompt Context Builder
  → getGuidelinesByCondition()  — 20-24 RSSDI/CSI guidelines
  → DRUGS array                 — 15 drugs with ₹ MRP pricing
  → getInteractionsForDrugs()   — current medication pairs
  → runSafetyCheck()            — pre-computed findings
  → HOSPITAL_CONTACTS           — 10 Apollo Chennai contacts
      │
      ▼
buildIndiaSystemPrompt()
  "You are BRAHMO — India-specific clinical AI..."
      │
      ▼
composeIndiaClinicalPrompt(context)
  [RETRIEVED CONTEXT — RAG INJECTION]
  --- Indian Guidelines (RSSDI/CSI/MoHFW) ---
  --- Available Indian Drugs with ₹ MRP ---
  --- Safety Findings (pre-computed) ---
  --- Drug Interactions Detected ---
  --- Hospital Contacts (Apollo Chennai) ---
  [PATIENT CASE]
  [TASK: Return JSON]
      │
      ▼
callAIJSON<ClinicalAnalysis>()  → Gemini 2.0 Flash
      │
      ▼
Structured JSON response rendered in UI
```

## Database Design — Scalability Proof

**ONE set of tables for ALL conditions — the core architecture requirement:**

```sql
-- CORRECT ✅ — scales to any future condition
drugs.condition_category IN (
  'diabetes', 'cardiovascular', 'both',
  'oncology', 'neurology', 'rheumatology'  -- add any future condition
)

indian_guidelines.condition_category  -- same pattern
drug_interactions                     -- condition-agnostic pairs

-- WRONG ❌ — would require code changes for each new condition
CREATE TABLE diabetes_drugs ...
CREATE TABLE cardiac_drugs ...
```

**Adding Respiratory Medicine (Asthma + COPD) tomorrow:**
1. Research Indian Chest Society (ICS) guidelines → add rows to `indian_guidelines`
2. Source inhaler brands + ₹ prices from 1mg.com → add rows to `drugs`
3. Add inhaler-drug interactions → add rows to `drug_interactions`
4. **Zero code changes. Zero new tables. 3-4 hours of data research.**

## Safety Engine — All Checks

| Check | Trigger | Severity |
|-------|---------|----------|
| Pioglitazone in HF | `comorbidities.includes('heart failure')` | CONTRAINDICATION |
| Glimepiride in HF | HF + glimepiride | WARNING |
| Glimepiride in CKD | `eGFR < 45` + glimepiride | CONTRAINDICATION |
| Metformin eGFR <30 | `eGFR < 30` + metformin | CONTRAINDICATION |
| Metformin eGFR 30-45 | `eGFR < 45` + metformin | WARNING |
| Hyperkalemia | ACEi/ARB + MRA + `K+ ≥5.0` | CONTRAINDICATION |
| Hyperkalemia risk | ACEi/ARB + MRA | WARNING |
| Hypoglycemia — driver | Sulfonylurea + professional driver | CONTRAINDICATION |
| Hypoglycemia — general | Sulfonylurea | WARNING |
| Allergy hard block | Penicillin ANAPHYLAXIS documented | CONTRAINDICATION |
| Drug interactions | Cross-match DRUG_INTERACTIONS table | MAJOR/WARNING |
| CHA₂DS₂-VASc | AF detected — auto-calculate score | ANTICOAGULATION |
| STEMI protocol | `scenario_tag === 'ACUTE_STEMI'` | EMERGENCY ALERT |
| Rosuvastatin renal | `eGFR <30` + rosuvastatin | WARNING |

## Frontend Layout

```
app/page.tsx (Dashboard — 3-column)
├── Header (BRAHMO brand, status chips, India flag)
├── Left Sidebar: PatientCard × 6 (scrollable)
├── Center Left: PatientDetail (vitals, labs, meds, analyze button)
├── Center Right: TabNav → {
│   ├── AI Analysis → AnalysisPanel
│   ├── Safety Check → SafetyPanel
│   ├── Generic vs India → ComparisonPanel
│   └── Guidelines → GuidelinesViewer
│   }
└── Right Sidebar: HospitalContacts (Apollo Chennai × 10)
```

## Scalability Answer (for demo Q&A)

**Q: "Add Respiratory Medicine tomorrow — what do you do?"**

**A:** "Research Indian Chest Society (ICS) and GINA India guidelines.
Source inhaler brands and ₹ prices from 1mg.com (Budecort, Seretide, Duolin etc).
Add drug rows with `condition_category = 'respiratory'` to the drugs table.
Add guideline rows with `condition_category = 'respiratory'` to indian_guidelines.
Add any inhaler-drug interactions to drug_interactions.
The safety engine, prompt builder, and all API routes work immediately.
Zero code changes. Zero new tables. Pure data operation."
