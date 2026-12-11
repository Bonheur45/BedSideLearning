/* Learn BedSide review: Neonatology, Bed 8.
   Written from the note of 10/12/2026 (DOL 7). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-8"] = {
  title: "Term neonate, DOL 7, BW 3.58 kg, HIE (stage III), on levetiracetam",
  basedOn: "Note of 10/12/2026 (Dr Agaba and team)",
  reviewed: "11 Dec 2026",

  summary: "Term baby, 3.58 kg, born by emergency caesarean section for obstructed labour with chorioamnionitis (mother G2P1). Problems listed: TTN, neonatal infection (NNI) and HIE grade III. He is on levetiracetam (Keppra), day 3 of meropenem + vancomycin, expressed breast milk 60 mL every 3 hours, and oxygen is listed. Today he is alert and awake, T 36.8, HR 140, RR 42, SpO₂ 96% in air, chest clear, abdomen soft. **The labs carry the main risk: potassium 6.6 mmol/L, creatinine 77.7 µmol/L and urea 8.7 mmol/L, with no renal or potassium item in the plan.** Several entries also disagree with each other (HIE stage III but alert; on oxygen but SpO₂ 96% in air; TTN still listed at day 7).",

  findings: [
    { t: "Potassium 6.6 with raised creatinine and urea, and no plan for them.", d: "HIE with kidney injury is common. Both antibiotics and levetiracetam are cleared by the kidney. Urine output is not recorded." },
    { t: "'HIE III' does not match the exam.", d: "Sarnat stage III means stupor or coma and flaccid tone. The note says alert, awake. The stage at its worst and the stage today should both be written." },
    { t: "Seizure history and anticonvulsant plan are not written.", d: "No seizure description, no phenobarbital (the protocol's first-line drug), and levetiracetam is not in the protocols." },
    { t: "Meropenem + vancomycin on day 3: cultures, doses and indication are missing.", d: "Both drugs are outside the protocols, so they cannot be checked against them." },
    { t: "Feeds are below the HIE table and the weight is not recorded.", d: "480 mL/day is 134 mL/kg/day on birth weight, against 150 in the table, but the kidneys argue for caution until urine output is known." },
    { t: "Contradictions: 'on oxygen' with SpO₂ 96% in air, and TTN still listed at day 7.", d: "TTN settles in 1-3 days, so the respiratory label should be reviewed." }
  ],

  confirm: [
    { q: "Potassium 6.6: is it real, and what has been done?", why: "Heel-prick samples are often haemolysed, but with HIE, raised creatinine and recent sepsis a true rise is likely. Was it repeated, was an ECG or monitor trace checked, and is any potassium being given in fluids or drugs? It is **not mentioned in the plan**." },
    { q: "Urine output and weight?", why: "Neither is written. Urine output (target above 1 mL/kg/h) decides fluid volume, drug choice and the meaning of creatinine 77.7 µmol/L, which is high for a week-old term baby. The 'ML/KG/DAY' blank in the feed line also needs a weight." },
    { q: "What was the HIE stage at its worst, and what is it today?", why: "Sarnat III = stupor or coma, flaccid, absent suck, seizures uncommon. 'Alert, awake' fits stage 1 or a recovered baby. Please state the stage, the date it was assessed, the Apgar scores and the cord gas." },
    { q: "Did he have seizures? When was the last one?", why: "Levetiracetam is on the list but no seizure is described and no EEG. The protocol's plan for stopping anticonvulsants (3 days seizure-free, then a trial off) depends on the date of the last seizure." },
    { q: "Is 'Keppra SP 0.5 mL' 100 mg/mL syrup?", why: "If so, 0.5 mL twice daily is 100 mg/day = **27.9 mg/kg/day** on 3.58 kg (the note says 30). A different strength changes the dose. Confirm the product and the weight used." },
    { q: "Why were meropenem and vancomycin chosen, and what are the doses?", why: "Doses are not written in the note. The reason (culture, local resistance, clinical worsening) and the blood culture, CSF (LP) and urine results are not recorded." },
    { q: "Oxygen or room air?", why: "The treatment list says 'on oxygen' but SpO₂ 96% is recorded on room air. This is the same pattern as noted on the Check card for Bed 8." },
    { q: "How is he fed (breast, cup, NG tube)?", why: "Absent or weak suck is part of Sarnat stage 2-3. The route and any aspiration risk are not written." },
    { q: "Was therapeutic hypothermia available or given? Maternal HIV, syphilis, hepatitis B results?", why: "Not in the note. Cooling is outside the protocols, which only say to keep the baby normothermic and to avoid hyperthermia." }
  ],

  numbers: [
    { label: "Birth weight", value: "3.58 kg", note: "No current weight recorded." },
    { label: "Feeds", value: "60 mL q3h = 480 mL/day = 134 mL/kg/day", note: "On birth weight. HIE table, day 5 onward: total 150 mL/kg/day, all enteral = 537 mL/day = 67 mL q3h." },
    { label: "Levetiracetam", value: "0.5 mL BID (if 100 mg/mL) = 100 mg/day = 27.9 mg/kg/day", note: "Note says 30 mg/kg/day. Not in the protocols." },
    { label: "Potassium", value: "6.6 mmol/L", note: "High. Check sample, ECG/monitor, and kidney function." },
    { label: "Creatinine / urea", value: "77.7 µmol/L / 8.7 mmol/L", note: "Raised for a term baby at one week; compare with the lab's neonatal range." },
    { label: "Na / Cl / Ca / Mg", value: "135 / 103 / 2.2 / 1.14 mmol/L", note: "Na low-normal; Mg at the upper end of normal. Units assumed." },
    { label: "WBC / Hb / Plt / CRP", value: "20 / 15.5 / 263 / 23", note: "CRP raised (protocol uses 10 mg as a cut-off); confirm the unit. Hb is within the expected range for 2 weeks (13.4-16.6)." },
    { label: "Bilirubin (total / direct)", value: "104 / 7.1 µmol/L", note: "Far below the 250 µmol/L threshold for babies with sepsis (310 without risk factors). Direct fraction 7%." },
    { label: "Vitals", value: "T 36.8, HR 140, RR 42, SpO₂ 96% in air", note: "All within the protocol's normal ranges." }
  ],

  problems: [
    {
      name: "Hyperkalaemia (K 6.6) with raised creatinine and urea: probable kidney injury in HIE",
      status: "active",
      why: "Kidney injury is a recognised organ effect of birth asphyxia and sepsis. A potassium of 6.6 can cause arrhythmia, and it is not written in the problem list or the plan. Meropenem, vancomycin and levetiracetam are all cleared by the kidney, so doses need to match kidney function.",
      ddx: [
        { dx: "True hyperkalaemia from AKI (HIE and/or sepsis)", for: "Creatinine 77.7, urea 8.7, HIE, infection, chorioamnionitis.", against: "Urine output not recorded; the sample may be haemolysed." },
        { dx: "Spurious (haemolysed) sample", for: "Heel-prick samples often are; no other signs.", against: "Cannot be assumed with raised creatinine." },
        { dx: "Potassium load (IV fluid or drug)", for: "Possible if potassium-containing fluid or old stored blood has been given.", against: "No IV fluid listed." },
        { dx: "Sepsis-related renal impairment", for: "CRP 23, WBC 20, on broad-spectrum antibiotics.", against: "Afebrile, perfused, active." }
      ],
      check: [
        "Repeat potassium now on a free-flowing sample and put the baby on a cardiac monitor. Look for peaked T waves or arrhythmia.",
        "Stop any potassium source. If IV fluid is needed, the protocol prefers G10% ¼ NS when hyperkalaemia is a concern.",
        "Chart urine output (mL/kg/h), weigh daily, and repeat urea, creatinine and electrolytes in 12-24 h.",
        "Treatment of confirmed hyperkalaemia is not in either protocol: involve a senior now.",
        "Ask pharmacy to check meropenem, vancomycin and levetiracetam doses against renal function."
      ],
      refs: [
        { d: "NNCP", t: "§5.7 IV fluids, hyperkalaemia and G10% ¼ NS", p: "26" },
        { d: "NNCP", t: "§10.2 Urine output above 1 mL/kg/h", p: "54" },
        { d: "NNCP", t: "§12.2 HIE: multiple organ involvement, renal function tests", p: "65-66" },
        { d: "ETAT", t: "Appendix 2, potassium", p: "66" }
      ]
    },
    {
      name: "Hypoxic-ischaemic encephalopathy (written as grade III) with seizure treatment",
      status: "active",
      why: "Obstructed labour with chorioamnionitis fits a hypoxic event. The note calls it stage III, but the exam is alert and awake, so the stage and its date need to be written. The protocol's supportive care is normothermia, normoglycaemia, good perfusion, controlled seizures and limited fluids until urine output is good. Prognosis counselling and follow-up to 2 years are part of HIE care.",
      ddx: [
        { dx: "HIE with recovery since birth", for: "Alert, awake, no distress at DOL 7; fed.", against: "Needs the worst stage and Apgar to be recorded." },
        { dx: "Neonatal encephalopathy from infection (meningitis, sepsis)", for: "Chorioamnionitis; CRP 23; antibiotics escalated.", against: "No fever, no bulging fontanelle documented." },
        { dx: "Metabolic disturbance (glucose, calcium, magnesium, sodium)", for: "Mg 1.14, Na 135; glucose checked only every 8 h.", against: "Ca 2.2 is normal." },
        { dx: "Other causes of seizures (intracranial haemorrhage, stroke)", for: "Birth trauma in obstructed labour.", against: "No head imaging recorded." }
      ],
      check: [
        "Write the HIE stage at presentation and today, with the Sarnat features (tone, suck, pupils, seizures). Add Apgar scores, cord gas and when cooling, if any, was started.",
        "Describe each seizure and the date of the last one. The protocol's first-line drug is phenobarbital; levetiracetam is outside it.",
        "Plan the stop: after 3 days without seizures on maintenance, trial discontinuation; observe at least 48 h off before discharge.",
        "Consider cranial ultrasound, and EEG or MRI where available (outside the protocols).",
        "Counsel the family and plan follow-up at 1 week after discharge, then up to 2 years with physiotherapy and developmental review."
      ],
      refs: [
        { d: "NNCP", t: "§12.2 HIE diagnosis and Table 16 (Sarnat)", p: "65-66" },
        { d: "NNCP", t: "§12.2 Supportive treatment and follow-up", p: "66-67" },
        { d: "NNCP", t: "§12.3 Seizure treatment", p: "68-69" },
        { d: "NNCP", t: "§18.1 No convulsions 48 h off anticonvulsant", p: "82" }
      ]
    },
    {
      name: "Neonatal infection (NNI) on day 3 of meropenem + vancomycin",
      status: "active",
      why: "Chorioamnionitis is a listed risk factor for early-onset sepsis. WBC 20 and CRP 23 support infection. The antibiotics are not those named in the protocol, and the note gives no doses, cultures or LP result, so the course cannot be planned.",
      ddx: [
        { dx: "Early-onset bacterial sepsis (maternal chorioamnionitis)", for: "Maternal chorioamnionitis, obstructed labour, raised CRP and WBC.", against: "Afebrile, well perfused, platelets 263." },
        { dx: "Meningitis (not excluded)", for: "Antibiotics beyond 48 h, seizure treatment, no LP recorded.", against: "Alert, no bulging fontanelle recorded." },
        { dx: "Aspiration or infective pneumonia", for: "Obstructed labour; on oxygen at some point.", against: "Clear lungs, SpO₂ 96% in air." },
        { dx: "Inflammatory response to HIE", for: "Raised WBC and CRP can follow asphyxia.", against: "Does not explain chorioamnionitis." }
      ],
      check: [
        "Write the doses (mg/kg) of both drugs and the indication. Document blood culture, urine and CSF results.",
        "Decide on an LP or record why not. It sets the duration (7-14 days for sepsis; 14 days or more if meningitis cannot be excluded).",
        "Repeat CRP and FBC and set review dates at day 7 and day 14.",
        "With poor urine output the protocol avoids gentamicin and uses a third-generation cephalosporin; meropenem and vancomycin are not covered, so verify the doses against renal function."
      ],
      refs: [
        { d: "NNCP", t: "Table 10, risk factors (chorioamnionitis)", p: "53" },
        { d: "NNCP", t: "§10.2 and Table 12, antibiotic choice and duration", p: "54-56" },
        { d: "ETAT", t: "Neonatal sepsis, Table 16", p: "50-51" }
      ]
    },
    {
      name: "Feeding and fluids in HIE with possible kidney injury",
      status: "active",
      why: "The HIE fluid table asks for 150 mL/kg/day from day 5, but also says to monitor input and output and adjust. With creatinine and potassium raised and no urine output recorded, the right volume is a clinical decision. The route of feeding and weight are not written.",
      ddx: [],
      check: [
        "Write weight, urine output and total input every day. Write mL/kg/day in the blank of the note.",
        "Compare with the HIE table (150 mL/kg/day total and enteral, 67 mL q3h on 3.58 kg). Increase from the current 60 mL only if urine output is good and the abdomen is soft.",
        "Confirm that suck and swallow are safe, and support the mother to express every 3 hours.",
        "Check glucose before and after feeds when changing volume; treat below 2.5 mmol/L (45 mg/dL)."
      ],
      refs: [
        { d: "NNCP", t: "Appendix 4, Tables 1-2 (HIE column)", p: "90" },
        { d: "NNCP", t: "§5.7 HIE: monitor input and output", p: "26" },
        { d: "NNCP", t: "§5.5 Table 5, severe HIE in initial stages", p: "22-23" },
        { d: "NNCP", t: "§6.1 Hypoglycaemia", p: "29" }
      ]
    },
    {
      name: "'TTN' and oxygen: respiratory label to review",
      status: "watch",
      why: "TTN is a mild condition that settles over hours to 1-3 days. At day 7 with clear lungs and SpO₂ 96% in air, it is probably resolved, and the 'on oxygen' line may be left over. If distress had persisted, pneumonia or aspiration would be the question.",
      ddx: [],
      check: [
        "Record whether he is on oxygen, and the SpO₂ and flow. Aim for 90-95% if oxygen is used.",
        "Mark TTN as resolved if the chest is clear and there is no distress; stop the oxygen order if not needed.",
        "Watch RR, SpO₂ and feeding; anticonvulsants can cause apnoea."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.3 TTN", p: "36" },
        { d: "NNCP", t: "§7.4 Oxygen targets", p: "34" },
        { d: "NNCP", t: "§12.3 Anticonvulsants and apnoea", p: "69" }
      ]
    },
    {
      name: "Jaundice (no problem listed)",
      status: "resolved",
      why: "Total bilirubin 104 µmol/L with a direct fraction of 7%. This is well below the phototherapy threshold, so no action is needed, but he is septic and has HIE, which lower the thresholds.",
      ddx: [],
      check: [
        "Recheck if jaundice appears or sepsis worsens.",
        "Use the lower threshold (250 µmol/L from day 2) while he has sepsis."
      ],
      refs: [
        { d: "NNCP", t: "§9.4 Table 8, phototherapy thresholds", p: "50" }
      ]
    }
  ],

  compare: [
    {
      topic: "Potassium and kidney function", verdict: "gap",
      protocol: "No dedicated hyperkalaemia treatment section. If hyperkalaemia is a concern, IV fluid should be G10% ¼ NS. Check urine output (above 1 mL/kg/h) before aminoglycosides. HIE care includes renal function tests and strict input and output monitoring.",
      current: "K 6.6, urea 8.7, creatinine 77.7. Plan: nothing about potassium, urine output or renal function.",
      suggest: "Repeat the potassium now, check the monitor or ECG, chart urine output, and call a senior. Repeat creatinine and urea. Have the drug doses checked against renal function.",
      refs: [{ d: "NNCP", t: "§5.7", p: "26" }, { d: "NNCP", t: "§10.2", p: "54" }, { d: "NNCP", t: "§12.2", p: "66" }]
    },
    {
      topic: "HIE: staging and supportive care", verdict: "check",
      protocol: "Classify with Sarnat staging. Keep core temperature normal, avoid hyper- and hypoxia, keep perfusion and glucose normal, control seizures, limit fluids (start at 60 mL/kg/day until urine output is good). Follow up to 2 years.",
      current: "'HIE III' but exam alert and awake. T 36.8, perfusion good, glucose every 8 h. Family education done.",
      suggest: "Write the stage at worst and today, plus Apgar and cord gas. Add the results of glucose checks. Plan developmental follow-up.",
      refs: [{ d: "NNCP", t: "§12.2 Table 16", p: "66-67" }]
    },
    {
      topic: "Anticonvulsant", verdict: "outside",
      protocol: "Phenobarbital is first line: load 20 mg/kg IV, then 5 mg/kg/day maintenance if seizures recur. Phenytoin second line. Stop after 3 days seizure-free, observe 48 h before discharge. Anticonvulsants can cause apnoea. Levetiracetam is not mentioned.",
      current: "Keppra syrup 0.5 mL BID (about 28-30 mg/kg/day). No seizures described, no phenobarbital recorded.",
      suggest: "Levetiracetam cannot be checked against the protocols. Verify the dose with pharmacy and the renal function. Write the seizure history and the plan to stop.",
      refs: [{ d: "NNCP", t: "§12.3", p: "68-69" }, { d: "GEN", t: "Levetiracetam dosing in neonates, renal clearance" }]
    },
    {
      topic: "Antibiotics for neonatal infection", verdict: "outside",
      protocol: "First line ampicillin + gentamicin. If not improving at 48 h: ampicillin + cefotaxime (preferred over ceftriaxone) or ciprofloxacin, guided by culture. Total 7-14 days; 14 days for meningitis. Use a cephalosporin instead of gentamicin when urine output is under 1 mL/kg/h.",
      current: "Meropenem and vancomycin, day 3. No doses, cultures, LP or stop date recorded.",
      suggest: "Neither drug is in the protocols. Write the indication, the doses in mg/kg and the culture results. Verify doses against renal function. Review on day 7 and narrow when cultures return.",
      refs: [{ d: "NNCP", t: "§10.2, Table 12", p: "54-56" }, { d: "GEN", t: "Formulary dose check" }]
    },
    {
      topic: "Feeding volume", verdict: "check",
      protocol: "HIE, day 5 onward: total fluid 150 mL/kg/day, enteral 150 mL/kg/day. Monitor input and output and adjust. Severe HIE in the initial stages is an absolute contraindication to feeds.",
      current: "EBM 60 mL q3h = 134 mL/kg/day on birth weight. Weight and urine output not recorded; the mL/kg/day field is blank.",
      suggest: "The volume is close to the table. Because of the kidney results, hold the increase until urine output is known. Then advance toward 67 mL q3h if tolerated.",
      refs: [{ d: "NNCP", t: "Appendix 4", p: "90" }, { d: "NNCP", t: "§5.5", p: "22-23" }]
    },
    {
      topic: "Respiratory status and oxygen", verdict: "check",
      protocol: "TTN resolves in 1-3 days with supportive care. Oxygen target 90-95% if oxygen is given. Discharge needs SpO₂ above 90% in air.",
      current: "TTN listed at DOL 7; 'on oxygen' written; SpO₂ 96% on RA, RR 42, clear chest.",
      suggest: "Clarify the current support. Mark TTN as resolved if it is, and stop the oxygen order if there is none running.",
      refs: [{ d: "NNCP", t: "§7.5.3", p: "36" }, { d: "NNCP", t: "§18.1", p: "82" }]
    },
    {
      topic: "Glucose monitoring", verdict: "check",
      protocol: "Maintain normoglycaemia in HIE. Treat glucose below 2.5 mmol/L (45 mg/dL).",
      current: "Glycaemia every 8 hours. No values recorded.",
      suggest: "Reasonable if feeds are stable. Write the last values and check more often when feeds change or the baby is unwell.",
      refs: [{ d: "NNCP", t: "§6.1", p: "29" }, { d: "NNCP", t: "§12.2", p: "66-67" }]
    },
    {
      topic: "Jaundice", verdict: "aligned",
      protocol: "Phototherapy at 250 µmol/L from day 2 for babies with sepsis (310 µmol/L with no risk factors).",
      current: "Total bilirubin 104, direct 7.1 µmol/L.",
      suggest: "No phototherapy needed. Recheck if jaundice appears.",
      refs: [{ d: "NNCP", t: "Table 8", p: "50" }]
    },
    {
      topic: "Temperature and vital signs", verdict: "aligned",
      protocol: "Axillary temperature 36.5-37.5 °C. Sepsis signs include HR over 180 or under 80, RR over 60 or under 30. Avoid hyperthermia in HIE.",
      current: "T 36.8, HR 140, RR 42. Plan: monitor vital signs.",
      suggest: "Continue. Tighten the monitoring after any anticonvulsant dose change.",
      refs: [{ d: "NNCP", t: "Table 10", p: "53" }, { d: "NNCP", t: "§12.2", p: "66" }]
    },
    {
      topic: "Family education and follow-up", verdict: "aligned",
      protocol: "HIE needs follow-up to 2 years, with developmental review and early physiotherapy. Review at 1 week after discharge if seizures occurred.",
      current: "Family education done. No follow-up plan written.",
      suggest: "Add the follow-up plan to the file before discharge.",
      refs: [{ d: "NNCP", t: "§12.2", p: "67" }, { d: "NNCP", t: "§12.3", p: "69" }, { d: "NNCP", t: "§18.4", p: "84" }]
    }
  ],

  actions: {
    today: [
      { t: "Repeat potassium on a good sample, check the monitor or ECG, stop potassium sources, and tell the senior. Repeat urea and creatinine." },
      { t: "Chart urine output in mL/kg/h and weigh him. Write mL/kg/day for the feed." },
      { t: "Write the HIE stage at worst and today, Apgar scores, cord gas, and whether cooling was given." },
      { t: "Write the seizure history, the date of the last seizure, and the levetiracetam product and strength." },
      { t: "Write the doses and indication of meropenem and vancomycin; get the culture and CSF results." },
      { t: "Clarify oxygen or room air, and the feeding route." }
    ],
    week: [
      { t: "Decide on a lumbar puncture, or record why not; it sets the antibiotic duration." },
      { t: "Review the antibiotics on day 7 and day 14 and narrow on culture; have pharmacy check renal dosing." },
      { t: "Advance feeds toward 150 mL/kg/day when urine output is good." },
      { t: "Plan anticonvulsant discontinuation after 3 seizure-free days; observe 48 h off." },
      { t: "Consider cranial ultrasound, EEG or MRI where available." },
      { t: "Repeat CRP, FBC and electrolytes." }
    ],
    discharge: [
      { t: "No IV fluids, mature feeding skills, weight gain at least 20 g/kg/day for 3 consecutive days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "No convulsions for 48 hours off anticonvulsant (unless discharged on maintenance).", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "No respiratory distress and SpO₂ above 90% in air; stable temperature.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Follow-up in 1 week and up to 2 years for HIE, with developmental and nutrition review.", refs: [{ d: "NNCP", t: "§12.2-12.3, §18.4", p: "67, 69, 84" }] },
      { t: "Immunisation plan, and a clear anticonvulsant plan if continuing.", refs: [{ d: "NNCP", t: "§18.2", p: "83" }] }
    ]
  },

  teaching: [
    "**An abnormal potassium must appear in the plan.** Repeat it, check the monitor, and involve a senior. Do not assume haemolysis in a baby with HIE and raised creatinine.",
    "**Stage the HIE with the Sarnat table, and date it.** Stage III means stupor or coma and flaccid tone. A baby who is alert needs the stage restated as 'worst' versus 'now'.",
    "**Kidney function sets the drug doses.** Meropenem, vancomycin and levetiracetam are all renally cleared, and none is in the national protocols. (General practice)",
    "**HIE fluids start low.** The protocol starts at 60 mL/kg/day until urine output is good, then rises to 150 mL/kg/day by day 4, so urine output decides when to advance.",
    "**Labels go stale.** TTN at day 7 and 'on oxygen' with SpO₂ 96% in air are signs the problem list needs updating."
  ]
};
