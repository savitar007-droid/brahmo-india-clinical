# BRAHMO India Clinical AI Assistant

> India-specific clinical AI for Type 2 Diabetes and Cardiovascular Disease — powered by RSSDI, CSI, MoHFW guidelines + Google Gemini AI

![Next.js](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Gemini](https://img.shields.io/badge/Gemini-2.0_Flash-orange) ![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)

---

## What This Builds

A doctor at Apollo Hospitals Chennai asks AI about a diabetic patient. Generic AI cites ADA (American) guidelines, uses US drug names, no ₹ pricing. **Useless for an Indian doctor.**

BRAHMO fixes this — India-specific guidelines, Indian brand names, ₹ MRP pricing, PM-JAY/CGHS insurance context, occupational safety (drivers), and a safety engine that catches dangerous drug combinations before any AI call.

---

## Features

- **6 Patient Scenarios** — Failing Metformin → Insulin+CKD → Auto-driver → Acute STEMI → Post-MI+AF → Diabetes+HF overlap
- **Safety Engine** — Instant checks: renal dosing, HF contraindications, hyperkalemia, hypoglycemia, allergy blocks, CHA₂DS₂-VASc, STEMI protocol
- **RAG Prompt Injection** — RSSDI+CSI guidelines + ₹ drug pricing + interactions auto-injected before every AI call
- **India Drug Intelligence** — 30+ drugs with Indian brand names, ₹ MRP, NLEM status, PM-JAY coverage
- **Generic vs India Comparison** — Side-by-side ADA/ACC-AHA vs RSSDI/CSI analysis
- **Guideline Viewer** — Browse all RSSDI, CSI, MoHFW, ICMR guidelines with evidence levels
- **Unified Architecture** — ONE set of tables for BOTH conditions. Adding condition #3 = zero code changes.

---

## Quick Start

### Prerequisites
- Node.js v18+ from nodejs.org
- Gemini API key (free) from aistudio.google.com

### Install & Run

```bash
npm install
copy .env.local.example .env.local
# Add your GEMINI_API_KEY to .env.local
npm run dev
```

Open http://localhost:3000

### Get Free Gemini API Key
1. Go to https://aistudio.google.com
2. Sign in with Google account
3. Click "Get API Key" → "Create API key"
4. Paste into .env.local as GEMINI_API_KEY=AIzaSy...

---

## Project Structure

```
brahmo-india-clinical/
├── src/
│   ├── app/
│   │   ├── page.tsx                     # Main 3-column dashboard
│   │   └── api/
│   │       ├── analyze/route.ts         # Main AI analysis + RAG
│   │       ├── safety-check/route.ts    # Standalone safety engine
│   │       ├── generate-prompt/route.ts # RAG prompt inspection
│   │       ├── compare-generic/route.ts # Generic vs India comparison
│   │       └── guidelines/route.ts      # Guideline retrieval
│   ├── components/
│   │   ├── analysis/AnalysisPanel.tsx
│   │   ├── analysis/ComparisonPanel.tsx
│   │   ├── dashboard/Header.tsx
│   │   ├── dashboard/TabNav.tsx
│   │   ├── dashboard/HospitalContacts.tsx
│   │   ├── guidelines/GuidelinesViewer.tsx
│   │   ├── patient/PatientCard.tsx
│   │   ├── patient/PatientDetail.tsx
│   │   └── safety/SafetyPanel.tsx
│   ├── data/
│   │   ├── patients.ts      # 6 patient scenarios (exact assessment profiles)
│   │   ├── drugs.ts         # 30+ Indian drugs with ₹ MRP pricing
│   │   ├── guidelines.ts    # 24 RSSDI/CSI/MoHFW guidelines
│   │   ├── interactions.ts  # 23 drug interaction pairs
│   │   └── hospital.ts      # Apollo Chennai contacts (exact from assessment)
│   ├── lib/
│   │   ├── ai-engine.ts        # AI engine abstraction (Google Gemini)
│   │   ├── safety-engine.ts    # Clinical safety checks
│   │   ├── prompt-builder.ts   # RAG prompt composition
│   │   └── utils.ts
│   └── types/index.ts
├── supabase/
│   ├── schema.sql    # Unified scalable schema
│   └── seed.sql      # 30+ drugs, 17 interactions, 24 guidelines, 6 patients
├── docs/
│   ├── architecture.md    # System design + scalability proof
│   └── data_sources.md    # All clinical data sources with URLs
└── .env.local.example
```

---

## Scalable Architecture

ONE set of tables serves ALL conditions:

```sql
-- Scales to any future condition — zero code changes
drugs.condition_category IN ('diabetes', 'cardiovascular', 'both', 'oncology', 'respiratory')
indian_guidelines.condition_category  -- same pattern
drug_interactions                     -- condition-agnostic pairs
```

Adding Respiratory Medicine = research ICS guidelines + source inhaler prices from 1mg.com + insert rows. Nothing else.

---

## 6 Demo Scenarios

| # | Patient | Key Demo Point |
|---|---------|---------------|
| 1 | Arjun Mehta, 48M | Second-line drug with ₹5K/month insurance cap + sulfonamide allergy check |
| 2 | Kamala Venkatesh, 62F | eGFR 32 → Metformin borderline, Glimepiride STOP, insulin transition |
| 3 | Selvam Karuppaiah, 34M | Daily wage ₹800 → NLEM drugs only, Pioglitazone for NAFLD (no HF) |
| 4 | Rajesh Balasubramanian, 52M | STEMI protocol + Penicillin ANAPHYLAXIS hard block |
| 5 | Govindarajan Pillai, 66M | CHA₂DS₂-VASc auto-calculated, triple therapy duration, DOAC vs warfarin cost |
| 6 | Meenakshi Subramaniam, 58F | ⭐ MONEY DEMO — 3 contraindications instant, RSSDI+CSI merged, SGLT2i hero |

---

## Safety Engine — Instant (No AI Required)

The safety engine runs synchronously on patient select — before any API call:

- Pioglitazone → blocked in any Heart Failure
- Glimepiride → blocked in CKD (eGFR <45) and warned in HF
- Metformin → stopped at eGFR <30, reduced at eGFR <45
- Hyperkalemia → ACEi/ARB + MRA + K+ ≥5.0 = emergency
- Driver safety → sulfonylurea in professional driver = occupational block
- Allergy → Penicillin ANAPHYLAXIS = hard block on all penicillin-class
- CHA₂DS₂-VASc → auto-calculated for AF patients
- STEMI → emergency protocol triggered instantly

---

## Environment Variables

| Variable | Required | Notes |
|----------|----------|-------|
| GEMINI_API_KEY | Yes | Free from aistudio.google.com |
| NEXT_PUBLIC_SUPABASE_URL | No | App works without Supabase |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | No | Optional persistence |
| SUPABASE_SERVICE_ROLE_KEY | No | Optional server-side |

---

## Supabase Setup (Optional)

1. supabase.com → New Project (choose Mumbai region)
2. SQL Editor → paste `supabase/schema.sql` → Run
3. SQL Editor → paste `supabase/seed.sql` → Run
4. Copy URL and keys to `.env.local`

All features work without Supabase using local data files.

---

Built for Astroum AI — BRAHMO India Clinical AI technical assessment.
