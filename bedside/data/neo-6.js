/* Learn BedSide review: Neonatology, Bed 6.
   Written from the note of 10/12/2026 (DOL 46). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-6"] = {
  title: "Neonate (girl), DOL 46, born at 30+6 weeks, BW 1.06 kg",
  basedOn: "Note of 10/12/2026 (consultant Dr Agaba and team)",
  reviewed: "11 Dec 2026",

  summary: "Girl born by caesarean at 30+6 weeks for maternal pre-eclampsia, BW 1.06 kg, Apgar 8-9-9, no maternal infection risk factors. Course so far: RDS (resolved), late-onset sepsis with Klebsiella (CRP 127 on 01/12, now 21, on ciprofloxacin day 10), vomiting, IVH grade II (02/12), and a fluconazole course (day 11-12). Today she is stable on room air (SpO₂ 95%, HR 144, RR 42, T 36.6), alert, abdomen soft. The main open issue is growth: 1.365 kg on 10/12, with only about 3 g/kg/day gained since 16/11 against a target of 15-20. Feeds have been raised to about 175 mL/kg/day and fortified.",

  findings: [
    { t: "Growth is the main problem.", d: "About 2.7 g/kg/day since 16/11 (85 g in 24 days). The target is 15-20 g/kg/day, and weights are only taken twice a week." },
    { t: "Feed volume is now in range.", d: "30 mL every 3 h is 176 mL/kg/day at 1.365 kg, matching the 175 in the plan. Fortification to 0.8 kcal/mL goes beyond the protocol's table (0.73)." },
    { t: "Ciprofloxacin matches the protocol dose but the plan is incomplete.", d: "13 mg is 9.5 mg/kg/dose (protocol 10). Route, culture source, lumbar puncture and stop date are not written." },
    { t: "Fluconazole is outside the protocols", d: "and the note says both day 12 and day 11. Indication and dose are not recorded." },
    { t: "Several results are not on the problem list.", d: "Albumin 21, magnesium 0.6, urea 1.2, WBC up to 17.7, platelets 451, Hb down to 9.4." },
    { t: "Corrected age looks about a week too high.", d: "Note says 38+2; 30+6 plus 46 days is about 37+3." }
  ],

  confirm: [
    { q: "What is the corrected age?", why: "The note gives CGA 38+2. Birth at 30+6 and DOL 46 gives about **37+3** (37+2 if the day of birth is DOL 1). Corrected age sets the timing of the ROP screen, the cranial ultrasound follow-up and discharge planning." },
    { q: "What was the feed volume before the increase, and what does '1.5 mL' refer to?", why: "30 mL q3h already equals 176 mL/kg/day at 1.365 kg, which is the '175 mL/kg/day' in the plan. If a further rise is intended, 180-200 mL/kg/day is about 31-34 mL q3h. 'KCL/ML' is read as kcal/mL, and '1.5 mL' as formula added per 30 mL feed." },
    { q: "Ciprofloxacin: route, culture source, lumbar puncture, and the planned stop date?", why: "The note does not say IV or oral, which specimen grew Klebsiella, or whether CSF was examined. These decide the duration (7-14 days if meningitis is excluded; 14 days or more if not; 21 days if Gram-negative meningitis)." },
    { q: "Fluconazole: day 11 or day 12? Prophylaxis or treatment? Dose?", why: "The 'ON' list says D12 and the plan says D11. A treatment course for a fungal infection is 14 days in the protocol (a positive culture is needed); prophylaxis is not covered. No dose is written." },
    { q: "What is the strength of the Fercefol syrup, and was the multivitamin stopped on purpose?", why: "1 mL once daily cannot be converted to mg/kg of elemental iron without the strength. 'Keep only vitamin D 400 IU' implies the multivitamin is stopped." },
    { q: "Which rows are undated, and was there a transfusion?", why: "The weight 1.225 kg (+22 g/kg/day) and the CRP 21 line have no date, and one date reads '01/12/20206'. 'Hb 12 from 6.1' on 23/11 suggests a transfusion; the date and volume are not recorded." },
    { q: "ROP: has she been screened, and what was found? When was the first head scan?", why: "'ROP' is on the problem list with no zone, stage or date. IVH grade II is dated 02/12 (DOL 38); earlier scans are not mentioned." },
    { q: "Head circumference and length?", why: "Neither is in the note. Head growth matters after an IVH, and weekly plotting is in the protocol." }
  ],

  numbers: [
    { label: "Gestation / corrected age", value: "30+6 at birth; about 37+3 now", note: "Note states 38+2. Please confirm." },
    { label: "Weight (10/12)", value: "1.365 kg (BW 1.06 kg)", note: "Above birth weight, so current weight is used for calculations." },
    { label: "Weight gain, 12/11 to 10/12", value: "+240 g in 28 days = 8.6 g/day = about 6.9 g/kg/day", note: "Includes the early catch-up." },
    { label: "Weight gain, 16/11 to 10/12", value: "+85 g in 24 days = 3.5 g/day = about 2.7 g/kg/day", note: "This is the recent trend." },
    { label: "Weight gain, 02/12 to 10/12", value: "+35 g in 8 days = about 3.2 g/kg/day", note: "Fell from 1.33 to 1.315 on 07/12, then +50 g in 3 days." },
    { label: "Weight gain target", value: "15-20 g/kg/day = 20-27 g/day", note: "NNCP Table 6. Discharge criterion is 20 g/kg/day or more for 3 days (27 g/day)." },
    { label: "Current feeds", value: "30 mL q3h = 240 mL/day = 176 mL/kg/day", note: "Protocol enteral 160 (total 180) for under 1.5 kg from day 5." },
    { label: "If maximising", value: "180-200 mL/kg/day = 246-273 mL/day = 31-34 mL q3h", note: "NNCP allows this when weight gain is poor, if tolerated." },
    { label: "Fortification", value: "1.5 mL formula per 30 mL EBM = about 0.8 kcal/mL", note: "Protocol table stops at 0.73 kcal/mL (0.7 mL per 30 mL). 1.5 mL fits the same ratio extended." },
    { label: "Energy intake (estimate)", value: "about 118 kcal/kg/day on EBM alone; about 140 fortified", note: "Assumes EBM 0.67 kcal/mL. The protocol sets no kcal target." },
    { label: "Ciprofloxacin", value: "13 mg q12h = 9.5 mg/kg/dose (12.3 at BW)", note: "Protocol 10 mg/kg/dose = 13.7 mg at 1.365 kg. Day 10 on 10/12; day 14 is 14/12; day 21 is 21/12." },
    { label: "Iron range", value: "2-4 mg/kg/day = 2.7-5.5 mg/day elemental iron", note: "Cannot be matched to Fercefol 1 mL until its strength is known." },
    { label: "CRP trend", value: "13 (23/11), 127.3 (01/12), 21 (08/12)", note: "Down 83% from the peak. Protocol cut-off is above 1 mg/dL (10 mg/L); units need confirming." },
    { label: "WBC / Hb / platelets", value: "11.89 to 17.72 / 11.3 to 9.4 / 377 to 451", note: "Hb is above the transfusion thresholds (8.5 on respiratory support, 7.5 without, after 14 days)." },
    { label: "Other labs (01/12)", value: "Alb 21, Mg 0.6, urea 1.2, creat 40, Na 135, K 4.8", note: "Albumin, magnesium and urea are low; kidneys are fine." },
    { label: "Vitals", value: "SpO₂ 95% RA, HR 144, RR 42, T 36.6 °C, CRT 2 s", note: "All within the protocol's normal ranges." }
  ],

  problems: [
    {
      name: "Late-onset sepsis (NNS), Klebsiella, resolving, on ciprofloxacin day 10",
      status: "active",
      why: "No maternal infection risk factors, so this is hospital-acquired. CRP has fallen from 127 to 21 and she is stable, which fits 'resolving'. Two things do not fit neatly: the CRP is still above 1 mg/dL if the unit is mg/L, and the WBC rose from 11.9 to 17.7 as the CRP fell. The duration depends on whether meningitis was excluded.",
      ddx: [
        { dx: "Resolving bacterial sepsis (Klebsiella, sensitive to ciprofloxacin)", for: "CRP 127 to 21, afebrile, CRT 2 s, alert, vomiting settled, organism sensitive.", against: "CRP not yet normal; WBC higher on 08/12." },
        { dx: "Meningitis not excluded", for: "Gram-negative sepsis in a preterm baby; no LP is recorded; antibiotics beyond 48 h require it to be ruled out.", against: "Alert and active, no neurological signs described." },
        { dx: "Secondary fungal infection", for: "VLBW baby on prolonged antibiotics; she is already on fluconazole.", against: "No positive fungal culture is recorded." },
        { dx: "Reactive leukocytosis and thrombocytosis of recovery", for: "WBC 17.7 and platelets 451 as the infection settles; neutrophils were normal on 01/12.", against: "No differential is given for 08/12. (General knowledge)" },
        { dx: "Another focus (urine, bone or joint)", for: "Klebsiella can seed other sites.", against: "No local signs described." }
      ],
      check: [
        "Write the route (IV or oral), the specimen that grew Klebsiella, and the start and planned stop dates.",
        "Decide on an LP, or record why not. Without an LP the minimum is 14 days (day 14 is 14/12); Gram-negative meningitis would mean 21 days (21/12).",
        "Ask for a differential count with the next FBC and repeat CRP in about a week.",
        "Ciprofloxacin carries a warning for GI upset, rash, renal failure and seizures: watch for these."
      ],
      refs: [
        { d: "NNCP", t: "Table 11 (ciprofloxacin dose and cautions)", p: "55" },
        { d: "NNCP", t: "Table 12, antibiotic duration; Table 11 footnote 2 (rule out meningitis)", p: "55-56" },
        { d: "ETAT", t: "Table 16, duration of treatment", p: "51" }
      ]
    },
    {
      name: "Poor weight gain, with IUGR and VLBW",
      status: "active",
      why: "The early catch-up (+22 g/kg/day) hid a slow trend: about 2.7 g/kg/day over the last 24 days. The protocol's response is a stepwise one: maximise volume, then fortify. Low urea (1.2) and low albumin (21) hint that protein intake may be short, though albumin is also low in infection.",
      ddx: [
        { dx: "Inadequate energy or protein intake", for: "Volume was lower until recently; urea 1.2 and albumin 21 are low.", against: "Volume is now about 176 mL/kg/day and fortified." },
        { dx: "Catabolic effect of sepsis", for: "CRP 127 on 01/12, weights flat from 02/12 to 07/12.", against: "Gain was +50 g over the last 3 days as CRP fell." },
        { dx: "Feed intolerance or reflux losses", for: "Vomiting on 23/11; GERD is queried.", against: "Abdomen soft and non-distended; vomiting not described since." },
        { dx: "Anaemia", for: "Hb fell to 9.4.", against: "Above the transfusion thresholds; no tachycardia (HR 144)." },
        { dx: "Measurement variation", for: "Only 5 weights in 4 weeks, different times and possibly different scales.", against: "The overall trend is consistently low." },
        { dx: "Constitutional smallness (IUGR)", for: "BW 1.06 kg at 30+6 weeks; maternal pre-eclampsia.", against: "Does not explain a falling growth rate after birth." }
      ],
      check: [
        "Weigh daily at the same time (the protocol asks for daily weights). Use one scale.",
        "Plot weight, length and head circumference weekly on the preterm growth chart.",
        "Maximise volume first (180-200 mL/kg/day, at least 8 feeds) as tolerated, then fortify. Use hind-milk where possible.",
        "Review fortification tolerance daily (distension, vomiting, stool).",
        "Consider protein intake and a bone profile (calcium, phosphate, ALP). These are not in the protocols. (General practice)"
      ],
      refs: [
        { d: "NNCP", t: "§5.6 Weighing, Table 6 and poor weight gain steps", p: "23-24" },
        { d: "NNCP", t: "Appendix 4, enteral feed volumes", p: "90" },
        { d: "NNCP", t: "Appendix 8, breast milk fortification", p: "95" },
        { d: "GEN", t: "Protein intake and bone profile" }
      ]
    },
    {
      name: "Anaemia of prematurity",
      status: "watch",
      why: "Hb 12 on 23/11 (after 6.1), 11.3 on 01/12 and 9.4 on 08/12. A fall of 1.9 g/dL in a week is expected in a preterm baby after a transfusion and with blood sampling, but she is also growing slowly and on iron.",
      ddx: [
        { dx: "Physiological anaemia of prematurity with a post-transfusion fall", for: "Preterm, transfused (probably), repeated bloods.", against: "Hb was 6.1 earlier, so a very low nadir is possible." },
        { dx: "Blood sampling losses", for: "Several FBC, CRP and chemistry sets in two weeks.", against: "Not quantified." },
        { dx: "Infection-related marrow suppression", for: "Sepsis 8 days earlier.", against: "Platelets and WBC are high, not low." },
        { dx: "Iron deficiency", for: "Preterm, early in iron treatment.", against: "MCV 100 is not microcytic." }
      ],
      check: [
        "No transfusion criterion is met: after 14 days the threshold is 8.5 g/dL on significant respiratory support and 7.5 without. She is on room air.",
        "Repeat Hb in 1-2 weeks, minimise blood draws, and record any transfusion with its date.",
        "Confirm the iron dose in mg/kg of elemental iron."
      ],
      refs: [
        { d: "NNCP", t: "§11.1 Anaemia; Table 14 indications for transfusion", p: "60-61" },
        { d: "NNCP", t: "Prevention of anaemia (minimise phlebotomy)", p: "61" }
      ]
    },
    {
      name: "Results not on the problem list: low albumin, magnesium and urea; high WBC and platelets",
      status: "watch",
      why: "Albumin 21 g/L, magnesium 0.6 mmol/L and urea 1.2 mmol/L (01/12), WBC 17.72 and platelets 451 (08/12) appear in the labs but have no plan beside them. Most are explained by prematurity, recovery from sepsis and nutrition, but each should be re-checked once.",
      ddx: [
        { dx: "Low protein intake or sepsis (low albumin and urea)", for: "Poor weight gain; recent sepsis.", against: "Creatinine 40 is normal; no oedema is described." },
        { dx: "Low magnesium from vomiting, diuretics or poor intake", for: "Vomiting on 23/11 with K 3.3.", against: "K was 4.8 on 01/12; no drug cause listed." },
        { dx: "Reactive leukocytosis and thrombocytosis", for: "Recovery from infection; platelets 377 to 451.", against: "Needs a differential and a repeat to confirm the trend." }
      ],
      check: [
        "Repeat electrolytes with magnesium, calcium, phosphate and ALP on the next draw. These tests are not covered by the protocols. (General practice)",
        "Add albumin and a differential count; plan to repeat FBC in a week."
      ],
      refs: [
        { d: "GEN", t: "Interpretation of albumin, magnesium and reactive counts" }
      ]
    },
    {
      name: "Intraventricular haemorrhage, grade II (scan of 02/12)",
      status: "watch",
      why: "A grade II bleed seen at DOL 38 is late, and the note does not say whether an earlier scan was normal. The main thing to rule out is ventricular enlargement, so head growth and a repeat scan matter.",
      ddx: [],
      check: [
        "Record the date and result of every scan; repeat the cranial ultrasound to look for ventricular dilatation.",
        "Measure head circumference weekly (expected 0.5-1 cm/week) and look for a full fontanelle, poor feeding or new apnoea.",
        "Note that the protocol lists routine cranial ultrasound for babies born under 32 weeks where possible."
      ],
      refs: [
        { d: "NNCP", t: "§18.2 Cranial ultrasound under 32 weeks", p: "83" },
        { d: "NNCP", t: "Table 6, head circumference gain", p: "24" }
      ]
    },
    {
      name: "Retinopathy of prematurity (ROP): screening and follow-up",
      status: "watch",
      why: "Born at 30+6 weeks and 1.06 kg, with early oxygen exposure likely. The note lists ROP and 'ophthalmology follow up', but not a result. The protocol asks that preterm and LBW babies are screened, or booked, before discharge.",
      ddx: [],
      check: [
        "Write the date of the last eye examination, the finding (zone and stage) and the next appointment.",
        "If she has not been seen yet, book the screen now: the timing rules are not in the supplied protocols. (General practice)",
        "If oxygen is needed again, keep SpO₂ at 90-95%."
      ],
      refs: [
        { d: "NNCP", t: "§18.2 Discharge, ROP screening", p: "82-83" },
        { d: "NNCP", t: "Oxygen targets to prevent ROP", p: "34" }
      ]
    },
    {
      name: "Vomiting and possible GERD",
      status: "watch",
      why: "Vomiting was recorded on 23/11 with K 3.3, and 'GERD??' is queried. Feeds are now being increased and fortified, so the vomiting pattern should be watched closely. The protocols name GERD but give no treatment.",
      ddx: [
        { dx: "Feed intolerance during sepsis", for: "Vomiting settled as CRP fell.", against: "Not documented as gone." },
        { dx: "Gastro-oesophageal reflux", for: "Preterm; on the problem list as a query.", against: "Normal weight-for-feed pattern is hard to judge with poor gain." },
        { dx: "Early NEC or bowel obstruction", for: "Preterm, sepsis. Bilious vomiting would be an absolute contraindication to feeding.", against: "Abdomen soft, non-distended, anus patent, stable." },
        { dx: "Overfeeding for gastric capacity", for: "Volume has risen to 30 mL per feed.", against: "Within the protocol range." }
      ],
      check: [
        "Record vomiting per day, its colour (bilious or not), and any distension, before and after each feed change.",
        "Change one thing at a time where possible (volume, then fortifier). (General practice)",
        "Keep the head and neck midline and the airway clear; apnoea or desaturation with feeds needs a search for a cause."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.8 GERD as a cause of apnoea", p: "41" },
        { d: "NNCP", t: "Appendix 4, absolute contraindications to feeding", p: "90" },
        { d: "GEN", t: "Reflux management in preterm babies" }
      ]
    },
    {
      name: "Respiratory distress syndrome (resolved)",
      status: "resolved",
      why: "Clear lungs, SpO₂ 95% on room air, RR 42 and no distress. The only loose end is documenting how long she needed support, because that bears on the ROP risk.",
      ddx: [],
      check: [
        "Add the days on oxygen or CPAP, and any surfactant, to the file."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.2 RDS", p: "36" }
      ]
    }
  ],

  compare: [
    {
      topic: "Feed volume", verdict: "aligned",
      protocol: "Under 1.5 kg from day 5: enteral 160 mL/kg/day (total 180). If weight gain is poor, maximise volume up to 180-200 mL/kg/day as tolerated, with at least 8 feeds a day. Use current weight once it is above birth weight.",
      current: "EBM 30 mL every 3 h (8 feeds) = 240 mL/day = 176 mL/kg/day at 1.365 kg. The plan states 175 mL/kg/day.",
      suggest: "The volume is in range. Confirm what the previous volume was. If tolerated and the gain stays low, 31-34 mL q3h would reach 180-200. Recalculate when the weight changes.",
      refs: [{ d: "NNCP", t: "Appendix 4", p: "90" }, { d: "NNCP", t: "§5.6 poor weight gain steps", p: "24" }]
    },
    {
      topic: "Breast milk fortification", verdict: "check",
      protocol: "Not routine. Optimise EBM first. Use standard infant formula (or oil). The table gives 0.73 kcal/mL with 0.7 mL formula per 30 mL EBM. Stop fortification about 3 days before discharge. Formula in preterm babies carries NEC risk.",
      current: "Fortify to 0.8 kcal/mL by adding 1.5 mL per feed (read as per 30 mL).",
      suggest: "The amount follows the protocol's own ratio, but the target is above the tabulated level. Write the formula brand and what 1.5 mL is added to. Watch tolerance daily and record the fortification start date.",
      refs: [{ d: "NNCP", t: "§5.6 fortification", p: "24-25" }, { d: "NNCP", t: "Appendix 8", p: "95" }]
    },
    {
      topic: "Weight monitoring and growth charts", verdict: "gap",
      protocol: "Weigh daily. Plot weight, length and head circumference weekly on the gender- and gestation-specific preterm chart. Expected gain 15-20 g/kg/day; head 0.5-1 cm/week.",
      current: "Weight twice a week. Head circumference and length not in the note. Five weights in four weeks.",
      suggest: "Move to daily weights while the feeds and fortification are being adjusted. Add head circumference and length weekly and plot them.",
      refs: [{ d: "NNCP", t: "§5.6 Table 6", p: "23-24" }, { d: "NNCP", t: "Appendix 6, preterm growth charts", p: "92-93" }]
    },
    {
      topic: "Ciprofloxacin: dose", verdict: "aligned",
      protocol: "10 mg/kg/dose IV every 12 hours, by slow push over 3-5 minutes. Use with caution: GI upset, rash, renal failure, seizures. Choice of antibiotic guided by culture sensitivity.",
      current: "13 mg 12-hourly (9.5 mg/kg at 1.365 kg), day 10 (started 01/12). Klebsiella is sensitive to ciprofloxacin.",
      suggest: "The dose matches. State the route. Re-calculate the dose if the weight rises and confirm renal function remains normal (creatinine 40).",
      refs: [{ d: "NNCP", t: "Table 11", p: "55" }, { d: "NNCP", t: "Table 12, sepsis not improving", p: "56" }]
    },
    {
      topic: "Antibiotic duration and meningitis", verdict: "check",
      protocol: "Sepsis not improving: 7-14 days, by culture sensitivity. If antibiotics go beyond 48 hours, meningitis must be ruled out by LP or clinically. ETAT: at least 14 days if no LP was done; 3 weeks if Gram-negative meningitis is suspected.",
      current: "Day 10 of ciprofloxacin; no LP or stop date recorded; 'monitor HR, perfusion'.",
      suggest: "Record the LP decision. If meningitis cannot be excluded, plan at least 14 days (14/12) and review with the consultant for 21 days. The protocols give no CRP rule for stopping.",
      refs: [{ d: "NNCP", t: "Table 11 footnote 2; Table 12", p: "55-56" }, { d: "ETAT", t: "Table 16", p: "51" }]
    },
    {
      topic: "Fluconazole", verdict: "outside",
      protocol: "Table 12 lists fungal infections (positive blood, CSF or urine culture for Candida) with fluconazole for 14 days. No fluconazole dose and no prophylaxis guidance are given.",
      current: "Fluconazole 'D12' in the ON list; 'keep fluconazole syrup D11' in the plan. Dose, indication and stop date not written.",
      suggest: "Neither the dose nor prophylaxis can be checked against the protocols. Resolve the day count, write the indication and stop date, and verify the dose with pharmacy. Fluconazole and ciprofloxacin can both affect the QT interval, so ask pharmacy about the combination. (General knowledge)",
      refs: [{ d: "NNCP", t: "Table 12, fungal infections", p: "56" }, { d: "GEN", t: "Formulary dose and interaction check" }]
    },
    {
      topic: "Vitamin D and multivitamin", verdict: "aligned",
      protocol: "Premature babies: vitamin D at least 400 IU a day until 12 months. If a multivitamin is used, check that it contains enough vitamin D.",
      current: "Vitamin D 400 IU once daily; 'keep only vitamin D', so the multivitamin is stopped.",
      suggest: "Matches. Confirm that stopping the multivitamin was intended; the discharge list in the protocol includes a multivitamin syrup.",
      refs: [{ d: "NNCP", t: "§5.6 Supplementation", p: "25" }, { d: "NNCP", t: "§18.3 Discharge medications", p: "84" }]
    },
    {
      topic: "Iron (Fercefol)", verdict: "check",
      protocol: "VLBW babies: 2-4 mg/kg/day of elemental iron from 2 weeks to 12 months; 2 mg/kg/day if not anaemic. Section 5.6 says 4 mg/kg/day for premature babies fully on breast milk. ETAT: 2 mg/kg/day for prophylaxis.",
      current: "Fercefol syrup 1 mL once daily, given at a different time from the other supplements.",
      suggest: "Write the elemental iron content per mL and the mg/kg/day. At 1.365 kg the protocol range is 2.7-5.5 mg/day. The protocols themselves differ (2 or 4 mg/kg), so agree the target with the team. Separate timing is good practice.",
      refs: [{ d: "NNCP", t: "§18.3 Discharge medications, iron", p: "84" }, { d: "NNCP", t: "§5.6 Iron", p: "25" }, { d: "ETAT", t: "Appendix 2, iron", p: "66" }]
    },
    {
      topic: "Haemoglobin and transfusion", verdict: "aligned",
      protocol: "After 14 days of life: transfuse at Hb below 8.5 g/dL on significant respiratory support, below 7.5 without. Treat preterm anaemia with oral iron. Minimise blood draws.",
      current: "Hb 9.4 (08/12), room air. No transfusion planned.",
      suggest: "No transfusion criterion is met. Repeat Hb in 1-2 weeks and bundle blood tests.",
      refs: [{ d: "NNCP", t: "§11.1 Table 14", p: "61" }]
    },
    {
      topic: "Cranial imaging after IVH", verdict: "check",
      protocol: "Routine cranial ultrasound for all newborns under 32 weeks where possible. IVH is a listed cause of apnoea. No IVH-specific management section.",
      current: "IVH grade II dated 02/12. No follow-up scan or head circumference recorded.",
      suggest: "Book a repeat scan and add weekly head circumference.",
      refs: [{ d: "NNCP", t: "§18.2", p: "83" }, { d: "NNCP", t: "§7.5.8 causes of apnoea", p: "41" }]
    },
    {
      topic: "ROP screening", verdict: "check",
      protocol: "Preterm and LBW newborns should have eye screening done, or booked, with a follow-up plan, before discharge. Keep SpO₂ 90-95% on oxygen.",
      current: "'ROP' on the list and 'ophthalmology follow up' in the plan; no result recorded.",
      suggest: "Write the date and finding of the last examination and the next date. The protocols do not give screening timing.",
      refs: [{ d: "NNCP", t: "§18.2", p: "82-83" }, { d: "NNCP", t: "Oxygen targets", p: "34" }]
    },
    {
      topic: "Kangaroo mother care", verdict: "aligned",
      protocol: "Stable VLBW babies can have intermittent KMC; continuous KMC once stable with no or only mild respiratory distress. KMC supports feeding, prevents hypothermia and allows earlier discharge.",
      current: "Intermittent KMC. Stable on room air; T 36.6 °C.",
      suggest: "Reasonable. If the team agrees she is stable, consider moving toward continuous KMC to help feeding and weight gain.",
      refs: [{ d: "NNCP", t: "§4.3 KMC", p: "15-16" }]
    },
    {
      topic: "Respiratory and vital-sign monitoring", verdict: "aligned",
      protocol: "SpO₂ above 90% on room air, RR about 30-60. Sepsis signs: HR over 180 or under 80, capillary refill over 3 seconds. Axillary temperature 36.5-37.5 °C.",
      current: "SpO₂ 95% RA, RR 42, HR 144, CRT 2 s, T 36.6 °C. Plan: monitor SpO₂, RR, HR and perfusion.",
      suggest: "Appropriate. Add temperature and apnoea to the checks if feeds are changed.",
      refs: [{ d: "NNCP", t: "Table 10", p: "53" }, { d: "NNCP", t: "§18.1 Temperature", p: "82" }]
    },
    {
      topic: "Low albumin, magnesium and urea; raised WBC and platelets", verdict: "outside",
      protocol: "The protocols do not cover these results or their treatment (they list WBC below 5 and low platelets as concerns, not high counts).",
      current: "No plan beside these results.",
      suggest: "Repeat with magnesium, calcium, phosphate, ALP and a differential count. Decide on any action with the consultant and pharmacist.",
      refs: [{ d: "GEN", t: "Interpretation of results not covered by the protocols" }]
    }
  ],

  actions: {
    today: [
      { t: "Correct or confirm the corrected age (about 37+3) and date the undated weight and CRP rows." },
      { t: "Write the ciprofloxacin route, specimen, LP decision, and start and stop dates; do the same for fluconazole and settle day 11 or 12." },
      { t: "Confirm Fercefol strength and the iron dose in mg/kg elemental iron." },
      { t: "Start daily weights on one scale; add head circumference and length." },
      { t: "Record vomiting and abdominal findings before each feed change." }
    ],
    week: [
      { t: "Review the antibiotic course around day 14 (14/12) with the consultant; decide stop or extend (21/12) from the LP and culture details.", refs: [{ d: "NNCP", t: "Table 12", p: "56" }] },
      { t: "Repeat FBC with differential, CRP, electrolytes with magnesium, and add albumin, calcium, phosphate and ALP." },
      { t: "If feeds are tolerated and gain stays under 15 g/kg/day, step toward 180-200 mL/kg/day (31-34 mL q3h) and review the fortification.", refs: [{ d: "NNCP", t: "§5.6", p: "24" }] },
      { t: "Repeat the cranial ultrasound and book or record the ROP screen.", refs: [{ d: "NNCP", t: "§18.2", p: "82-83" }] },
      { t: "Plot weight, length and head circumference on the preterm growth chart.", refs: [{ d: "NNCP", t: "Appendix 6", p: "92-93" }] },
      { t: "Consider continuous KMC if she remains stable.", refs: [{ d: "NNCP", t: "§4.3", p: "15-16" }] }
    ],
    discharge: [
      { t: "No IV fluids; mature feeding skills; weight gain of at least 20 g/kg/day for 3 consecutive days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "No respiratory distress, SpO₂ above 90% in air, temperature 36.5-37.5 °C out of the incubator for 3 days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Stop fortification about 3 days before discharge to confirm weight gain on breast milk alone.", refs: [{ d: "NNCP", t: "§5.6", p: "25" }] },
      { t: "ROP screening done or booked, cranial ultrasound done, iron and vitamin D prescribed with correct administration shown to the mother.", refs: [{ d: "NNCP", t: "§18.2-18.3", p: "82-84" }] },
      { t: "Review at 1 week (born under 35 weeks, BW under 2 kg).", refs: [{ d: "NNCP", t: "§18.4", p: "84" }] }
    ]
  },

  teaching: [
    "**One good interval can hide a poor trend.** +22 g/kg/day looked excellent, but over 24 days the gain is about 2.7 g/kg/day. Always look at the whole series, and weigh daily.",
    "**Volume per kg drifts as the baby grows.** 30 mL every 3 hours is 176 mL/kg/day at 1.365 kg but would be 226 at birth weight. Recalculate when the weight changes.",
    "**Fortify after you optimise.** The protocol's order is: maximise EBM volume and number of feeds, use hind-milk, look for other causes, then fortify. The table stops at 0.73 kcal/mL.",
    "**Write a start and a stop date beside every antimicrobial.** Ciprofloxacin day 10 means day 14 falls on 14/12 and day 21 on 21/12. A day count that reads D11 in one line and D12 in another is easy to lose.",
    "**Do the dose arithmetic.** 13 mg / 1.365 kg = 9.5 mg/kg, against a protocol dose of 10 mg/kg. Dosing weight and current weight differ more as a baby grows.",
    "**Low urea and low albumin are nutrition clues.** In a baby who is gaining slowly they raise the question of protein intake, not only of volume. (General practice)"
  ]
};
