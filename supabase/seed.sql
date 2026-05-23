-- ============================================================
-- BRAHMO India Clinical AI — Seed Data
-- 30+ Indian drugs, 20+ interactions, full guidelines, patients
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- DRUGS
-- ─────────────────────────────────────────────────────────────
INSERT INTO drugs VALUES
('metformin','Metformin',ARRAY['Glycomet','Glucophage','Obimet','Walaphage'],'Biguanide','diabetes',ARRAY['T2DM first-line','Insulin resistance'],ARRAY['eGFR <30','Acute heart failure','Contrast media within 48h'],30,'Reduce dose at eGFR 30-45; STOP at eGFR <30',28,'essential','pmjay_covered',22,true,'Most affordable antidiabetic; ₹28/month. NLEM listed.'),
('glimepiride','Glimepiride',ARRAY['Amaryl','Glimpid','Glimisave','Zoryl'],'Sulfonylurea','diabetes',ARRAY['T2DM add-on to metformin'],ARRAY['eGFR <30','Hepatic failure','Professional drivers'],30,'Use with extreme caution at eGFR <45',45,'essential','pmjay_covered',35,true,'⚠️ High hypoglycemia risk for drivers. Prefer alternatives.'),
('pioglitazone','Pioglitazone',ARRAY['Actos','Pioz','Piozone','Glizone'],'Thiazolidinedione','diabetes',ARRAY['T2DM add-on','Insulin sensitizer'],ARRAY['Heart Failure ANY class','Bladder cancer','Active hepatic disease'],NULL,NULL,85,'non-essential','partial',NULL,true,'⛔ ABSOLUTE CONTRAINDICATION IN HEART FAILURE.'),
('teneligliptin','Teneligliptin',ARRAY['Tendia','Tenexa','Ziten','Glipten'],'DPP-4 Inhibitor','diabetes',ARRAY['T2DM','Elderly','CKD patients'],ARRAY['Pancreatitis history'],15,'Safe until eGFR <15; India-developed',380,'non-essential','partial',290,false,'Indigenously developed in India. Safe in CKD.'),
('empagliflozin','Empagliflozin',ARRAY['Jardiance','Empaglu','Luzucca'],'SGLT2 Inhibitor','both',ARRAY['T2DM with CVD','HFrEF','CKD protection'],ARRAY['eGFR <20','T1DM','DKA'],20,'10mg for glycemic only if eGFR ≥45; cardiac/renal to eGFR 20',1680,'non-essential','out_of_pocket',NULL,false,'EMPA-REG: 38% HHF reduction. PREFERRED in HFrEF.'),
('dapagliflozin','Dapagliflozin',ARRAY['Forxiga','Dapaford','Dapazol'],'SGLT2 Inhibitor','both',ARRAY['T2DM with CVD','HFrEF','CKD'],ARRAY['eGFR <25 for DM','T1DM','Active bladder cancer'],25,'Continue for HF/CKD to eGFR 25',1560,'non-essential','out_of_pocket',NULL,false,'DAPA-HF: 26% reduction HHF+CV death in HFrEF.'),
('vildagliptin','Vildagliptin',ARRAY['Galvus','Zomelis','Vidaglip'],'DPP-4 Inhibitor','diabetes',ARRAY['T2DM','Safe in CKD'],ARRAY['Severe hepatic impairment'],15,'50mg OD if eGFR <50',420,'non-essential','partial',NULL,false,'50mg OD (not BD) if eGFR <50'),
('sitagliptin','Sitagliptin',ARRAY['Januvia','Istavel','Istamet'],'DPP-4 Inhibitor','diabetes',ARRAY['T2DM'],ARRAY['Severe renal without dose adjust'],15,'Dose reduce: 50mg at eGFR 30-50; 25mg at eGFR <30',680,'non-essential','partial',NULL,false,'Most studied DPP4i.'),
('insulin_glargine','Insulin Glargine',ARRAY['Lantus','Glaritus','Basalin'],'Basal Insulin','diabetes',ARRAY['Uncontrolled T2DM','HbA1c >10%'],ARRAY['Hypoglycemia'],NULL,NULL,890,'essential','pmjay_covered',450,false,'NLEM listed. Glaritus is biosimilar at ₹480.'),
('ramipril','Ramipril',ARRAY['Cardace','Hopace','Ramace','Corpril'],'ACE Inhibitor','cardiovascular',ARRAY['Post-MI','HFrEF','Diabetic nephropathy','Hypertension'],ARRAY['Bilateral RAS','Pregnancy','Hyperkalemia K>5.5','Angioedema'],10,'Reduce at eGFR 10-30; monitor K+',65,'essential','pmjay_covered',48,true,'NLEM. HOPE trial. First-line post-MI.'),
('enalapril','Enalapril',ARRAY['Envas','Enam','Pranol'],'ACE Inhibitor','cardiovascular',ARRAY['Hypertension','HFrEF','Post-MI'],ARRAY['Bilateral RAS','Pregnancy','Angioedema'],10,NULL,48,'essential','pmjay_covered',NULL,true,'NLEM listed.'),
('telmisartan','Telmisartan',ARRAY['Telma','Tazloc','Cresar','Telsar'],'ARB','cardiovascular',ARRAY['Hypertension','Diabetic nephropathy','CV risk reduction'],ARRAY['Bilateral RAS','Pregnancy','Hyperkalemia K>5.5'],10,'Use with caution at low eGFR',78,'non-essential','pmjay_covered',60,true,'ONTARGET trial. PPARγ activity.'),
('losartan','Losartan',ARRAY['Losar','Losacar','Repace','Covance'],'ARB','cardiovascular',ARRAY['Hypertension','Diabetic nephropathy','HFrEF ACEi intolerant'],ARRAY['Pregnancy','Bilateral RAS'],NULL,NULL,58,'essential','pmjay_covered',NULL,true,'NLEM. LIFE trial. Uricosuric.'),
('atorvastatin','Atorvastatin',ARRAY['Lipitor','Atorva','Storvas','Aztor'],'Statin High-intensity','cardiovascular',ARRAY['Post-ACS','Primary prevention','Diabetic dyslipidemia'],ARRAY['Active liver disease','Pregnancy','Myopathy'],NULL,NULL,95,'essential','pmjay_covered',70,true,'NLEM. Post-ACS: 40-80mg. Target LDL <70 in post-MI.'),
('rosuvastatin','Rosuvastatin',ARRAY['Crestor','Rozavel','Rosutor'],'Statin High-intensity','cardiovascular',ARRAY['Dyslipidemia','Post-ACS','High CV risk'],ARRAY['Active liver disease','Pregnancy','eGFR <30 (10mg max)'],30,'Max 10mg/day if eGFR <30',118,'non-essential','partial',NULL,true,'JUPITER trial.'),
('aspirin','Aspirin Low Dose',ARRAY['Ecosprin','Aspocid','Disprin'],'Antiplatelet','cardiovascular',ARRAY['STEMI','Post-ACS','Established CVD'],ARRAY['Active peptic ulcer','Bleeding disorders'],NULL,NULL,18,'essential','pmjay_covered',NULL,true,'NLEM. ₹18/month. Universal standard.'),
('clopidogrel','Clopidogrel',ARRAY['Plavix','Clopivas','Deplatt','Clopilet'],'P2Y12 Antiplatelet','cardiovascular',ARRAY['ACS','Post-PCI DAPT','AF'],ARRAY['Active bleeding','Severe hepatic impairment'],NULL,NULL,88,'essential','pmjay_covered',NULL,true,'NLEM. DAPT for 12 months post-ACS.'),
('ticagrelor','Ticagrelor',ARRAY['Brilinta','Ticavel','Ticard'],'P2Y12 Antiplatelet','cardiovascular',ARRAY['ACS preferred','Post-STEMI high ischemic risk'],ARRAY['Active bleeding','Prior ICH','Severe hepatic'],NULL,NULL,2100,'non-essential','out_of_pocket',NULL,false,'PLATO trial: superior to clopidogrel. ₹2100/month.'),
('carvedilol','Carvedilol',ARRAY['Cardivas','Carca','Carvedil'],'Non-selective BB + Alpha1','cardiovascular',ARRAY['HFrEF mortality','Post-MI','Hypertension'],ARRAY['Acute decompensated HF','AV block','Asthma'],NULL,NULL,98,'non-essential','pmjay_covered',NULL,true,'COPERNICUS: 35% mortality reduction HFrEF.'),
('metoprolol','Metoprolol Succinate ER',ARRAY['Betaloc ZOK','Metolar XR','Starpress XL'],'Cardioselective BB','cardiovascular',ARRAY['HFrEF','Post-MI','AF rate control','HTN'],ARRAY['Acute decompensated HF','Severe bradycardia'],NULL,NULL,112,'non-essential','pmjay_covered',NULL,true,'MERIT-HF trial. Use ER for HF.'),
('bisoprolol','Bisoprolol',ARRAY['Concor','Biselect','Bisocar'],'Cardioselective BB','cardiovascular',ARRAY['HFrEF','Hypertension','AF rate control'],ARRAY['Acute decompensated HF','Severe asthma'],NULL,NULL,88,'non-essential','pmjay_covered',NULL,true,'CIBIS-II: 34% mortality HFrEF.'),
('spironolactone','Spironolactone',ARRAY['Aldactone','Spiromide','Lasilactone'],'MRA','cardiovascular',ARRAY['HFrEF EF ≤35%','Resistant HTN','Hyperaldosteronism'],ARRAY['K+ >5.0','eGFR <30','Concurrent ACEi+ARB'],30,'Monitor K+ closely',52,'essential','pmjay_covered',NULL,true,'RALES: 30% mortality HFrEF. ⚠️ Hyperkalemia risk.'),
('eplerenone','Eplerenone',ARRAY['Inspra','Eplear'],'Selective MRA','cardiovascular',ARRAY['Post-MI HF','HFrEF with gynecomastia'],ARRAY['K+ >5.0','eGFR <30'],30,NULL,485,'non-essential','partial',NULL,false,'EPHESUS. Less gynecomastia than spironolactone.'),
('furosemide','Furosemide',ARRAY['Lasix','Frumil','Frusenex'],'Loop Diuretic','cardiovascular',ARRAY['Acute decompensated HF','Chronic HF','Edema'],ARRAY['Anuria','Pre-renal AKI','Hypovolemia'],NULL,NULL,22,'essential','pmjay_covered',NULL,true,'NLEM. Symptom relief. Does NOT improve survival.'),
('warfarin','Warfarin',ARRAY['Warf','Coumadin','Sofarin'],'Vitamin K Antagonist','cardiovascular',ARRAY['AF anticoagulation','Mechanical valve','DVT/PE'],ARRAY['Active bleeding','Pregnancy','Poor INR monitoring'],NULL,NULL,38,'essential','pmjay_covered',NULL,true,'NLEM. Requires regular INR monitoring.'),
('rivaroxaban','Rivaroxaban',ARRAY['Xarelto','Rivoflow'],'DOAC Factor Xa','cardiovascular',ARRAY['AF anticoagulation','DVT/PE','Post-ACS low dose'],ARRAY['Severe renal CrCl <15','Active significant bleeding'],15,NULL,2580,'non-essential','out_of_pocket',NULL,false,'ROCKET-AF. No monitoring needed but expensive.'),
('apixaban','Apixaban',ARRAY['Eliquis','Apigat','Apikorc'],'DOAC Factor Xa','cardiovascular',ARRAY['AF anticoagulation preferred','DVT/PE'],ARRAY['Active significant bleeding','Severe hepatic'],15,NULL,2900,'non-essential','out_of_pocket',NULL,false,'ARISTOTLE: superior to warfarin. Safest DOAC in CKD.'),
('amlodipine','Amlodipine',ARRAY['Stamlo','Amlip','Amlopin','Norvasc'],'CCB DHP','cardiovascular',ARRAY['Hypertension','Stable angina'],ARRAY['Cardiogenic shock','Unstable angina alone'],NULL,NULL,32,'essential','pmjay_covered',NULL,true,'NLEM. ASCOT trial. ₹32/month.'),
('sacubitril_valsartan','Sacubitril/Valsartan',ARRAY['Vymada','Sacuval'],'ARNI','cardiovascular',ARRAY['HFrEF EF ≤40%','Superior to ACEi HFrEF'],ARRAY['Concurrent ACEi 36hr washout','Angioedema history ACEi','Pregnancy','eGFR <30'],30,NULL,2200,'non-essential','out_of_pocket',NULL,false,'PARADIGM-HF: 20% mortality vs enalapril. Preferred HFrEF.'),
('glipizide','Glipizide',ARRAY['Glucotrol','Dipizide'],'Sulfonylurea shorter-acting','diabetes',ARRAY['T2DM'],ARRAY['eGFR <10','Hepatic failure'],10,NULL,38,'non-essential','partial',NULL,true,'Shorter duration; slightly safer occupationally.')
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────
-- DRUG INTERACTIONS
-- ─────────────────────────────────────────────────────────────
INSERT INTO drug_interactions VALUES
('int001','ramipril','spironolactone','major','Both increase K+ retention via different mechanisms','Severe hyperkalemia (K+ >6.0 mEq/L) — life-threatening arrhythmias','Monitor K+ at baseline, 1w, 1m; target K+ <5.0; reduce doses if K+ rises; avoid in CKD',NULL),
('int002','telmisartan','spironolactone','major','ARB blocks angiotensin II, MRA blocks aldosterone — dual K+ retention','Hyperkalemia especially in CKD','Monitor K+ every 2 weeks initially; hold MRA if K+ >5.5',NULL),
('int003','metformin','furosemide','moderate','Loop diuretic → volume depletion → reduced renal perfusion → lactic acidosis risk','Lactic acidosis risk if severe dehydration','Monitor renal function; hold metformin if acute illness or AKI',NULL),
('int004','glimepiride','ramipril','moderate','ACE inhibitors enhance insulin sensitivity, potentiate sulfonylurea hypoglycemia','Increased hypoglycemia risk especially in elderly','Monitor blood glucose; educate patient; consider dose reduction',NULL),
('int005','aspirin','clopidogrel','moderate','Dual antiplatelet — additive platelet inhibition','Increased bleeding risk. DAPT indicated post-ACS for 12 months','Add PPI; monitor for bleeding; defined duration 12 months',NULL),
('int006','ticagrelor','aspirin','moderate','Dual antiplatelet; ticagrelor inhibits adenosine reuptake','Increased bleeding; aspirin >100mg reduces ticagrelor efficacy','Use aspirin 75mg ONLY with ticagrelor; mandatory PPI',NULL),
('int007','warfarin','aspirin','major','Additive antithrombotic + aspirin causes GI mucosal damage','Major bleeding risk (GI and intracranial)','Combination only if specific indication; mandatory PPI; close INR monitoring',NULL),
('int009','pioglitazone','furosemide','major','Pioglitazone causes Na+/water retention independent of loop diuretic','Worsening fluid overload in HF; furosemide less effective','CONTRAINDICATED combination in HF — stop pioglitazone',NULL),
('int010','pioglitazone','carvedilol','major','Pioglitazone worsens fluid retention in HFrEF despite carvedilol benefits','Acute HF decompensation; weight gain; pulmonary edema','ABSOLUTE CONTRAINDICATION — pioglitazone in any NYHA HF class. Stop immediately.',NULL),
('int012','ramipril','telmisartan','contraindicated','Dual RAAS blockade — additive hyperkalemia and AKI risk','AKI, severe hyperkalemia, hypotension — no proven CV benefit','AVOID combination (ONTARGET trial: harm without benefit). Use ONE agent only.',NULL),
('int014','empagliflozin','furosemide','moderate','Both cause volume depletion (osmotic + loop diuresis)','Dehydration, AKI, hypotension especially in elderly','Monitor renal function; may need furosemide dose reduction; educate on hydration',NULL),
('int017','carvedilol','glimepiride','moderate','Beta-blockers mask tachycardia warning sign of hypoglycemia','Masked hypoglycemia; sweating preserved','Educate patient: sweating is reliable sign; use glucometer; carvedilol preferred over propranolol',NULL),
('int019','empagliflozin','insulin_glargine','moderate','SGLT2i reduces glucose independently; additive glucose lowering','Increased hypoglycemia risk + DKA risk if insulin cut aggressively','Reduce insulin 10-20% when adding SGLT2i; monitor closely; never stop insulin abruptly',NULL),
('int020','sacubitril_valsartan','ramipril','contraindicated','ARNI contains ARB; concurrent ACEi leads to dual RAAS + neprilysin inhibition → angioedema','Life-threatening angioedema; severe hypotension','MANDATORY 36-hour washout from ACEi before starting ARNI. NEVER combine.',NULL),
('int021','rivaroxaban','aspirin','major','Dual antithrombotic; rivaroxaban inhibits Xa, aspirin COX-1','Significantly increased major bleeding','Combination only post-ACS (2.5mg BD + aspirin 75mg); mandatory PPI',NULL),
('int022','furosemide','spironolactone','minor','Complementary diuretic mechanisms','Beneficial synergy in HF; monitor for over-diuresis','Standard HF combination; monitor weight, creatinine, electrolytes weekly',NULL),
('int023','dapagliflozin','furosemide','moderate','Osmotic + loop diuresis','Volume depletion, AKI risk','Reduce furosemide 25% if initiating dapagliflozin in stable HF',NULL)
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────
-- INDIAN GUIDELINES
-- ─────────────────────────────────────────────────────────────
INSERT INTO indian_guidelines VALUES
('rssdi001','RSSDI','diabetes','First-Line T2DM Therapy','Metformin remains the first-line agent for T2DM in India unless contraindicated.','A',2023,ARRAY['first-line','metformin','glycemic-target'],'Metformin is NLEM-listed at ₹28/month. CGHS/PM-JAY coverage available.'),
('rssdi002','RSSDI','diabetes','Glycemic Targets India','Target HbA1c <7.0% for most adults. Relax to <8.0% for elderly, frail, or long disease duration.','A',2023,ARRAY['glycemic-target','elderly','individualization'],'Indian phenotype: T2DM occurs 10 years earlier, at lower BMI.'),
('rssdi003','RSSDI','diabetes','SGLT2 Inhibitors in T2DM with CVD','SGLT2 inhibitors preferred add-on in T2DM with established CVD, HF, or CKD beyond glycemic benefit.','A',2023,ARRAY['SGLT2i','CVD','HF','CKD','cardioprotection'],'Higher cost (₹1500-1700/month) limits affordability. PM-JAY coverage varies.'),
('rssdi004','RSSDI','diabetes','T2DM Management in CKD','CKD Stage 3a-3b: Metformin at 500mg BD max. Stop at eGFR <30. Prefer DPP-4i or SGLT2i.','B',2023,ARRAY['CKD','metformin-dose','DPP4i','SGLT2i'],'Teneligliptin (India-developed) has favorable CKD profile.'),
('rssdi005','RSSDI','diabetes','Pioglitazone Contraindication','Pioglitazone ABSOLUTELY CONTRAINDICATED in any class of heart failure (NYHA I-IV).','A',2023,ARRAY['pioglitazone','heart-failure','contraindication','safety'],'Pioglitazone still widely prescribed in India — awareness critical.'),
('rssdi006','RSSDI','diabetes','Sulfonylurea Safety Occupational Risk','Sulfonylureas carry significant hypoglycemia risk. In drivers/heavy machinery operators use DPP-4i/SGLT2i.','B',2023,ARRAY['sulfonylurea','hypoglycemia','occupational','driver-safety'],'India has 20+ million commercial drivers. RSSDI recommends avoiding glibenclamide entirely.'),
('rssdi007','RSSDI','diabetes','Insulin Initiation','Consider insulin when: HbA1c >10% on 2+ OHAs, symptomatic hyperglycemia, acute illness, surgery.','A',2023,ARRAY['insulin','initiation-criteria','HbA1c'],'Insulin stigma high in India. Address myths about complications.'),
('rssdi008','RSSDI','diabetes','Diabetes + HF: SGLT2 Inhibitor','In T2DM with HFrEF, SGLT2 inhibitors provide dual benefit: glycemic + 25-38% reduction in HHF.','A',2023,ARRAY['SGLT2i','HFrEF','overlap','empagliflozin','glycemic-cardiac'],'Most important guideline for overlap T2DM+HF patients. Replaces pioglitazone.'),
('csi001','CSI','cardiovascular','STEMI Primary PCI','Primary PCI within 90 minutes of first medical contact is preferred reperfusion for STEMI.','A',2022,ARRAY['STEMI','primary-PCI','reperfusion','door-to-balloon'],'Many tier-2/3 cities lack 24/7 PCI. Streptokinase (NLEM) vs Tenecteplase.'),
('csi002','CSI','cardiovascular','Post-ACS Antiplatelet Therapy India','DAPT for 12 months: Aspirin 75mg + Ticagrelor 90mg BD (preferred) or Clopidogrel 75mg.','A',2022,ARRAY['DAPT','post-ACS','ticagrelor','clopidogrel','aspirin'],'Ticagrelor preferred but ₹2100/month. For PM-JAY: Clopidogrel (NLEM, ₹88) acceptable.'),
('csi003','CSI','cardiovascular','HFrEF GDMT in India','GDMT for HFrEF: (1) ACEi/ARB or ARNI, (2) Beta-blocker, (3) MRA, (4) SGLT2 inhibitor. All 4 if tolerated.','A',2023,ARRAY['HFrEF','GDMT','4-pillars','ACEi','beta-blocker','MRA','SGLT2i'],'ARNI at ₹2200/month challenging. CGHS patients: upgrade. PM-JAY: ACEi (₹65) standard.'),
('csi004','CSI','cardiovascular','AF Anticoagulation CHA2DS2-VASc','Anticoagulate if score ≥2 male, ≥3 female. DOACs preferred over warfarin.','A',2022,ARRAY['AF','CHA2DS2-VASc','anticoagulation','DOAC','warfarin','stroke-prevention'],'DOACs expensive. Warfarin (₹38) with INR monitoring remains standard in resource-limited settings.'),
('csi005','CSI','cardiovascular','Statins Post-ACS India','High-intensity statin post-ACS: Atorvastatin 40-80mg or Rosuvastatin 20-40mg. Target LDL <70 mg/dL.','A',2022,ARRAY['statin','post-ACS','LDL-target','high-intensity'],'Atorvastatin 40mg ≈ ₹95/month. Statin non-adherence >50% at 1-year — address adherence.'),
('csi006','CSI','cardiovascular','Hypertension Post-ACS','Post-ACS BP target <130/80. Use ACEi/ARB + beta-blocker; add CCB if needed.','A',2022,ARRAY['hypertension','post-ACS','BP-target','ACEi','beta-blocker'],'Combination pills improve adherence in India — fewer tablets.'),
('csi007','CSI','cardiovascular','HF and Diabetes — Pioglitazone Contraindication','Pioglitazone and all TZDs ABSOLUTELY CONTRAINDICATED in Heart Failure.','A',2023,ARRAY['pioglitazone','TZD','HF','contraindication','safety-alert'],'CSI issued dedicated alert 2023 — TZDs still prescribed in HF.'),
('csi008','CSI','cardiovascular','Hyperkalemia Monitoring in HF','ACEi/ARB + MRA: Monitor K+ at baseline, 1w, 1m, then 3-monthly. STOP MRA if K+ >5.5.','A',2023,ARRAY['hyperkalemia','ACEi','MRA','spironolactone','monitoring'],'Serum K+ testing ₹150-300 in India. CKD patients need more frequent testing.'),
('mohfw001','MoHFW','diabetes','NLEM Essential Medicines Diabetes','NLEM includes: Metformin, Glibenclamide, Insulin (regular+NPH), Glargine, Aspirin.','A',2022,ARRAY['NLEM','essential-medicines','affordability','government-facility'],'NLEM medicines at Jan Aushadhi 50-90% cheaper. 8000+ Jan Aushadhi stores.'),
('mohfw002','MoHFW','cardiovascular','PM-JAY Cardiovascular Coverage','PM-JAY covers PCI, CABG, valve replacement up to ₹5 lakh/year.','C',2023,ARRAY['PM-JAY','insurance','PCI','CABG','coverage'],'670 million beneficiaries. 24,000+ empanelled hospitals. Check pmjay.gov.in.'),
('mohfw003','MoHFW','both','NCD Lifestyle Intervention India','Salt intake <5g/day (Indian average 10-12g/day). Reduce maida/white rice. Yoga first-line lifestyle.','B',2022,ARRAY['lifestyle','salt-restriction','Indian-diet','yoga','NCD'],'Indian diet high in salt, refined carbs, fried foods. Cultural dietary counseling needed.'),
('mohfw004','MoHFW','diabetes','Diabetes Complications Screening','Annual T2DM screening: dilated eye exam, foot exam, urine ACR, creatinine/eGFR, lipid profile, ECG.','A',2022,ARRAY['screening','retinopathy','nephropathy','neuropathy','foot-care'],'India has 77M diabetics. 40% have retinopathy at diagnosis.'),
('overlap001','RSSDI','both','T2DM + HFrEF Integrated Management','(1) STOP pioglitazone, (2) START empagliflozin 10mg, (3) Optimize GDMT, (4) Target HbA1c 7.5-8.0%.','A',2023,ARRAY['overlap','T2DM','HFrEF','empagliflozin','pioglitazone-stop','GDMT'],'EMPA-REG+EMPEROR-Reduced: empagliflozin reduces HHF 35% + CV death 25%.'),
('overlap002','CSI','both','Post-MI AF Antithrombotic Strategy','Triple therapy 1-6 months based on bleeding risk. Then dual (OAC + single antiplatelet). OAC alone after 12m.','A',2022,ARRAY['post-MI','AF','triple-therapy','OAC','antithrombotic'],'AUGUSTUS trial: apixaban superior to warfarin in this setting.'),
('overlap003','MoHFW','both','Referral Criteria Cardiology + Diabetology','Refer cardiology: EF <40%, symptomatic HF, ACS, complex arrhythmia, revascularization.','B',2022,ARRAY['referral','co-management','cardiology','diabetology','overlap'],'Apollo Chennai, Fortis, AIIMS have dedicated cardio-diabetes clinics.'),
('overlap004','RSSDI','both','CKD + T2DM + CVD Triple Overlap','SGLT2i: 30% renal endpoint reduction (CREDENCE). ACEi/ARB mandatory for proteinuria. Stop metformin eGFR <30.','A',2023,ARRAY['CKD','T2DM','CVD','triple-overlap','CREDENCE','renal-protection'],'India has 175M at risk for CKD. Diabetic nephropathy is #1 cause of dialysis.')
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────
-- PATIENTS
-- ─────────────────────────────────────────────────────────────
INSERT INTO patients VALUES
('p001','Ramesh Kumar',54,'male','FAILING_METFORMIN','Failing Metformin','diabetes','medium','Poor glycemic control on Metformin 1g BD for 18 months. HbA1c 9.2%.',
 '{"bp_systolic":138,"bp_diastolic":88,"heart_rate":82,"spo2":98,"weight_kg":84,"height_cm":168}',
 '{"hba1c":9.2,"fasting_glucose":198,"pp_glucose":286,"egfr":72,"creatinine":1.1,"potassium":4.2,"cholesterol_total":218,"ldl":142,"hdl":38,"triglycerides":210}',
 ARRAY['Metformin 1g BD','Amlodipine 5mg OD'],ARRAY['T2DM diagnosed 3 years ago','Hypertension 5 years'],ARRAY['Hypertension','Dyslipidemia'],
 'Office clerk, sedentary, income ₹35,000/month, has CGHS coverage'),
