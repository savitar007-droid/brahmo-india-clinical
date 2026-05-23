-- ============================================================
-- BRAHMO India Clinical AI — Supabase Schema
-- Unified scalable architecture for ANY clinical condition
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────────────────────────
-- 1. DRUGS (unified for all conditions)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS drugs (
  id                    TEXT PRIMARY KEY,
  generic_name          TEXT NOT NULL,
  brand_names_india     TEXT[] NOT NULL DEFAULT '{}',
  drug_class            TEXT NOT NULL,
  condition_category    TEXT NOT NULL CHECK (condition_category IN ('diabetes','cardiovascular','both','oncology','neurology','rheumatology')),
  indication            TEXT[] DEFAULT '{}',
  contraindications     TEXT[] DEFAULT '{}',
  renal_cutoff_egfr     INTEGER,
  dose_renal_adjustment TEXT,
  mrp_inr_30tabs        NUMERIC(10,2),
  nlem_status           TEXT CHECK (nlem_status IN ('essential','non-essential','not_listed')),
  insurance_status      TEXT CHECK (insurance_status IN ('pmjay_covered','partial','out_of_pocket')),
  pmjay_price_inr       NUMERIC(10,2),
  is_affordable         BOOLEAN DEFAULT FALSE,
  notes                 TEXT,
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- 2. DRUG INTERACTIONS (condition-agnostic pairs)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS drug_interactions (
  id              TEXT PRIMARY KEY,
  drug_a          TEXT NOT NULL REFERENCES drugs(id),
  drug_b          TEXT NOT NULL REFERENCES drugs(id),
  severity        TEXT NOT NULL CHECK (severity IN ('minor','moderate','major','contraindicated')),
  mechanism       TEXT NOT NULL,
  clinical_effect TEXT NOT NULL,
  management      TEXT NOT NULL,
  evidence_source TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast lookup
CREATE INDEX IF NOT EXISTS idx_interactions_drug_a ON drug_interactions(drug_a);
CREATE INDEX IF NOT EXISTS idx_interactions_drug_b ON drug_interactions(drug_b);

-- ─────────────────────────────────────────────────────────────
-- 3. INDIAN GUIDELINES (unified, multi-condition)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS indian_guidelines (
  id                   TEXT PRIMARY KEY,
  source               TEXT NOT NULL CHECK (source IN ('RSSDI','CSI','MoHFW','ICMR','ACC_AHA_India','ICS','API')),
  condition_category   TEXT NOT NULL CHECK (condition_category IN ('diabetes','cardiovascular','both','oncology','neurology','rheumatology')),
  topic                TEXT NOT NULL,
  recommendation       TEXT NOT NULL,
  evidence_level       TEXT CHECK (evidence_level IN ('A','B','C')),
  year                 INTEGER,
  key_tags             TEXT[] DEFAULT '{}',
  india_specific_note  TEXT,
  is_active            BOOLEAN DEFAULT TRUE,
  created_at           TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guidelines_source ON indian_guidelines(source);
CREATE INDEX IF NOT EXISTS idx_guidelines_condition ON indian_guidelines(condition_category);
CREATE INDEX IF NOT EXISTS idx_guidelines_tags ON indian_guidelines USING GIN(key_tags);

-- ─────────────────────────────────────────────────────────────
-- 4. HOSPITAL FORMULARY (hospital-specific drug availability)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS hospital_formulary (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  hospital_id         TEXT NOT NULL DEFAULT 'apollo_chennai',
  drug_id             TEXT NOT NULL REFERENCES drugs(id),
  is_available        BOOLEAN DEFAULT TRUE,
  hospital_price_inr  NUMERIC(10,2),
  stock_status        TEXT CHECK (stock_status IN ('in_stock','limited','out_of_stock')),
  notes               TEXT,
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_formulary_hospital ON hospital_formulary(hospital_id);
CREATE INDEX IF NOT EXISTS idx_formulary_drug ON hospital_formulary(drug_id);

-- ─────────────────────────────────────────────────────────────
-- 5. PATIENTS (demo patient scenarios)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS patients (
  id                   TEXT PRIMARY KEY,
  name                 TEXT NOT NULL,
  age                  INTEGER NOT NULL,
  gender               TEXT CHECK (gender IN ('male','female','other')),
  scenario_tag         TEXT NOT NULL,
  scenario_label       TEXT NOT NULL,
  condition_category   TEXT NOT NULL,
  risk_level           TEXT CHECK (risk_level IN ('low','medium','high','critical')),
  chief_complaint      TEXT,
  vitals               JSONB DEFAULT '{}',
  labs                 JSONB DEFAULT '{}',
  current_medications  TEXT[] DEFAULT '{}',
  history              TEXT[] DEFAULT '{}',
  comorbidities        TEXT[] DEFAULT '{}',
  social_context       TEXT,
  created_at           TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- 6. ANALYSIS LOG (AI call audit trail)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS analysis_log (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id      TEXT REFERENCES patients(id),
  model_used      TEXT,
  prompt_tokens   INTEGER,
  completion_tokens INTEGER,
  analysis_json   JSONB,
  safety_json     JSONB,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- Row Level Security (basic — customize per your auth setup)
-- ─────────────────────────────────────────────────────────────
ALTER TABLE drugs ENABLE ROW LEVEL SECURITY;
ALTER TABLE drug_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE indian_guidelines ENABLE ROW LEVEL SECURITY;
ALTER TABLE hospital_formulary ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE analysis_log ENABLE ROW LEVEL SECURITY;

-- Public read access for reference tables
CREATE POLICY "Public read drugs" ON drugs FOR SELECT USING (true);
CREATE POLICY "Public read interactions" ON drug_interactions FOR SELECT USING (true);
CREATE POLICY "Public read guidelines" ON indian_guidelines FOR SELECT USING (true);
CREATE POLICY "Public read formulary" ON hospital_formulary FOR SELECT USING (true);
CREATE POLICY "Public read patients" ON patients FOR SELECT USING (true);

-- Insert/update only from service role (backend)
CREATE POLICY "Service write drugs" ON drugs FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service write interactions" ON drug_interactions FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service write guidelines" ON indian_guidelines FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service write patients" ON patients FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service write log" ON analysis_log FOR ALL USING (auth.role() = 'service_role');
