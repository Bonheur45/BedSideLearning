/* Learn BedSide review: Neonatology, Bed 5.
   Written from the note of Dr Agaba and team (latest entries 10/12/2026; labs and transfusion 8/12/2026, DOL 40). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-5"] = {
  title: "Neonate, DOL 40, born at 27+2 weeks, BW 1.075 kg",
  basedOn: "Note by Dr Agaba and team (latest entries 10/12/2026; labs and transfusion 8/12/2026)",
  reviewed: "11 Dec 2026",

  summary: "Extremely preterm boy (27+2 weeks, BW 1.075 kg) born by caesarean for preterm labour on a uterine scar. Today, DOL 40, he is alert and warm with mild respiratory distress, SpO₂ 94% on oxygen (1 L/min by nasal cannula), clear lungs and a soft abdomen. On 8/12 he was transfused 22 mL (15 mL/kg) for anaemia (Hb 8.5). He is on meropenem + amikacin, caffeine, fortified EBM at 34 mL every 3 h and Fercefol. The problem list shows only prematurity and 'RDS (resolved)', so the **new oxygen need, the anaemia and the antibiotics have no named problem or indication.** The assessment reads 'improving'.",

  findings: [
    { t: "Mild respiratory distress and oxygen at DOL 40 in a baby whose RDS is 'resolved'.", d: "No cause is named. The protocol puts a preterm baby under 33 weeks with any distress on CPAP; he is on nasal cannula." },
    { t: "Anaemia, transfused on 8/12.", d: "Hb 8.5 is exactly the protocol's threshold for a baby on respiratory support. It is not on the problem list, and it may be part of why he needs oxygen." },
    { t: "Antibiotics have no written indication.", d: "Meropenem is outside both protocols and 'TDS 7/7' is unclear. WBC 13.9, platelets 290 and CRP 8.2 are not strongly septic." },
    { t: "The weights and the dose weights do not agree.", d: "A jump of 255 g in a few days (1.335 to 1.590 kg). Feeds, transfusion and the drug doses each seem to use a different weight." },
    { t: "Feeds are above the protocol table and fortified, and the weight gain looks high.", d: "171-185 mL/kg/day against 150-160 in the table, with new distress, a transfusion and a weight jump: fluid overload needs to be excluded." },
    { t: "Eye screening for ROP is not recorded.", d: "27 weeks, BW 1.075 kg and on oxygen: high risk, and he is now about 5.5 weeks old." }
  ],

  confirm: [
    { q: "What is the indication for meropenem + amikacin, when did they start, and what does 'TDS 7/7' mean?", why: "The problem list has no infection. 'Day 7 of 7' and 'a 7-day course' lead to different stop dates. Were cultures sent before the antibiotics, and what did they show? Control labs list a blood culture again." },
    { q: "Which weight is right, and which weight was each dose calculated on?", why: "Weights go 1.256 (30/11), 1.335 (undated), 1.590 kg (dated '10/12/2025', probably 2026). The feed rate of '183 mL/kg/day' fits a weight of about **1.49 kg**, and the transfusion of 22 mL = 15 mL/kg fits about **1.47 kg**. At 1.59 kg the feeds are 171 mL/kg/day. Amikacin 16 mg is 14.9 mg/kg at birth weight but 10.1 mg/kg at 1.59 kg." },
    { q: "Is the respiratory distress new, since when, and what is his oxygen history?", why: "RDS is 'resolved' yet he is on oxygen. The plan says 'put on oxygen' while the vitals already say 'on oxygen'. RR 36 is normal, so which signs (grunting, retractions, flaring) make it mild distress? Was he ever ventilated, and has a chest X-ray or a murmur check been done?" },
    { q: "Was the Hb 8.5 taken before or after the transfusion?", why: "Both the labs and the transfusion are dated 8/12. If 8.5 was before, the transfusion was at the threshold. If after, the pre-transfusion Hb was probably much lower. Also, the cardiovascular exam says 'pallor' while the next line says 'no pallor'." },
    { q: "Is the caffeine 10 mg caffeine citrate or caffeine base?", why: "20 mg citrate = 10 mg base. 10 mg citrate is 6.3 mg/kg/day at 1.59 kg (the ETAT dose is 5 mg/kg, the NNCP dose 10 mg/kg citrate). 10 mg base would be about 12.6 mg/kg/day of citrate." },
    { q: "What are 'IF' and 'SUPPLEMENTS', and how much iron is in 1 mL of Fercefol?", why: "Read here as IF = infant formula powder. The note says 1.5 mL in one place and 1.6 mL in another. 'Keep supplements' lists none, and the elemental iron per mL (needed for mg/kg/day) is not written." },
    { q: "What does CRP 8.2 mean (mg/L or mg/dL)?", why: "The NNCP calls CRP above 1 mg/dL concerning. 8.2 mg/L is 0.82 mg/dL (below that); 8.2 mg/dL would be clearly raised." }
  ],

  numbers: [
    { label: "Gestation / PMA", value: "27+2 wk at birth; about 32+6 wk on 10/12", note: "From DOL 40. The note says CGA 32+0; one of them is out by about a week." },
    { label: "Birth weight class", value: "1.075 kg = VLBW (1.0-1.5 kg)", note: "The note says ELBW (under 1 kg). His lowest weight was 1.000 kg on 16/11." },
    { label: "Weights (kg)", value: "1.000, 1.040, 1.090, 1.256, 1.335, 1.590", note: "Dates 16/11, 19/11, 23/11, 30/11, undated, 10/12. '1090 KG' read as 1.090." },
    { label: "Weight gain", value: "30/11 to 10/12: +334 g = 33 g/day, about 23 g/kg/day", note: "Protocol: 15-20 g/kg/day for a preterm baby. Last step alone was +255 g." },
    { label: "Weight on 8/12 (implied)", value: "about 1.47-1.49 kg", note: "22 mL ÷ 15 mL/kg = 1.47 kg; 272 mL ÷ 183 = 1.49 kg." },
    { label: "Feeds", value: "34 mL q3h = 272 mL/day = 171 mL/kg/day at 1.59 kg (185 at 1.47 kg)", note: "NNCP Appendix 4, day 5+: enteral 160 mL/kg/day under 1.5 kg, 150 at 1.5 kg or more." },
    { label: "Fortification", value: "0.8 kcal/mL (24 kcal/30 mL) needs about 1.8 mL formula per 34 mL EBM", note: "The note gives 1.5 and 1.6 mL, which is about 0.79 kcal/mL (NNCP Appendix 8: 0.052 mL per mL EBM)." },
    { label: "Energy", value: "272 mL × 0.8 = 218 kcal/day = 137 kcal/kg/day at 1.59 kg (148 at 1.47 kg)", note: "The note says 151 kcal/kg/day, which fits neither weight exactly." },
    { label: "Meropenem", value: "62 mg q8h = 39 mg/kg/dose at 1.59 kg (58 at birth weight)", note: "Not in the protocols." },
    { label: "Amikacin", value: "16 mg OD = 10.1 mg/kg at 1.59 kg; 14.9 mg/kg at birth weight", note: "ETAT: 15 mg/kg once daily = 23.9 mg at 1.59 kg or 16.1 mg at birth weight." },
    { label: "Caffeine", value: "10 mg OD = 6.3 mg/kg/day at 1.59 kg (9.3 at birth weight)", note: "Salt not written." },
    { label: "Iron (elemental)", value: "2 mg/kg/day = 3.2 mg; 4 mg/kg/day = 6.4 mg; 6 mg/kg/day = 9.5 mg at 1.59 kg", note: "Prophylaxis 2, NNCP preterm breast-fed 4, treatment 6 mg/kg/day (ETAT)." },
    { label: "Labs 8/12", value: "Hb 8.5, MCV 91.5, WBC 13.9, Plt 290, CRP 8.2; Na 137, K 5.4, Cl 107, Ca 2.27, Mg 1.24; urea 1.9, creat 48.6", note: "Normal MCV does not suggest iron deficiency. Units not given in the note." },
    { label: "Vitals", value: "T 36.5 °C, HR 144, RR 36, SpO₂ 94% on oxygen 1 L/min", note: "All inside the protocol ranges (RR 30-60, SpO₂ 90-95% on oxygen)." }
  ],

  problems: [
    {
      name: "Mild respiratory distress with an oxygen need at DOL 40 (RDS 'resolved')",
      status: "active",
      why: "A 27-week baby who needs oxygen again at 6 weeks of age has a new problem that deserves a name. The distress is mild and the lungs are clear, so the cause may be outside the lungs: anaemia, fluid, a duct, or chronic lung disease. The protocol puts any preterm baby under 33 weeks with any distress on CPAP, and he is on nasal cannula.",
      ddx: [
        { dx: "Anaemia (Hb 8.5, transfused 8/12)", for: "Pallor recorded; the NNCP lists respiratory distress and an increased oxygen requirement as signs of anaemia.", against: "Transfused two days ago; the effect is not recorded." },
        { dx: "Chronic lung disease of prematurity (BPD)", for: "27 weeks, ventilation and oxygen history unknown; oxygen at 6 weeks.", against: "Support history is not in the note. (Oxygen-dependence cut-offs for BPD are General practice.)" },
        { dx: "Hospital-acquired pneumonia or sepsis", for: "CRP 8.2, on two antibiotics already, long stay.", against: "WBC 13.9 and platelets 290 are normal; afebrile; lungs clear; assessment 'improving'." },
        { dx: "Patent ductus arteriosus", for: "Extremely preterm; the NNCP lists PDA among the causes of apnoea, and a PDA can cause distress (General practice).", against: "No murmur or bounding pulses recorded (pulses are palpable); no echo." },
        { dx: "Fluid overload (feeds 171-185 mL/kg/day, transfusion, weight jump)", for: "Weight up 255 g, high feed volume, transfusion on 8/12.", against: "No oedema, crackles or hepatomegaly are recorded ('no organomegaly')." },
        { dx: "Aspiration or reflux", for: "Fed every 3 h at a high volume.", against: "No vomiting recorded." }
      ],
      check: [
        "Record when it started, what the signs are (RR, grunting, retractions, flaring) and the oxygen need over the last days.",
        "Examine for a murmur and bounding pulses and check the liver edge; look at the weight trend. Chest X-ray if not done (the NNCP lists CXR for respiratory distress), and an echocardiogram if available.",
        "Decide with the senior: CPAP per the protocol, or document why nasal cannula is enough (SpO₂ 94%, RR 36, clear lungs). Write the triggers to escalate (RR over 70 or under 30, SpO₂ under 90%).",
        "Keep SpO₂ at 90-95%; alarm limits set to match. Move RDS off the 'resolved' list if it is back, or name the new problem."
      ],
      refs: [
        { d: "NNCP", t: "§7.4 Respiratory problems, oxygen targets, CPAP rule", p: "34" },
        { d: "NNCP", t: "§7.5.9 CPAP indications", p: "42" },
        { d: "NNCP", t: "Figure 9 Respiratory distress algorithm", p: "44" },
        { d: "NNCP", t: "§7.5.7 BPD", p: "40" },
        { d: "NNCP", t: "§11.1 Anaemia, clinical presentation", p: "60" },
        { d: "NNCP", t: "§2.2 CXR if respiratory distress", p: "9" }
      ]
    },
    {
      name: "Anaemia, transfused 22 mL (15 mL/kg) on 8/12",
      status: "active",
      why: "Hb 8.5 g/dL with a normal MCV is the usual picture of anaemia of prematurity, helped along by blood sampling. The NNCP transfusion threshold for a baby over 14 days old is 8.5 g/dL on significant respiratory support and 7.5 g/dL without, so he sits on the line, and whether low-flow oxygen counts as 'significant' is a judgement the note does not record. The problem is missing from the problem list and could be driving the oxygen need.",
      ddx: [
        { dx: "Anaemia of prematurity", for: "27 weeks, 5-6 weeks old; the protocol's expected nadir for a preterm baby is 8-10 g/dL at 4-10 weeks; normal MCV.", against: "Symptoms (distress, pallor) make it 'pathological' by the NNCP definition." },
        { dx: "Iatrogenic blood loss (frequent sampling)", for: "Repeated labs for a sick preterm baby.", against: "Blood-taken volumes are not recorded." },
        { dx: "Haemorrhage (gut, intracranial, other)", for: "Extremely preterm; the NNCP asks for a history of blood loss.", against: "Abdomen soft, fontanelle normal, platelets 290." },
        { dx: "Haemolysis or infection-related suppression", for: "On two antibiotics, CRP 8.2.", against: "No jaundice recorded; bilirubin and reticulocytes not measured." },
        { dx: "Iron or folate deficiency", for: "Preterm, not yet on iron by the note.", against: "MCV 91.5 is normal; early for iron stores to be empty." }
      ],
      check: [
        "Record whether the 8.5 was before or after the transfusion; repeat Hb the next day or on the next draw and write the response.",
        "Add reticulocytes, blood group (and Coombs if not done) and a smear (the NNCP investigations).",
        "Total the blood taken per week and bundle tests; the protocol says to minimise phlebotomy losses.",
        "Write the transfusion trigger used and who decided (Table 14).",
        "Start or confirm iron at a dose in mg/kg/day of elemental iron (see Supplements in the comparison tab). Potassium 5.4 after stored blood is acceptable but worth rechecking."
      ],
      refs: [
        { d: "NNCP", t: "§11.1 Anaemia, Table 13 and pathologic anaemia", p: "60" },
        { d: "NNCP", t: "Table 14 Indications for RBC transfusion; prevention", p: "61" },
        { d: "ETAT", t: "Appendix 2, iron", p: "66" }
      ]
    },
    {
      name: "Antibiotics on meropenem + amikacin, indication not written",
      status: "active",
      why: "Two broad antibiotics are running, with no infection on the problem list, no culture result and no stop date. The labs from 8/12 (WBC 13.9, platelets 290, CRP 8.2) are not strongly septic, and the assessment is 'improving'. In a preterm baby sepsis can be quiet, so this may well be right; the note just needs to say why. Meropenem is outside both protocols.",
      ddx: [
        { dx: "Late-onset sepsis or hospital-acquired pneumonia", for: "DOL 40, long stay, new oxygen need, CRP 8.2.", against: "Normal WBC and platelets, afebrile, good perfusion." },
        { dx: "Resistant or unusual organism (explaining a switch to meropenem)", for: "Antibiotics were presumably changed from first line.", against: "Not stated, and no culture result is recorded." },
        { dx: "Non-infectious cause of the distress (anaemia, fluid, duct, BPD)", for: "Normal white cells and platelets; low-grade CRP.", against: "Cannot be assumed; treat infection until excluded in a preterm baby." },
        { dx: "Meningitis (not excluded)", for: "No lumbar puncture recorded while antibiotics continue beyond 48 h.", against: "Alert, fontanelle normal." }
      ],
      check: [
        "Write: indication, start date, culture result and the organism the drugs were chosen for. Repeat blood culture is already in the plan; make sure it is taken.",
        "Decide on a lumbar puncture or write why not. Without one the ETAT minimum is 14 days; with a normal LP, severe sepsis needs at least 7 days.",
        "Have pharmacy check both doses against the weight used and renal function (see the numbers). Amikacin needs urine output above 1 mL/kg/h, creatinine, and a duration.",
        "Review on day 3 and day 7; narrow when culture returns."
      ],
      refs: [
        { d: "NNCP", t: "Table 11 antimicrobial doses; footnote 2 (rule out meningitis after 48 h)", p: "55" },
        { d: "NNCP", t: "Table 12 antibiotic coverage and duration", p: "56" },
        { d: "NNCP", t: "§10.2 urine output before aminoglycosides", p: "54" },
        { d: "ETAT", t: "Appendix 2, amikacin 15 mg/kg once daily", p: "65" },
        { d: "ETAT", t: "Table 16 duration of treatment", p: "51" }
      ]
    },
    {
      name: "Feeds, fortification and growth",
      status: "active",
      why: "Feeds are at or above the top of the protocol table, the milk is fortified, and the recent weight gain is faster than expected, while he now has mild respiratory distress, had a transfusion and shows a 255 g jump. Either he is growing very well or the weights are unreliable or he is holding fluid. Mild distress is not a reason to stop feeding; the protocol lists it as no contraindication.",
      ddx: [
        { dx: "True catch-up growth", for: "About 23 g/kg/day from 30/11 to 10/12 on 171-185 mL/kg/day of fortified milk.", against: "A 255 g step between two weights is not plausible as growth alone." },
        { dx: "Fluid retention", for: "High volume, transfusion on 8/12, new distress.", against: "No oedema recorded." },
        { dx: "Weighing error or a different scale", for: "The 10/12/2025 date typo, undated 1.335 kg.", against: "Not yet checked." },
        { dx: "Late regain of birth weight", for: "Weight above 1.075 kg only by about DOL 23 (protocol expects regain by week 2).", against: "This now reads as catching up." }
      ],
      check: [
        "Reweigh on the same scale, naked, and plot all weights on the preterm growth chart. Use the day's weight to calculate mL/kg/day.",
        "Hold the volume while the distress is unexplained, then follow the table: 150 mL/kg/day at 1.5 kg or more (about 30 mL every 3 h at 1.59 kg). The NNCP says to avoid large volumes with a PDA and gives 130 mL/kg/day high-calorie feeds for BPD fluid restriction.",
        "Fortification is for poor weight gain. If the gain is truly excessive, stop or reduce the added calories. Write the amount per feed (about 1.8 mL formula per 34 mL EBM for 0.8 kcal/mL).",
        "Keep expressing at least every 3 hours; continue KMC.",
        "General practice (not in the protocols): check alkaline phosphatase and phosphate in a VLBW baby on fortified feeds."
      ],
      refs: [
        { d: "NNCP", t: "§5.5 weight for calculations; Table 5 contraindications", p: "22-23" },
        { d: "NNCP", t: "§5.6 Table 6 optimum growth; poor weight gain; stopping enhanced calories", p: "24-25" },
        { d: "NNCP", t: "Appendix 4 Tables 1-2, enteral volumes", p: "90" },
        { d: "NNCP", t: "Appendix 7 calorie-enhanced feeding algorithm", p: "94" },
        { d: "NNCP", t: "Appendix 8 fortification table", p: "95" },
        { d: "NNCP", t: "§8.3 PDA, avoid large fluid volumes", p: "48" },
        { d: "GEN", t: "Metabolic bone screening (ALP, phosphate)" }
      ]
    },
    {
      name: "Prematurity and apnoea of prematurity (on caffeine)",
      status: "watch",
      why: "No apnoea is recorded. The caffeine dose depends on the salt and the weight used, and the stop date depends on a post-menstrual age that the note and the calendar do not agree on. Anaemia, a PDA and infection are all causes of apnoea, so any new episode needs a search for a cause.",
      ddx: [],
      check: [
        "Confirm citrate or base and the weight used. 10 mg citrate = 6.3 mg/kg/day at 1.59 kg, so the dose is lower than the NNCP 10 mg/kg/day; ETAT gives 5 mg/kg.",
        "Plan the stop: caffeine is stopped above 34 weeks PMA, then observed for 3 days. By GA 27+2 and DOL 40 that is about **18 Dec 2026**; if the note's CGA of 32+0 is right it is about 24 Dec.",
        "Discharge needs no apnoea for 5-7 days without caffeine.",
        "Tachycardia, vomiting or agitation can be caffeine toxicity: look for another cause first."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.8 Apnoea: causes, caffeine dose, stop at >34 weeks", p: "41-42" },
        { d: "NNCP", t: "§18.1 Discharge criteria, respiratory", p: "82" },
        { d: "ETAT", t: "Appendix 2, caffeine 5 mg/kg", p: "65" }
      ]
    },
    {
      name: "Screening for a 27-week baby: eyes (ROP) and brain",
      status: "watch",
      why: "He was born at 27+2 weeks weighing 1.075 kg and is receiving oxygen, which makes ROP a real risk. The note does not mention an eye examination or a cranial ultrasound. The NNCP asks for both before discharge where available.",
      ddx: [],
      check: [
        "Book ROP screening now. The protocol says to screen or book before discharge but gives no timing. General practice (verify with your ophthalmology team): first exam at about 4 weeks of age or 31 weeks PMA, whichever is later, which he has already passed.",
        "Keep oxygen saturation at 90-95% to limit ROP and BPD.",
        "Record whether a cranial ultrasound has been done (routine for all babies under 32 weeks where possible) and the result.",
        "Fontanelle is normal today; new apnoea, seizures or a falling Hb would change this."
      ],
      refs: [
        { d: "NNCP", t: "§7.4 oxygen misuse and ROP", p: "34" },
        { d: "NNCP", t: "§18.2 ophthalmologic screening; cranial ultrasound under 32 weeks", p: "82-83" },
        { d: "GEN", t: "ROP screening timing (4 weeks or 31 weeks PMA)" }
      ]
    }
  ],

  compare: [
    {
      topic: "Respiratory support: CPAP or nasal cannula", verdict: "gap",
      protocol: "A preterm baby under 33 weeks or under 2 kg with any respiratory distress, mild included, starts CPAP. When symptoms have resolved for more than 24 hours, CPAP is stopped and nasal cannula oxygen is used if still needed.",
      current: "Mild respiratory distress, SpO₂ 94% on oxygen 1 L/min by nasal cannula. RR 36, chest clear. No CPAP, no chest X-ray recorded.",
      suggest: "Ask the senior to decide and write why: either CPAP per the protocol or nasal cannula because the distress is mild and stable. Name the cause, and set escalation triggers (RR over 70 or under 30, SpO₂ under 90%).",
      refs: [{ d: "NNCP", t: "§7.4", p: "34" }, { d: "NNCP", t: "§7.5.9 and Figure 9", p: "42-44" }]
    },
    {
      topic: "Oxygen flow and saturation target", verdict: "aligned",
      protocol: "Target SpO₂ 90-95% on supplemental oxygen, to limit ROP and BPD. ETAT: nasal prongs 1-3 L/min for a neonate.",
      current: "1 L/min by nasal cannula; SpO₂ 94%.",
      suggest: "In range. Keep alarm limits at 90-95% and wean as soon as the distress settles. Record flow and FiO₂ daily.",
      refs: [{ d: "NNCP", t: "§7.4", p: "34" }, { d: "ETAT", t: "Table 3 oxygen administration", p: "22" }]
    },
    {
      topic: "Anaemia and transfusion", verdict: "check",
      protocol: "Over 14 days old: transfuse at Hb 8.5 g/dL (Hct 25%) on significant respiratory support, 7.5 g/dL (23%) without. Also considered at Hb under 8 with symptoms (poor weight gain, tachypnoea, apnoea). Minimise phlebotomy; treat anaemia of prematurity with oral iron.",
      current: "Hb 8.5 on 8/12, transfused 15 mL/kg (22 mL) over 3 h on the same date. No post-transfusion Hb, reticulocytes or blood group recorded.",
      suggest: "Write the reason (Hb threshold and respiratory status) and the post-transfusion Hb. The protocol gives no red-cell volume or rate, so 15 mL/kg over 3 h cannot be checked against it. Add reticulocytes and group.",
      refs: [{ d: "NNCP", t: "Table 14", p: "61" }, { d: "NNCP", t: "§11.1", p: "60" }, { d: "GEN", t: "Transfusion volume and rate" }]
    },
    {
      topic: "Antibiotic choice (meropenem)", verdict: "outside",
      protocol: "First line ampicillin + gentamicin. If not improving at 48 h: ampicillin + cefotaxime (preferred over ceftriaxone) or ciprofloxacin, guided by culture. Meropenem is not in the NNCP or ETAT.",
      current: "Meropenem 62 mg TDS '7/7' plus amikacin 16 mg OD. Indication, culture and start date not written.",
      suggest: "The choice and dose cannot be checked against the protocols. Verify the meropenem dose (about 39 mg/kg/dose at 1.59 kg) with pharmacy or a neonatal formulary using postnatal age, PMA, weight and creatinine. Write the indication and narrow on culture.",
      refs: [{ d: "NNCP", t: "Tables 11-12", p: "55-56" }, { d: "GEN", t: "Formulary dose check" }]
    },
    {
      topic: "Amikacin dose and kidney safety", verdict: "check",
      protocol: "ETAT: amikacin 15 mg/kg once daily by slow IV; higher doses with monitoring. NNCP: check urine output (above 1 mL/kg/h) before an aminoglycoside; use a cephalosporin if it is inadequate. Use birth weight for calculations until the current weight is above it.",
      current: "Amikacin 16 mg OD = 14.9 mg/kg at birth weight but 10.1 mg/kg at 1.59 kg. Creatinine 48.6, urea 1.9. No urine output, no duration, no level recorded.",
      suggest: "He is now above birth weight, so the protocol weight is the current one (23.9 mg at 1.59 kg). First settle the true weight, then adjust or confirm the dose with pharmacy. Chart urine output and set a stop date.",
      refs: [{ d: "ETAT", t: "Appendix 2, amikacin", p: "65" }, { d: "NNCP", t: "§10.2", p: "54" }, { d: "NNCP", t: "§5.5 weight for calculations", p: "22" }]
    },
    {
      topic: "Antibiotic duration, lumbar puncture and cultures", verdict: "check",
      protocol: "Sepsis or pneumonia not improving: 7-14 days. If antibiotics go beyond 48 h, rule out meningitis by LP or clinically. ETAT: severe sepsis at least 7 days with an LP; at least 14 days if meningitis or if no LP was done.",
      current: "'7/7' with no LP recorded; blood culture planned with control labs; assessment 'improving'.",
      suggest: "Decide on an LP or write why not, because it sets the duration. Record culture results and a review date.",
      refs: [{ d: "NNCP", t: "Table 11 footnote 2; Table 12", p: "55-56" }, { d: "ETAT", t: "Table 16", p: "51" }]
    },
    {
      topic: "Feed volume", verdict: "check",
      protocol: "Day 5 onward, enteral volume 160 mL/kg/day under 1.5 kg and 150 mL/kg/day at 1.5 kg or more (total 180 and 150). If weight gain is poor, volumes can be raised up to 180-200 mL/kg/day. Avoid large volumes with a PDA; 130 mL/kg/day for BPD fluid restriction. Mild distress is not a contraindication to feeding.",
      current: "EBM 34 mL q3h = 171 mL/kg/day at 1.59 kg (the note says 183). Gaining about 23 g/kg/day.",
      suggest: "Recalculate with a confirmed weight. With good gain, a new oxygen need and a transfusion, the table value (about 30 mL q3h at 1.59 kg) is the safer target until the distress is explained.",
      refs: [{ d: "NNCP", t: "Appendix 4", p: "90" }, { d: "NNCP", t: "§5.6 poor weight gain", p: "24" }, { d: "NNCP", t: "§7.5.7; §8.3", p: "40, 48" }]
    },
    {
      topic: "Fortification (calorie-enhanced feeds)", verdict: "check",
      protocol: "Not routine; first optimise EBM. Add powdered formula to give 0.73 kcal/mL (algorithm step), 0.8 kcal/mL is the next level (about 1.6 mL powder per 30 mL EBM). Re-check weight gain after 3-5 days (15-20 g/kg/day preterm); if gain is excessive, stop or reduce. Stop before discharge.",
      current: "EBM 34 mL + formula 1.5-1.6 mL, 0.8 kcal/mL, 151 kcal/kg/day by the note.",
      suggest: "Reasonable while gaining slowly, but the gain now looks high. Confirm the weights, write one amount per feed, and reduce if the gain stays above 20 g/kg/day. My arithmetic gives 137-148 kcal/kg/day.",
      refs: [{ d: "NNCP", t: "Appendix 7", p: "94" }, { d: "NNCP", t: "Appendix 8", p: "95" }, { d: "NNCP", t: "§5.6 stopping enhanced calories", p: "25" }]
    },
    {
      topic: "Caffeine for apnoea of prematurity", verdict: "check",
      protocol: "Babies under 1.5 kg or under 33 weeks start caffeine. NNCP maintenance 10 mg/kg/day caffeine citrate once daily (20 mg citrate = 10 mg base). ETAT 5 mg/kg daily, salt not named. Stop above 34 weeks PMA and observe.",
      current: "Caffeine 10 mg once daily = 6.3 mg/kg/day at 1.59 kg (9.3 at birth weight). No apnoea recorded.",
      suggest: "Confirm the salt and the weight. If it is citrate, 6.3 mg/kg is above the ETAT 5 mg/kg and below the NNCP 10 mg/kg; if it is base, it is above both. Plan the stop around 18-24 Dec depending on the PMA.",
      refs: [{ d: "NNCP", t: "§7.5.8", p: "41-42" }, { d: "ETAT", t: "Appendix 2, caffeine", p: "65" }]
    },
    {
      topic: "Iron, vitamin D and supplements", verdict: "check",
      protocol: "NNCP: breast-fed preterm babies 4 mg/kg/day iron; VLBW 2-4 mg/kg/day from 2 weeks (2 mg/kg/day preventive if not anaemic). Vitamin D 400 IU daily. ETAT: iron 2 mg/kg/day prophylaxis, 6 mg/kg/day treatment (elemental).",
      current: "Fercefol 1 mL once daily; 'keep supplements' with none named.",
      suggest: "Write the elemental iron per mL and the mg/kg/day (3.2 mg is 2 mg/kg/day; 6.4 mg is 4 mg/kg/day at 1.59 kg). Name the vitamin D dose and the other supplements.",
      refs: [{ d: "NNCP", t: "§5.6 Supplementation", p: "25" }, { d: "NNCP", t: "§18.3 Discharge medications", p: "84" }, { d: "ETAT", t: "Appendix 2, iron", p: "66" }]
    },
    {
      topic: "ROP screening and cranial ultrasound", verdict: "check",
      protocol: "Preterm and LBW babies have eye screening for ROP done or booked before discharge, where available. Routine cranial ultrasound for babies under 32 weeks where possible. The protocol gives no screening dates.",
      current: "Neither is mentioned.",
      suggest: "Book the ROP screen now (timing from General practice, to be verified locally) and record the cranial ultrasound.",
      refs: [{ d: "NNCP", t: "§18.2", p: "82-83" }, { d: "GEN", t: "ROP screening timing" }]
    },
    {
      topic: "Temperature, heart rate and kangaroo care", verdict: "aligned",
      protocol: "Axillary temperature 36.5-37.5 °C. HR 80-180 and RR 30-60 are not flagged as warning signs. Kangaroo care for stable VLBW babies.",
      current: "T 36.5, HR 144, RR 36. KMC is in the plan.",
      suggest: "Temperature is at the lower limit; watch it when out of the incubator. Continue KMC as the distress allows.",
      refs: [{ d: "NNCP", t: "§4.3 KMC", p: "15" }, { d: "NNCP", t: "Table 10 warning signs", p: "53" }, { d: "NNCP", t: "§7.4 normal RR", p: "34" }]
    }
  ],

  actions: {
    today: [
      { t: "Reweigh on the same scale and settle which weight is correct. Recalculate feeds and the doses of amikacin, meropenem and caffeine on that weight." },
      { t: "Write the indication, start date and culture result for meropenem + amikacin, and say what '7/7' means." },
      { t: "Examine for the cause of the distress: onset and trend, murmur and pulses, liver edge. Chest X-ray if not done. Agree with the senior CPAP versus nasal cannula and write the escalation triggers." },
      { t: "Add the anaemia to the problem list. Record whether Hb 8.5 was before or after the transfusion; repeat Hb with the next draw, plus reticulocytes and blood group." },
      { t: "Confirm the caffeine salt and the elemental iron per mL of Fercefol, and name the supplements." },
      { t: "Add urea and creatinine to the control labs while on amikacin, and chart urine output in mL/kg/h." }
    ],
    week: [
      { t: "Decide on a lumbar puncture or record why not; set antibiotic review days and narrow on culture." },
      { t: "Bring the feed volume back toward the table while the distress is unexplained; reduce fortification if weight gain stays above 20 g/kg/day.", refs: [{ d: "NNCP", t: "Appendix 4", p: "90" }] },
      { t: "Weigh daily and plot weekly on the preterm growth chart.", refs: [{ d: "NNCP", t: "§5.6", p: "23" }] },
      { t: "Book ROP screening and record a cranial ultrasound.", refs: [{ d: "NNCP", t: "§18.2", p: "82-83" }] },
      { t: "Plan the caffeine stop above 34 weeks PMA (about 18-24 Dec) with 3 days of observation.", refs: [{ d: "NNCP", t: "§7.5.8", p: "42" }] },
      { t: "Set the iron dose in mg/kg/day, add vitamin D 400 IU, and consider ALP and phosphate (General practice).", refs: [{ d: "NNCP", t: "§5.6", p: "25" }] }
    ],
    discharge: [
      { t: "No IV fluids; mature feeding skills; weight gain of at least 20 g/kg/day for 3 days in a row; stop fortification about 3 days before discharge.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }, { d: "NNCP", t: "§5.6", p: "25" }] },
      { t: "No respiratory distress, SpO₂ above 90% in air, no apnoea for 5-7 days without caffeine.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Axillary temperature 36.5-37.5 °C out of the incubator for 3 days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "ROP screening done or booked, cranial ultrasound done, iron and vitamin D prescribed.", refs: [{ d: "NNCP", t: "§18.2-18.3", p: "82-84" }] },
      { t: "Review at 1 week (preterm under 35 weeks, birth weight under 2 kg; also for BPD).", refs: [{ d: "NNCP", t: "§18.4", p: "84" }] }
    ]
  },

  teaching: [
    "**A 'resolved' label needs a second look when the problem returns.** New oxygen at DOL 40 in a 27-weeker is a new problem: name it and look for causes outside the lungs (anaemia, fluid, a duct).",
    "**The transfusion threshold depends on respiratory support.** For a baby over 14 days it is Hb 8.5 on significant support and 7.5 without (NNCP Table 14). Write which one you used.",
    "**Always write which weight a dose or a feed uses.** Until the current weight is above birth weight, use birth weight; after that, use the current weight. Here the doses seem to use three different weights.",
    "**Every antibiotic needs an indication, a culture result and a stop date.** 'TDS 7/7' is not enough; and with antibiotics past 48 hours the protocol asks you to exclude meningitis.",
    "**Mild distress is not a reason to stop feeds, and CPAP is the protocol answer for mild distress in a preterm baby.** Oxygen alone for a baby under 33 weeks is a decision to document.",
    "**Do the weight arithmetic before you trust a gain.** +255 g in a few days is fluid, a different scale, or a typo until proven otherwise."
  ]
};