('p002','Kavitha Sundaram',62,'female','COMPLEX_CKD','Complex with CKD','both','high','T2DM + CKD Stage 3b + Hypertension. eGFR declining. HbA1c 8.7%.',
 '{"bp_systolic":152,"bp_diastolic":94,"heart_rate":76,"spo2":97,"weight_kg":71,"height_cm":158}',
 '{"hba1c":8.7,"fasting_glucose":182,"pp_glucose":248,"egfr":32,"creatinine":1.9,"potassium":5.1,"urine_acr":340,"hemoglobin":10.8}',
 ARRAY['Metformin 500mg BD','Telmisartan 40mg OD','Atorvastatin 20mg OD'],ARRAY['T2DM 10 years','CKD 3b detected 2 years ago','HTN 12 years'],ARRAY['CKD Stage 3b','Proteinuria','Hypertension','Dyslipidemia'],
 'Retired schoolteacher, widow, income ₹18,000/month (pension), PM-JAY eligible'),
('p003','Murugesan Pillai',47,'male','AUTO_DRIVER','Auto-driver Occupational Context','diabetes','medium','T2DM, HbA1c 8.1%. Driving auto-rickshaw 12hrs/day. Hypoglycemia risk while driving.',
 '{"bp_systolic":128,"bp_diastolic":82,"heart_rate":78,"spo2":99,"weight_kg":72,"height_cm":165}',
 '{"hba1c":8.1,"fasting_glucose":164,"pp_glucose":218,"egfr":84,"creatinine":0.9,"potassium":4.0,"cholesterol_total":184,"ldl":112,"hdl":40}',
 ARRAY['Metformin 500mg BD','Glimepiride 2mg OD'],ARRAY['T2DM diagnosed 4 years ago'],ARRAY[],
 'Auto-rickshaw driver, irregular meals, income ₹15,000/month, no insurance, hypoglycemia at wheel concern'),
