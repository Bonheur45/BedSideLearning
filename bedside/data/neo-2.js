/* Learn BedSide review: Neonatology, Bed 2.
   Written from the note of 10/12/2026 (DOL 8). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-2"] = {
  title: "Neonate, DOL 8, born at 33+5 weeks, BW 1.18 kg",
  basedOn: "Note of 10/12/2026 (Dr Agaba and team)",
  reviewed: "11 Dec 2026",

  summary: "Preterm baby (33+5 weeks) with very low birth weight (1.18 kg), from a twin pregnancy in which the other twin was lost. Problems on the list: prematurity, VLBW and RDS, which is marked resolved. Today she is alert, in room air, SpO₂ 95%, RR 46-48, HR 138-147, T 36.8, well perfused, abdomen soft. Weight 1.165 kg, only 15 g under birth weight. The note calls this stable. The review finds five things to act on: feeds well below the day-8 protocol volume, caffeine still running after 34 weeks PMA, a very small baby for her gestation with early blood results that were never repeated, a bilirubin that is below threshold but 3 days old, and supplements and ROP screening that are due soon.",

  findings: [
    { t: "Feeds are below the protocol for day 8.", d: "17 mL 3-hourly is 115 mL/kg/day and the planned 20 mL is 136 mL/kg/day, against an enteral target of 160 (NNCP)." },
    { t: "Caffeine is still on at 34+5 weeks PMA.", d: "The protocol stops it after 34 weeks and observes. No apnoea is recorded, and the salt and the IV route need confirming." },
    { t: "She is small for her gestation and the only bloods are from DOL 2.", d: "Hb 22, Hct 59.2 and platelets 120 are on the edge of normal or mildly abnormal, and have not been repeated." },
    { t: "Bilirubin 183 on 07/12 is below the thresholds, but is 3 days old.", d: "VLBW and preterm babies can rise again. Jaundice is not mentioned in the exam." },
    { t: "Iron, vitamin D and ROP screening are due soon.", d: "Nothing is in the plan yet. Iron starts at 2 weeks, about 17/12/2026." }
  ],

  confirm: [
    { q: "Is the caffeine 10 mg citrate or base, and why is it given IV?", why: "10 mg is 8.5 mg/kg/day on birth weight. If it is citrate, that is a little under the NNCP dose (10 mg/kg/day = 11.8 mg). If it is base, it equals 20 mg citrate, about 17 mg/kg, which is roughly 70% above the NNCP dose. The note also does not say why caffeine was started, and no apnoea is recorded." },
    { q: "What does 'born on twin one has vanished' mean?", why: "Read here as a twin pregnancy in which one twin was lost early (vanishing twin). Please confirm, and add whether this baby was twin 1 or 2, how the dates were set (scan or last period) and any placental or growth findings. Dating matters because 1.18 kg at 33+5 weeks looks small." },
    { q: "Are there any labs after 04/12 and 07/12?", why: "The note is dated 10/12, but the only bloods are the DOL 2 set (04/12) and a bilirubin from 07/12. If a newer set exists it replaces much of this review's lab advice." },
    { q: "What are the units of CRP 2.4, creatinine 97.8 and bilirubin 183?", why: "Read here as CRP in mg/L, creatinine and bilirubin in µmol/L. The protocol uses mg/dL in one place (CRP >1 mg/dL is concerning) and mg in another (CRP <10 mg is a negative screen). CRP 2.4 mg/L is fine; 2.4 mg/dL would not be." },
    { q: "What respiratory support did she need for RDS, and for how long?", why: "RDS is marked resolved and she is in room air, but the support, FiO₂, surfactant and antenatal steroid history are not recorded." },
    { q: "How is she being fed (NG, cup, breast) and is any IV fluid running?", why: "The IV drug route suggests there is a cannula. The true fluid total is enteral plus any IV, and it decides whether the line can come out." },
    { q: "Maternal and birth details: mode of delivery, pre-eclampsia, ruptured membranes, HIV, syphilis, hepatitis B, vitamin K at birth.", why: "None are in the note. They bear on the infection risk, the growth finding, the thrombocytopenia work-up and the prophylaxis." }
  ],

  numbers: [
    { label: "Gestation / PMA", value: "33+5 wk at birth; 34+5 wk on 10/12", note: "Born about 03/12/2026. The note's CGA matches this count. She reaches 35+0 on 13/12." },
    { label: "Weight", value: "BW 1.18 kg; now 1.165 kg (-15 g, -1.3%)", note: "Protocol expects BW back by week 2 (about 17/12). Use BW (1.18 kg) for fluid and drug calculations until current weight is above it." },
    { label: "Feeds now", value: "EBM 17 mL q3h = 136 mL/day = 115 mL/kg/day", note: "Within the 100-120 mL/kg/day range at which IV fluids can stop." },
    { label: "Feeds planned", value: "EBM 20 mL q3h = 160 mL/day = 136 mL/kg/day", note: "Day 5+ target for <1.5 kg: enteral 160 mL/kg/day (NNCP) = 189 mL/day = 23.6 mL q3h. ETAT VLBW table: 180 = 26.6 mL q3h." },
    { label: "Caffeine", value: "10 mg IV once daily = 8.5 mg/kg/day", note: "NNCP citrate maintenance 10 mg/kg/day = 11.8 mg. ETAT 5 mg/kg/day = 5.9 mg. Salt not stated." },
    { label: "Growth target", value: "15-20 g/kg/day = about 18-24 g/day", note: "Discharge asks for at least 20 g/kg/day (about 24 g/day) for 3 days in a row." },
    { label: "Bilirubin (TSB / DSB), 07/12", value: "183 / 9.6 µmol/L (10.7 mg/dL)", note: "Direct is about 5% of total. Start thresholds: NNCP 250 (<35 wk or <2 kg, day 2+); ETAT about 220-240 at 72 h+ for 32-34 wk." },
    { label: "Hb / Hct, 04/12", value: "22 g/dL / 59.2%", note: "Polycythaemia is Hb >22 or Hct >65% on two samples. Mean Hb at 1-3 days is 18.5." },
    { label: "Platelets, 04/12", value: "120 ×10⁹/L", note: "Mild thrombocytopenia (100-150). No transfusion threshold is near." },
    { label: "WBC / CRP, 04/12", value: "7.26 ×10⁹/L / 2.4", note: "WBC is within the safe range (concerning if <5 or >20). CRP units are not stated." },
    { label: "Urea / creatinine, 04/12", value: "3.6 / 97.8 (units not stated)", note: "A single value from DOL 2. No repeat." },
    { label: "Vitals", value: "HR 138-147, RR 46-48, T 36.8 °C, SpO₂ 95% in air", note: "All within the protocol's normal ranges." },
    { label: "Iron (due about 17/12)", value: "2 mg/kg/day = 2.4 mg; 4 mg/kg/day = 4.7 mg", note: "Elemental iron on BW. NNCP gives two different doses (see Plan vs protocol)." }
  ],

  problems: [
    {
      name: "Prematurity and very low birth weight, probably small for gestational age",
      status: "active",
      why: "At 33+5 weeks a weight of 1.18 kg is low. On the usual preterm charts it falls below the 3rd to 10th centile (general knowledge, please plot it to confirm). A small baby has a smaller store of glucose and fat and loses heat faster. Growth restriction also explains several of the lab findings below.",
      ddx: [
        { dx: "Placental insufficiency (for example maternal pre-eclampsia)", for: "The commonest cause of growth restriction, and Hb 22 and platelets 120 are in line with it.", against: "Maternal blood pressure and placental findings are not in the note." },
        { dx: "Twin pregnancy with early loss of a twin", for: "Stated in the note. Multiple pregnancy raises the risk of preterm birth and smaller babies.", against: "The twin was lost early, so the effect on this baby's growth is uncertain." },
        { dx: "Congenital infection (CMV, toxoplasma, syphilis)", for: "A cause of growth restriction and of low platelets.", against: "No rash, hepatosplenomegaly or other signs are described. Maternal results are not recorded." },
        { dx: "Wrong dates (baby is older than 33+5 weeks)", for: "Weight would then fit gestation better.", against: "The dating method is not recorded; the examination for maturity is not in the note." }
      ],
      check: [
        "Plot weight, length and head circumference on the preterm growth chart (Appendix 6); it is required weekly for all preterm babies.",
        "Record how the gestation was dated and the maternal history (see Confirm first).",
        "Keep her warm and in KMC when stable; temperature goal is 36.5-37.5 °C.",
        "Look for jaundice, poor feeding, hypotonia and a low glucose, all of which are commoner in small babies."
      ],
      refs: [
        { d: "NNCP", t: "§5.6 Weight gain; growth charts (Appendix 6)", p: "23, 92" },
        { d: "NNCP", t: "§4.3 KMC", p: "15" },
        { d: "GEN", t: "Centile interpretation and causes of growth restriction" }
      ]
    },
    {
      name: "Feeding and growth: intake below the day-8 protocol",
      status: "active",
      why: "She is on 17 mL q3h and the plan goes to 20 mL, but the protocol enteral target from day 5 is 160 mL/kg/day. The protocol also says to document all fluids daily and to use birth weight for calculations until the baby is above it. Her weight is 15 g below birth weight, which is on track. The risk is that growth slows if the volume does not catch up.",
      ddx: [
        { dx: "Volume limited by tolerance", for: "Preterm baby; the team may be advancing cautiously.", against: "Abdomen soft, not distended, no vomiting recorded, and she is stable in room air." },
        { dx: "Limited milk supply", for: "Volumes are often held back when the mother is expressing little.", against: "Not stated." },
        { dx: "Weight loss or gain trend is hidden", for: "Only one weight is given (1.165 kg on 10/12).", against: "A single weight 1.3% below BW at DOL 8 is reassuring." }
      ],
      check: [
        "Calculate mL/kg/day every day using BW 1.18 kg: 17 mL = 115; 20 mL = 136; 24 mL = 163 (protocol enteral target 160).",
        "If tolerated, advance 20 mL to about 24 mL q3h in the next 1-2 days, watching the abdomen. The protocol table itself rises by up to 30 mL/kg/day each day; its poor-weight-gain pathway uses 10 mL/kg/day steps.",
        "If the only reason for the IV line is caffeine, give it NG or by mouth and remove the cannula once enteral feeds are 100-120 mL/kg/day.",
        "Support the mother to express every 3 hours. If BW is not regained by day 14 (about 17/12), start fortification.",
        "Weigh daily; target 15-20 g/kg/day."
      ],
      refs: [
        { d: "NNCP", t: "Appendix 4, enteral feed tables", p: "90" },
        { d: "NNCP", t: "§5.5 Feeding and fluid guidance; weight for calculation", p: "22" },
        { d: "NNCP", t: "§5.6 Table 6 growth; Appendix 7 fortification", p: "24, 94" },
        { d: "NNCP", t: "§5.7 Weaning from IV fluids", p: "26" },
        { d: "ETAT", t: "Table 21, fluid requirements under 1.5 kg", p: "59-60" }
      ]
    },
    {
      name: "Apnoea of prematurity risk: caffeine at 34+5 weeks PMA",
      status: "watch",
      why: "Caffeine is started in babies under 1.5 kg or 33 weeks to prevent apnoea of prematurity. The protocol stops it above 34 weeks PMA and then observes for 3 days. She is already at 34+5 and no apnoea is recorded. Staying on it delays the start of the apnoea-free period that is needed for discharge.",
      ddx: [
        { dx: "Apnoea of prematurity", for: "Preterm and VLBW; usually resolves by about 34-36 weeks.", against: "No apnoea reported in the note; heart rate and breathing are normal." },
        { dx: "Caffeine dose or salt error", for: "10 mg is not a round figure for 1.18 kg, and the salt is not named.", against: "The dose is in the range of the protocol (5-10 mg/kg/day)." },
        { dx: "Sepsis, metabolic or anaemia cause of future apnoea", for: "Apnoea in a preterm baby can be the first sign of illness.", against: "No apnoea so far, WBC and CRP at DOL 2 were reassuring." }
      ],
      check: [
        "Record the indication and any apnoea or bradycardia events since birth.",
        "Confirm the salt: caffeine citrate 20 mg = caffeine base 10 mg.",
        "Senior decision today on stopping. If stopped, observe for 3 days (protocol) with monitoring, and if apnoea returns look for a cause before restarting.",
        "Note the protocol is inconsistent on who qualifies: §7.5.8 says birth weight <1.5 kg OR gestation <33 weeks; §2.2 says <1.5 kg AND <33 weeks. She meets the first but not the second."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.8 Methylxanthine therapy, stop at >34 weeks PMA", p: "41-42" },
        { d: "NNCP", t: "§2.2 Respiratory care", p: "8" },
        { d: "NNCP", t: "§18.1 Discharge criteria, respiratory", p: "82" },
        { d: "ETAT", t: "Appendix 2, caffeine", p: "65" }
      ]
    },
    {
      name: "Hyperbilirubinaemia of prematurity (TSB 183 on 07/12)",
      status: "watch",
      why: "Bilirubin of 183 µmol/L at about day 5 is under every threshold in the protocols, so no phototherapy is right. But there is only one value and it is now 3 days old. Prematurity, low birth weight and polycythaemia all raise the chance of jaundice, and the exam does not mention skin colour.",
      ddx: [
        { dx: "Physiological jaundice of prematurity", for: "Preterm and VLBW; direct fraction is low (about 5%).", against: "The trend is unknown." },
        { dx: "Increased red cell load", for: "Hb 22 and Hct 59 on DOL 2 can increase bilirubin production.", against: "Not confirmed on repeat." },
        { dx: "Sepsis, feeding problem or haemolysis", for: "Each can push bilirubin up.", against: "No sign of any of them; WBC and CRP were reassuring on DOL 2." }
      ],
      check: [
        "Examine and record the jaundice (face, chest, below the umbilicus) at each review.",
        "Repeat serum bilirubin (or transcutaneous bilirubin and confirm a high reading with serum) now. Serum is the basis for treatment.",
        "Treat as a threshold for her gestation and age: NNCP says 250 µmol/L at day 2+ for <35 weeks or <2 kg; ETAT chart gives about 220-240 at 72 h or more for 32-34 weeks. Use the lower one if unsure.",
        "Keep hydration and feeding up; add 20 mL/kg/day to fluids if phototherapy starts."
      ],
      refs: [
        { d: "NNCP", t: "§9.1-9.3 Risk factors and investigations", p: "49-50" },
        { d: "NNCP", t: "§9.4 Table 8, phototherapy thresholds", p: "50" },
        { d: "ETAT", t: "Table 19, preterm phototherapy thresholds", p: "55" },
        { d: "NNCP", t: "§5.7 Increased losses with phototherapy", p: "26" }
      ]
    },
    {
      name: "DOL 2 bloods: high Hb and Hct, mild thrombocytopenia (not repeated)",
      status: "watch",
      why: "Hb 22 sits on the protocol's polycythaemia line and Hct 59.2 is below its 65% limit, so neither is abnormal by the protocol. Platelets 120 is mildly low (100-150). These can go together in a growth-restricted baby. The point is that they are a single set from 6 days ago and nobody has said they are normal now.",
      ddx: [
        { dx: "Chronic intrauterine hypoxia or growth restriction", for: "Raises Hb and lowers platelets; the baby is small for gestation.", against: "Maternal and placental history not recorded." },
        { dx: "Placental transfusion (delayed cord clamping) or twin-related transfusion", for: "Listed causes of polycythaemia; this was a twin pregnancy.", against: "Cord clamping and placental findings not in the note." },
        { dx: "Early infection", for: "Can lower platelets.", against: "WBC 7.26, CRP 2.4 (if mg/L), no fever recorded, no antibiotics in the note." },
        { dx: "Sample effect (heel-prick or capillary)", for: "Capillary samples read higher Hb and Hct than venous (general knowledge).", against: "Sampling method is not stated." }
      ],
      check: [
        "Repeat FBC (Hb, Hct, platelets, WBC) and CRP. If Hb stays above 22 or Hct above 65% on a second sample, it is polycythaemia: manage per protocol.",
        "If platelets are still under 150 or falling, do the protocol work-up (smear, PT, aPTT, fibrinogen, culture, maternal HIV and syphilis).",
        "Transfusion thresholds do not apply at 120 (the lowest is under 30, or under 100 only with bleeding or surgery).",
        "Watch for bleeding, petechiae, jitteriness or poor feeding."
      ],
      refs: [
        { d: "NNCP", t: "§11.5 Polycythaemia", p: "64" },
        { d: "NNCP", t: "§11.4 Platelet disorders", p: "63-64" },
        { d: "NNCP", t: "Table 13, mean haemoglobin", p: "60" },
        { d: "NNCP", t: "§2.2 WBC and CRP in perinatal infection", p: "9" }
      ]
    },
    {
      name: "Renal function: one creatinine of 97.8 on DOL 2",
      status: "watch",
      why: "Creatinine on DOL 2 partly reflects the mother's level and usually falls over the first days. A single value that has not been followed up cannot show whether it fell. This matters little for a stable baby unless a renally cleared drug is added or urine output drops.",
      ddx: [
        { dx: "Maternal creatinine or normal early preterm value", for: "Early values in preterm babies are commonly high and fall.", against: "No repeat to show the fall." },
        { dx: "Acute kidney injury", for: "Possible in a sick or under-hydrated preterm baby.", against: "Urea is normal (3.6) and she is feeding." },
        { dx: "Dehydration or low volume", for: "Early intake in a VLBW baby is usually low.", against: "Weight is only 1.3% below BW." }
      ],
      check: [
        "Add urea, creatinine and electrolytes to the next draw.",
        "Chart urine output; protocol uses >1 mL/kg/hour as adequate.",
        "Avoid NSAIDs and nephrotoxic drugs until the trend is known."
      ],
      refs: [
        { d: "NNCP", t: "§10.2 Urine output >1 mL/kg/hr", p: "54" },
        { d: "NNCP", t: "§8.3 NSAIDs contraindicated in kidney injury", p: "48" },
        { d: "GEN", t: "Interpretation of early neonatal creatinine" }
      ]
    },
    {
      name: "Respiratory distress syndrome (resolved)",
      status: "resolved",
      why: "She is in room air with SpO₂ 95%, RR 46-48 and clear lungs, so this is correctly closed. The history of how much support she needed is not written, which matters for ROP and BPD risk.",
      ddx: [],
      check: [
        "Add the support she needed (CPAP, oxygen, surfactant, steroids) and how long, so the record is complete.",
        "Oxygen target when on oxygen is 90-95%, which she meets in air.",
        "Book ROP screening (see Next steps)."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.2 RDS", p: "36" },
        { d: "NNCP", t: "§2.2 Oxygen saturation target 90-95%", p: "8" }
      ]
    }
  ],

  compare: [
    {
      topic: "Feeding and fluid volume", verdict: "gap",
      protocol: "Birth weight <1.5 kg, day 5 onward: total fluid 180 mL/kg/day with enteral 160 (NNCP Appendix 4). ETAT table for 1-1.5 kg: 180 enteral. Stop IV fluids when enteral feeds reach 100-120 mL/kg/day. Use birth weight for calculations until current weight is above it.",
      current: "EBM 17 mL q3h = 136 mL/day = 115 mL/kg/day. Plan: 20 mL q3h = 160 mL/day = 136 mL/kg/day. Weight 1.165 kg (BW 1.18).",
      suggest: "Continue the increase and keep going: about 24 mL q3h meets 160 mL/kg/day (23.6 mL). Write the daily mL/kg/day in the note. Record any IV fluid so the true total is known.",
      refs: [{ d: "NNCP", t: "Appendix 4", p: "90" }, { d: "NNCP", t: "§5.5, §5.7", p: "22, 26" }, { d: "ETAT", t: "Table 21 and VLBW table", p: "59-60" }]
    },
    {
      topic: "Caffeine: stop point, dose and salt", verdict: "gap",
      protocol: "Maintenance caffeine citrate 10 mg/kg/day once daily IV, NG or PO (20 mg citrate = 10 mg base). Discontinue at >34 weeks PMA and observe for 3 days (p.42); the discharge criteria ask for no apnoea for 5-7 days without caffeine (p.82). ETAT lists 5 mg/kg/day without naming the salt.",
      current: "Caffeine IV 10 mg once daily = 8.5 mg/kg/day. PMA 34+5. No apnoea recorded.",
      suggest: "Ask a senior to decide on stopping now. Confirm the salt (citrate or base). If it continues for any reason, write the reason and consider NG or PO to avoid the line.",
      refs: [{ d: "NNCP", t: "§7.5.8", p: "41-42" }, { d: "NNCP", t: "§18.1", p: "82" }, { d: "ETAT", t: "Appendix 2, caffeine", p: "65" }]
    },
    {
      topic: "IV access and route of medicines", verdict: "check",
      protocol: "Stop IV fluids once enteral feeds are 100-120 mL/kg/day, to reduce blood draws and infection risk. Maintenance caffeine can be given IV, NG or PO.",
      current: "Caffeine is IV. Enteral feeds are 115 mL/kg/day. No IV fluid is written in the note.",
      suggest: "If the cannula exists only for caffeine, change the route and remove it. If other IV drugs are planned, say so in the note.",
      refs: [{ d: "NNCP", t: "§5.7 Weaning from IV fluids", p: "26" }, { d: "NNCP", t: "§7.5.8", p: "41" }]
    },
    {
      topic: "Hyperbilirubinaemia", verdict: "aligned",
      protocol: "Start phototherapy for <35 weeks or <2 kg at day 2 or later at 250 µmol/L (NNCP). ETAT gestation chart: about 220 (32 wk) to 240 (34 wk) at 72 h or more. Serum bilirubin guides treatment.",
      current: "TSB 183, DSB 9.6 µmol/L on 07/12. Not in phototherapy. No repeat since.",
      suggest: "No phototherapy needed on this value. Repeat the bilirubin now, because it is 3 days old, and record the jaundice on examination.",
      refs: [{ d: "NNCP", t: "Table 8", p: "50" }, { d: "ETAT", t: "Table 19", p: "55" }]
    },
    {
      topic: "Respiratory status and oxygen", verdict: "aligned",
      protocol: "Keep SpO₂ 90-95% when on oxygen. Discharge needs SpO₂ >90% in room air and no signs of respiratory distress. CPAP is for <33 weeks or <2 kg with any distress.",
      current: "RDS resolved. SpO₂ 95% in air, RR 46-48, clear lungs, symmetric chest.",
      suggest: "Matches. Add the history of support so the record is complete.",
      refs: [{ d: "NNCP", t: "§7.5.9 CPAP", p: "42" }, { d: "NNCP", t: "§18.1", p: "82" }]
    },
    {
      topic: "Blood count: haemoglobin, platelets and infection markers", verdict: "check",
      protocol: "Polycythaemia: Hb >22 g/dL or Hct >65% on two samples. Thrombocytopenia: 100-150 mild; transfuse only below 30, or under 100 with bleeding or surgery. WBC <5 or >20 is concerning for infection. CRP: >1 mg/dL concerning at 12-24 h; a screen is negative if CRP <10 mg.",
      current: "04/12: Hb 22, Hct 59.2, platelets 120, WBC 7.26, CRP 2.4. Not repeated. No antibiotics.",
      suggest: "Repeat FBC and CRP. If Hb stays above 22 or Hct above 65% on a second sample, manage as polycythaemia. If platelets stay under 150, follow the protocol's work-up. Confirm the CRP units.",
      refs: [{ d: "NNCP", t: "§11.4-11.5", p: "63-64" }, { d: "NNCP", t: "§2.2", p: "9" }, { d: "NNCP", t: "Table 12", p: "56" }]
    },
    {
      topic: "Renal function and urine output", verdict: "check",
      protocol: "Urine output above 1 mL/kg/hour is adequate. Avoid nephrotoxic drugs when it is low.",
      current: "Urea 3.6 and creatinine 97.8 on 04/12. No repeat. Urine output not recorded.",
      suggest: "Add urea and creatinine to the next draw and chart urine output.",
      refs: [{ d: "NNCP", t: "§10.2", p: "54" }]
    },
    {
      topic: "Glucose monitoring", verdict: "check",
      protocol: "Hypoglycaemia is a glucose below 2.2 mmol/L in a preterm baby. Prematurity, low birth weight, feeding difficulty, sepsis and hypothermia are listed risk factors; polycythaemia can also cause it (§11.5). The supplied protocols give treatment steps but no routine screening schedule for a stable preterm baby on enteral feeds.",
      current: "No glucose result or schedule in the note.",
      suggest: "Write the last glucose and how often it is checked. Check it when feeds change or if she is jittery, lethargic or feeding poorly. The frequency is a team decision (General practice).",
      refs: [{ d: "NNCP", t: "§6.1 Definition and risk factors", p: "29" }, { d: "GEN", t: "Routine glucose frequency for a stable VLBW baby" }]
    },
    {
      topic: "Weight, growth charting and fortification", verdict: "check",
      protocol: "Weigh daily. Plot preterm babies weekly on a growth chart. Expect BW back by week 2 and gain of 15-20 g/kg/day. If BW is not regained by day 14, enhance calories (fortify). Increase feeds toward 180-200 mL/kg/day if growth is poor.",
      current: "Weight 1.165 kg on 10/12; no trend, no growth chart or head circumference in the note.",
      suggest: "Add daily weights and a weekly plot. Review fortification at day 14 (about 17/12).",
      refs: [{ d: "NNCP", t: "§5.6 Table 6", p: "23-24" }, { d: "NNCP", t: "Appendix 7", p: "94" }]
    },
    {
      topic: "Temperature and kangaroo care", verdict: "aligned",
      protocol: "Axillary temperature 36.5-37.5 °C. Stable VLBW babies can have intermittent KMC; continuous KMC when stable with no or only mild respiratory distress.",
      current: "T 36.8 °C. Plan: keep KMC.",
      suggest: "Continue. Record the hours of KMC per day.",
      refs: [{ d: "NNCP", t: "§4.3", p: "15-16" }, { d: "NNCP", t: "§18.1", p: "82" }]
    },
    {
      topic: "Supplements, vitamin K and immunisation", verdict: "check",
      protocol: "Vitamin K at birth, 0.5 mg IM for <1.5 kg. Iron from 2 weeks for <35 weeks or <2 kg. NNCP gives two doses: 4 mg/kg/day for premature babies fully on breast milk (§5.6), and 2-4 mg/kg/day for VLBW, with a preventive dose of 2 mg/kg/day if not anaemic (discharge medicines). Vitamin D 400 IU daily. Refer for BCG, Polio 0 and Hepatitis B.",
      current: "None in the plan. She is DOL 8.",
      suggest: "Confirm vitamin K was given. Plan iron from about 17/12 and agree the dose with pharmacy (2.4 mg/day at 2 mg/kg or 4.7 mg/day at 4 mg/kg). Start vitamin D 400 IU. Record BCG, Polio 0 and Hepatitis B status. The timing for a baby this small follows the national immunisation schedule, which is not in the supplied protocols.",
      refs: [{ d: "NNCP", t: "§1.1.4 Vitamin K, immunisation", p: "2-3" }, { d: "NNCP", t: "§5.6 Supplementation", p: "25" }, { d: "NNCP", t: "§18.3 Discharge medications", p: "84" }, { d: "ETAT", t: "Newborn care, vitamin K", p: "56" }]
    },
    {
      topic: "ROP screening and cranial imaging", verdict: "check",
      protocol: "Preterm and LBW babies have ROP screening done or booked where available. Routine cranial ultrasound is for babies born under 32 weeks.",
      current: "Neither is mentioned. Born at 33+5 weeks, 1.18 kg.",
      suggest: "Book ROP screening (she is LBW and preterm). A routine cranial ultrasound is not required by the protocol at 33+5 weeks; scan if there are neurological signs or concern.",
      refs: [{ d: "NNCP", t: "§18.2", p: "82-83" }]
    }
  ],

  actions: {
    today: [
      { t: "Ask a senior to decide on caffeine: she is at 34+5 weeks PMA and the protocol stops it above 34 weeks with 3 days of observation. Confirm the salt and the indication first.", refs: [{ d: "NNCP", t: "§7.5.8", p: "41-42" }] },
      { t: "Advance feeds from 20 mL toward about 24 mL q3h (160 mL/kg/day on BW) as tolerated, and write the daily mL/kg/day in the note.", refs: [{ d: "NNCP", t: "Appendix 4", p: "90" }] },
      { t: "Repeat serum bilirubin and record the jaundice on exam." },
      { t: "Repeat FBC and CRP; add urea, creatinine and electrolytes. Confirm CRP units." },
      { t: "Fill in the history gaps: maternal and delivery details, dating method, support given for RDS, vitamin K, feeding route and any IV fluid." },
      { t: "Write the last glucose and how often it is checked." }
    ],
    week: [
      { t: "If caffeine is given only through an IV, switch to NG or PO and remove the cannula once feeds are 100-120 mL/kg/day.", refs: [{ d: "NNCP", t: "§5.7", p: "26" }] },
      { t: "Weigh daily, plot weekly on the preterm growth chart, and aim for 15-20 g/kg/day (about 18-24 g/day).", refs: [{ d: "NNCP", t: "§5.6", p: "23-24" }] },
      { t: "Review fortification at day 14 (about 17/12) if birth weight has not been regained.", refs: [{ d: "NNCP", t: "Appendix 7", p: "94" }] },
      { t: "Support the mother to express every 3 hours.", refs: [{ d: "NNCP", t: "§5.4-5.6", p: "21-24" }] },
      { t: "Start iron at 2 weeks (about 17/12) and vitamin D 400 IU; agree the iron dose with pharmacy.", refs: [{ d: "NNCP", t: "§18.2-18.3", p: "83-84" }] },
      { t: "Book ROP screening and record BCG, Polio 0 and Hepatitis B status.", refs: [{ d: "NNCP", t: "§18.2; §1.1.4", p: "82-83, 3" }] },
      { t: "Continue KMC and record the hours per day.", refs: [{ d: "NNCP", t: "§4.3", p: "15" }] }
    ],
    discharge: [
      { t: "No IV fluids; mature feeding skills; weight gain of at least 20 g/kg/day for 3 days in a row.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "No respiratory distress, SpO₂ above 90% in air, no apnoea for 5-7 days without caffeine.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Axillary temperature 36.5-37.5 °C out of the incubator for at least 3 days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "ROP screening done or booked; immunisation follow-up planned; iron and vitamin D prescribed with a demonstrated dose.", refs: [{ d: "NNCP", t: "§18.2", p: "82-83" }] },
      { t: "Review at 1 week (preterm under 35 weeks and birth weight under 2 kg).", refs: [{ d: "NNCP", t: "§18.4", p: "84" }] }
    ]
  },

  teaching: [
    "**Do the mL/kg/day sum every day.** 17 mL looks fine per feed, but on birth weight it is 115 mL/kg/day on day 8, below the 160 mL/kg/day in the table. Use birth weight until the baby weighs more than that.",
    "**Caffeine has a stop date.** The NNCP stops it above 34 weeks PMA. Every extra day on it is a day later for the 5-7 apnoea-free days that discharge needs.",
    "**Small for gestation brings a pattern.** Low glucose, low temperature, high haematocrit and low platelets go together in growth-restricted babies. Look for them, and repeat early labs rather than leaving them. (General practice)",
    "**Two bilirubin tables, one rule.** NNCP uses a single 250 µmol/L for <35 weeks, ETAT uses a chart by gestation and hours. When a baby is close to either, use the lower value and repeat the level.",
    "**A single early lab is a snapshot, not a verdict.** DOL 2 Hb, platelets and creatinine are rarely the baby's values on DOL 8. Date every set and repeat it."
  ]
};