('p004','Balakrishnan Iyer',58,'male','ACUTE_STEMI','Acute STEMI','cardiovascular','critical','Severe crushing chest pain 90 mins, radiation to left arm. ECG: ST elevation V1-V4.',
 '{"bp_systolic":96,"bp_diastolic":64,"heart_rate":108,"spo2":92,"weight_kg":78,"height_cm":170}',
 '{"troponin":12.4,"creatinine":1.1,"egfr":68,"potassium":3.9,"hemoglobin":13.8,"cholesterol_total":224,"ldl":158}',
 ARRAY['Aspirin 75mg OD (pre-existing)'],ARRAY['Hypertension 8 years','Smoker 20 pack-years','Family history of CAD'],ARRAY['Hypertension','Smoking'],
 'Bank manager, income ₹80,000/month, corporate insurance, family present'),
('p005','Meenakshi Raghavan',68,'female','POST_MI_AF','Post-MI + Atrial Fibrillation','cardiovascular','high','3 months post-STEMI, now in persistent AF. CHA2DS2-VASc calculation needed.',
 '{"bp_systolic":118,"bp_diastolic":72,"heart_rate":92,"spo2":96,"weight_kg":62,"height_cm":155}',
 '{"egfr":54,"creatinine":1.3,"potassium":4.3,"hemoglobin":11.2,"inr":1.1,"cholesterol_total":178,"ldl":98,"hdl":44}',
 ARRAY['Aspirin 75mg OD','Clopidogrel 75mg OD','Atorvastatin 80mg OD','Ramipril 5mg OD','Metoprolol 25mg BD'],ARRAY['STEMI anterior 3 months ago','PCI done','HTN','Diabetes mellitus'],ARRAY['Post-STEMI','Atrial Fibrillation','Hypertension','Diabetes'],
 'Retired housewife, widowed, income ₹12,000/month children support, PM-JAY eligible'),
('p006','Subramaniam Natarajan',61,'male','DIABETES_HF','Diabetes + Heart Failure Overlap','both','critical','T2DM + HFrEF EF 35%. On Pioglitazone — safety review required. HbA1c 9.8%.',
 '{"bp_systolic":108,"bp_diastolic":68,"heart_rate":88,"spo2":94,"weight_kg":79,"height_cm":167}',
 '{"hba1c":9.8,"fasting_glucose":214,"pp_glucose":298,"egfr":48,"creatinine":1.6,"potassium":5.3,"bnp":820,"hemoglobin":11.6,"cholesterol_total":168,"ldl":94,"hdl":32}',
 ARRAY['Pioglitazone 30mg OD','Metformin 500mg OD','Furosemide 40mg OD','Spironolactone 25mg OD','Carvedilol 3.125mg BD'],ARRAY['T2DM 12 years','HFrEF EF 35% ischemic','CKD Stage 3a','Anterior MI 2 years ago'],ARRAY['HFrEF EF 35%','CKD Stage 3a','T2DM','Post-MI'],
 'Retired government employee, income ₹25,000/month pension, CGHS coverage, wife caregiver')
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────
-- HOSPITAL FORMULARY (Apollo Chennai)
-- ─────────────────────────────────────────────────────────────
INSERT INTO hospital_formulary (hospital_id, drug_id, is_available, hospital_price_inr, stock_status)
SELECT 'apollo_chennai', id, true,
  CASE WHEN mrp_inr_30tabs IS NOT NULL THEN mrp_inr_30tabs * 0.9 ELSE NULL END,
  'in_stock'
FROM drugs
ON CONFLICT DO NOTHING;
