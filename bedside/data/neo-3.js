/* Learn BedSide review: Neonatology, Bed 3.
   Written from the note of 10/12/2026 (DOL 28). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-3"] = {
  title: "Neonate, DOL 28, born at 31+6 weeks, BW 1.58 kg",
  basedOn: "Note of 10/12/2026 (Dr Shofel and team)",
  reviewed: "11 Dec 2026",

  summary: "Boy born at 31+6 weeks, 1.58 kg, by caesarean section for non-reassuring fetal heart rate with placental abruption on a background of maternal pre-eclampsia. Course: RDS (extubated 18 days ago, now on room air), neonatal infection and septic shock (both recorded as resolved), IVH grade II on bedside ultrasound and GER grade 3. Today he is alert and active, T 36.8, HR 156, RR 48, SpO₂ 91% in air, abdomen soft. **The weight is the main concern: 1.34 kg, which is 15% below birth weight at day 28 and still drifting down** on 191 mL/kg/day of fortified feeds. Two exam findings, an **opisthotonic posture** and a **swollen right leg from a tissued IV line**, have no matching item in the plan.",

  findings: [
    { t: "Weight is falling, not rising.", d: "1.34 kg against BW 1.58 kg (−240 g, −15%). The protocol expects birth weight back by week 2 and then 15-20 g/kg/day." },
    { t: "Intake looks high on paper (191 mL/kg/day, about 150 kcal/kg/day), so volume is not the obvious answer.", d: "The protocol asks for other causes of poor growth to be looked for: anaemia, infection, electrolytes, losses from reflux, and whether the feeds are really being given." },
    { t: "Opisthotonic posture has no plan.", d: "In a preterm baby with IVH, reflux and a septic past, it needs a cause: reflux posturing, IVH extension, meningitis, metabolic or seizure activity." },
    { t: "Swollen right leg from a tissued IV line has no plan.", d: "Perfusion is recorded as normal. Skin, line status and follow-up are not. Extravasation is not covered by the protocols." },
    { t: "Iron, vitamin D and multivitamin were started at DOL 28.", d: "The protocol starts iron at 2 weeks. The doses cannot be checked without the product strengths, and the multivitamin and vitamin D may overlap." },
    { t: "Routine screening for a baby born before 32 weeks is not recorded:", d: "repeat cranial ultrasound, head circumference, ROP screening, immunisations, haemoglobin." }
  ],

  confirm: [
    { q: "Which weight was used for the 191 mL/kg/day?", why: "32 mL every 3 h is 256 mL/day. That is **191 mL/kg/day on today's 1.34 kg** but **162 mL/kg/day on birth weight 1.58 kg**. The protocol says to use birth weight for calculations until the current weight is above it. Both figures should be written in the note." },
    { q: "Are the weights real, and are the dates right?", why: "The table has 1/12, then '3/11', then 7/12 and 10/12. '3/11' is probably 3/12. Please confirm the dates, the scale, and whether the same conditions (naked, same time of day) were used. The swollen leg may also add a little to the weight." },
    { q: "Is the corrected gestation 35+1 correct?", why: "31+6 plus 28 days is **35+6** (35+5 if the day of birth is counted as day 1). The note says 35+1. It matters for the ROP screening date, the caffeine stop and the discharge planning." },
    { q: "What does 'GER grade 3' mean and how was it diagnosed?", why: "The protocols list GER as a cause of apnoea and of aspiration but give no grading and no management. Please record the grading system, how often he vomits or regurgitates, and any apnoea, desaturation or chest signs after feeds." },
    { q: "When does the opisthotonic posture occur?", why: "Only after feeds, or all the time? Does it ease when handled or held? Is there jitteriness, staring, or high-pitched cry? 'Good tone' and 'opisthotonic position' are written together, so the description needs to be clearer." },
    { q: "Is the 'IF 1.5 mL (0.8 kcal/mL)' infant-formula powder, and is it added to each feed?", why: "Read here as formula powder added per feed. NNCP Appendix 8 gives 1.6 mL of powder per 30 mL of EBM for 0.8 kcal/mL, so about 1.7 mL for a 32 mL feed. Please confirm the product and the volume." },
    { q: "What is in 'Fercefol 0.5 mL' and 'multivitamin 1 mL'?", why: "Read here as an iron + folic acid syrup and a multivitamin. The elemental iron per mL and the vitamin D per mL are needed to check the dose. Vitamin D is also ordered separately at 400 IU." },
    { q: "Leg: when did the line tissue, is it out, and what has been done?", why: "Skin colour, blistering, hardness, and any treatment given are not recorded. Is any IV line still in place, and is it still needed?" },
    { q: "What is missing from the note?", why: "Haemoglobin, electrolytes (Na, Ca, Mg), CRP, head circumference and length, the date of the IVH scan, ROP screening, vitamin K, BCG/polio/hepatitis B, caffeine (given? stopped?), and which antibiotics and how long were given for the earlier infection and shock." }
  ],

  numbers: [
    { label: "Gestation / corrected age", value: "31+6 wk at birth; about 35+6 wk now", note: "The note says 35+1. See 'Confirm these first'." },
    { label: "Weight", value: "1.34 kg (BW 1.58 kg): −240 g, −15%", note: "Target after the first 2 weeks: 15-20 g/kg/day, which is about 20-27 g/day at 1.34 kg." },
    { label: "Weight trend", value: "1.36 → 1.375 → 1.35 → 1.34 kg", note: "About −2 g/day over 9 days (1/12 to 10/12), about −5 g/day since 1.375 kg." },
    { label: "Feeds", value: "32 mL q3h = 256 mL/day", note: "191 mL/kg/day on 1.34 kg; 162 mL/kg/day on BW 1.58 kg. Was 30 mL q3h (240 mL/day)." },
    { label: "Protocol feed volume", value: "165-180 mL/kg/day", note: "Appendix 9, BW 1.5-2 kg, day 6 onward. On BW 1.58 kg that is 261-284 mL/day, or 33-36 mL q3h. Up to 180-200 mL/kg/day if growth is poor." },
    { label: "Energy (if 0.8 kcal/mL)", value: "256 mL × 0.8 = 205 kcal/day = 153 kcal/kg/day", note: "130 kcal/kg/day on BW. EBM alone at 0.67 kcal/mL would be 128 kcal/kg/day on 1.34 kg." },
    { label: "Iron target", value: "2-4 mg/kg/day elemental iron", note: "About 2.7-5.4 mg/day at 1.34 kg (3.2-6.3 mg/day on BW). Strength of Fercefol not known." },
    { label: "Vitamin D", value: "400 IU/day", note: "Ordered alone and also possibly inside the multivitamin." },
    { label: "Vitals", value: "T 36.8, HR 156, RR 48, SpO₂ 91% in air", note: "Within the protocol's normal ranges. SpO₂ above 90% in air is the discharge criterion, so 91% is close to the edge." },
    { label: "Hb transfusion threshold", value: "Below 7.5 g/dL (Hct 23%)", note: "Over 14 days old, no respiratory support. Below 8 g/dL if symptomatic, including poor weight gain. No Hb is recorded." }
  ],

  problems: [
    {
      name: "Weight loss and growth failure at DOL 28",
      status: "active",
      why: "Birth weight should be regained by week 2. At day 28 he is 15% below it and the last four weights go down (1.375 → 1.34 kg). On the note's numbers he is receiving 191 mL/kg/day and about 150 kcal/kg/day, so under-feeding alone is hard to believe and the protocol asks for the other causes to be looked for.",
      ddx: [
        { dx: "Feeds not actually delivered (vomiting and regurgitation from GER, missed feeds, feed volume lost in the tube or syringe)", for: "GER grade 3 is recorded; volume was only raised to 32 mL today.", against: "Volume and frequency of vomiting not written." },
        { dx: "Anaemia of prematurity", for: "Preterm nadir of Hb is 8-10 g/dL at 4-10 weeks; poor weight gain is listed as a sign.", against: "Hb not recorded; no tachycardia (HR 156) or apnoea." },
        { dx: "Ongoing or new infection (including the leg, urine, chest)", for: "Septic shock earlier in the stay, a tissued IV line with a swollen leg.", against: "Afebrile, active, warm extremities, CRT under 3 s." },
        { dx: "Electrolyte or metabolic problem (hyponatraemia, acidosis, hypophosphataemia/bone disease)", for: "Preterm on unfortified or recently fortified EBM, AKI risk after abruption and pre-eclampsia.", against: "No electrolyte or bone chemistry results in the note." },
        { dx: "Increased energy cost (work of breathing, hypothermia, PDA, BPD)", for: "Ventilated in the past; SpO₂ 91% in air.", against: "RR 48, no distress, T 36.8, no murmur recorded." },
        { dx: "Weighing or recording error", for: "Date '3/11' looks wrong; the leg swelling and equipment can change a reading.", against: "Four readings drift down together." }
      ],
      check: [
        "Re-weigh on the same scale, same conditions, and write the date on each reading. Weigh daily.",
        "Write both mL/kg/day figures (birth weight and current weight) and the kcal/kg/day in the note every day.",
        "Send FBC with Hb, CRP, Na, K, Ca, Mg, urea and creatinine. Add phosphate and alkaline phosphatase if the unit can (not in the protocols).",
        "Count vomits and regurgitation per day and observe a whole feed. Confirm every feed in the chart was really given (Appendix 7, step 5).",
        "Plot weight, length and head circumference on the preterm chart. Measure head circumference weekly (expected gain 0.5-1 cm/week).",
        "Only then think of more calories: the protocol adds 0.06 kcal/mL at a time. He is already on the 0.8 kcal/mL step (+0.13)."
      ],
      refs: [
        { d: "NNCP", t: "§5.6 Table 6 and poor weight gain steps", p: "24" },
        { d: "NNCP", t: "§5.5 weight for calculation", p: "22" },
        { d: "NNCP", t: "Appendix 7 algorithm, other causes of growth failure", p: "94" },
        { d: "NNCP", t: "§11.1 Anaemia", p: "60-61" }
      ]
    },
    {
      name: "Opisthotonic posture, with IVH grade II and a history of sepsis",
      status: "active",
      why: "The exam says 'good tone, flat fontanelle' and also 'opisthotonic position'. Back-arching after feeds is common with reflux, but a sustained extended posture in a preterm baby with an IVH is a neurological sign until shown otherwise. It is in the exam but not in the problem list or the plan.",
      ddx: [
        { dx: "Reflux-related arching (Sandifer-type posturing)", for: "GER grade 3; posture may follow feeds.", against: "A diagnosis of exclusion; needs the neurological causes ruled out first." },
        { dx: "IVH extension or post-haemorrhagic ventricular dilatation", for: "IVH grade II on bedside scan only; no repeat scan or head circumference recorded.", against: "Fontanelle flat, active." },
        { dx: "Meningitis or CNS infection", for: "Septic shock earlier; preterm.", against: "Afebrile, alert, feeding." },
        { dx: "Seizures or non-epileptic paroxysmal events", for: "Extension of the limbs and changes in vital signs can be seizure signs. Causes include hypocalcaemia, hypomagnesaemia, hyponatraemia, hypoglycaemia.", against: "Glucose is checked 6-hourly; no event described." },
        { dx: "Sequelae of hypoxia (abruption, non-reassuring fetal heart rate at delivery)", for: "Perinatal risk factors; Apgar scores and cord gas not in the note.", against: "Alert, feeding, good tone." },
        { dx: "Bilirubin encephalopathy", for: "Preterm babies are at risk at lower bilirubin levels.", against: "No jaundice on exam. Latest bilirubin not recorded." }
      ],
      check: [
        "Describe the posture exactly: when it occurs, how long, whether it settles on handling, and whether any eye, limb or breathing change goes with it. Video it if the unit allows.",
        "Senior neurological exam today. Check glucose, Na, Ca, Mg and bilirubin.",
        "Repeat the cranial ultrasound (formal if available) and measure head circumference now.",
        "If there is fever, bulging fontanelle, seizure-like events or a raised CRP, treat as possible meningitis and discuss an LP and antibiotics with the senior.",
        "The protocol covers seizures but not opisthotonus itself; EEG and imaging beyond ultrasound are outside it."
      ],
      refs: [
        { d: "NNCP", t: "§12.3 Seizures: causes and presentation", p: "67-68" },
        { d: "NNCP", t: "§7.5.8 Apnoea causes (IVH, infection, metabolic, GER)", p: "41" },
        { d: "NNCP", t: "§18.2 Cranial ultrasound under 32 weeks", p: "83" },
        { d: "GEN", t: "Posturing in a preterm baby needs a neurological cause excluded" }
      ]
    },
    {
      name: "Swollen right leg after a tissued IV line",
      status: "active",
      why: "Extravasation can cause skin loss, necrosis, a compartment problem and infection, and it can look mild early. The note records normal perfusion but gives no description of the skin, no time, no treatment and no follow-up plan. Neither protocol covers it.",
      ddx: [
        { dx: "Extravasation of IV fluid or drug", for: "The note says so.", against: "Severity depends on what was infusing (glucose, calcium, antibiotics), which is not recorded." },
        { dx: "Cellulitis or soft-tissue infection", for: "Preterm baby, recent sepsis.", against: "Afebrile; no spreading redness described." },
        { dx: "Deep vein thrombosis", for: "Possible if a deep or central line was in the leg.", against: "Perfusion normal; line type not recorded." },
        { dx: "Septic arthritis or osteomyelitis", for: "Swollen limb in a preterm baby with past sepsis.", against: "Moves freely? Not recorded." }
      ],
      check: [
        "Examine and write down: colour, blisters or skin loss, tightness, warmth, capillary refill, pulses, movement, and the size of the swelling (mark the edge).",
        "Remove the cannula if still in. Elevate the limb. Ask for senior or surgical review if there is blistering, necrosis or tightness.",
        "Record what was infusing and when it tissued.",
        "Review daily until settled. Decide whether any IV access is still needed: he is on full enteral feeds."
      ],
      refs: [
        { d: "GEN", t: "Extravasation is not covered by NNCP or ETAT" },
        { d: "NNCP", t: "§1.2 Infection prevention and control", p: "3" }
      ]
    },
    {
      name: "Gastro-oesophageal reflux, 'grade 3'",
      status: "active",
      why: "Reflux can cause poor weight gain, apnoea, desaturations and aspiration in a preterm baby, and the posture may be part of it. The plan's feeding advice (propped-up position in KMC, with a monitor) is sensible. The grade and the evidence for it are not given.",
      ddx: [
        { dx: "Physiological reflux of prematurity", for: "Very common at this age, usually improves with maturity.", against: "Grade 3 and weight loss suggest more than physiological." },
        { dx: "Feed volume too large or too fast", for: "191 mL/kg/day by current weight; volume was just raised.", against: "Birth-weight basis is 162 mL/kg/day." },
        { dx: "Feeding intolerance or early gut disease (NEC, obstruction)", for: "Poor weight gain; protocol lists vomiting as intolerance.", against: "Abdomen soft, not distended, bowel sounds present." },
        { dx: "Aspiration pneumonia", for: "The protocol names GERD as a cause.", against: "Chest clear, no distress, in air." }
      ],
      check: [
        "Record the grading system, number of vomits per day, and any link with apnoea or desaturation.",
        "Smaller, more frequent feeds or slower feeds if volume is the problem. Keep him upright or head-up after feeds; keep the monitor on.",
        "Look at the abdomen before each feed; bilious vomiting, distension or blood in stool stops feeds and calls for a senior.",
        "Acid suppressants and prokinetics are not in the protocols. In preterm babies they are generally avoided because of infection and NEC risk; decide with the senior and pharmacist. (General practice)",
        "For discharge teaching, the protocol advises sleeping flat on the back, so head-up positioning is for supervised use only."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.8 GERD listed as a cause of apnoea", p: "41" },
        { d: "NNCP", t: "Aspiration pneumonia, GERD as a cause", p: "35" },
        { d: "NNCP", t: "Table 5, feeding intolerance", p: "22-23" },
        { d: "NNCP", t: "§18.3 Sleeping position", p: "83-84" },
        { d: "GEN", t: "Reflux management in preterm babies" }
      ]
    },
    {
      name: "Intraventricular haemorrhage, grade II (bedside ultrasound)",
      status: "watch",
      why: "Grade II is usually stable, but the scan date and any repeat are not recorded, and he now has a new neurological sign. Ventricular dilatation can develop over weeks and shows as a fast-growing head or a full fontanelle.",
      ddx: [],
      check: [
        "Write the date of the scan. Repeat it now, and arrange a formal cranial ultrasound (routine for babies under 32 weeks where possible).",
        "Measure head circumference weekly; compare with the growth chart (0.5-1 cm/week expected).",
        "Look for a bulging fontanelle, splayed sutures, seizures, apnoea or a falling Hb.",
        "Note the plan for follow-up imaging and neurodevelopmental follow-up before discharge."
      ],
      refs: [
        { d: "NNCP", t: "§18.2 Cranial ultrasound under 32 weeks", p: "83" },
        { d: "NNCP", t: "§5.6 Table 6, head circumference", p: "24" }
      ]
    },
    {
      name: "Prematurity and low birth weight: supplements, ROP, vaccines",
      status: "watch",
      why: "Born at 31+6 weeks and 1.58 kg, so he meets the protocol criteria for iron (born under 35 weeks) and for ROP screening and routine cranial ultrasound (under 32 weeks). Iron, vitamin D and a multivitamin were only started today, and eye screening, vaccines and vitamin K are not in the note. He also needs ROP checking because he was ventilated.",
      ddx: [],
      check: [
        "Iron: 2-4 mg/kg/day elemental iron (2 mg/kg/day if not anaemic, 4 mg/kg/day if fully on breast milk). Write the dose in mg of elemental iron, not only in mL, and re-weigh every 4 weeks to adjust.",
        "Vitamin D: 400 IU/day in total. The protocol warns that many multivitamins contain very little vitamin D; check the label so he is not given less (or a lot more) than intended.",
        "Book ROP screening now. The usual first check is at about 4 weeks of age for babies under 32 weeks. (General practice)",
        "Confirm BCG, polio 0 and hepatitis B were given, and that vitamin K was given at birth.",
        "Caffeine: record whether it was ever given and when it stopped; the discharge criteria ask for 5-7 days without apnoea off caffeine."
      ],
      refs: [
        { d: "NNCP", t: "§5.6 Supplementation (iron, vitamin D, multivitamin)", p: "25" },
        { d: "NNCP", t: "§18.2-18.3 Iron under 35 weeks, discharge medications", p: "83-84" },
        { d: "NNCP", t: "§18.2 ROP screening", p: "83" },
        { d: "NNCP", t: "Newborn care: immunisation", p: "3" },
        { d: "ETAT", t: "Appendix 2, iron prophylaxis 2 mg/kg/day", p: "66" }
      ]
    },
    {
      name: "Resolved problems: RDS, neonatal infection, septic shock",
      status: "resolved",
      why: "Extubated 18 days ago and now stable on room air with a clear chest. SpO₂ 91% is above the 90% discharge cut-off but low for a baby at about 35 weeks, so it should be watched, especially during and after feeds. The antibiotic course, cultures and any lumbar puncture for the earlier infection are not in this note.",
      ddx: [],
      check: [
        "Trend SpO₂ in air, including during feeds and sleep. Fall below 90% should be explained (reflux, aspiration, early BPD).",
        "Record the antibiotics, the duration and the cultures in the file, because they affect the meningitis question above.",
        "Monitor for BPD signs: oxygen need, work of breathing, growth."
      ],
      refs: [
        { d: "NNCP", t: "§18.1 SpO₂ above 90% in room air", p: "82" },
        { d: "NNCP", t: "§7.4 Oxygen targets", p: "34" }
      ]
    }
  ],

  compare: [
    {
      topic: "Feed volume and fortification", verdict: "aligned",
      protocol: "Weight for calculation is birth weight until the current weight is above it. For BW 1.5-2 kg, from day 6 total fluid is 165-180 mL/kg/day, all enteral. If growth is poor, increase up to 180-200 mL/kg/day, feed at least 8 times a day and add calories in steps of 0.06 kcal/mL. 0.8 kcal/mL (24 kcal/30 mL) needs 1.6 mL of formula powder per 30 mL of EBM.",
      current: "32 mL q3h (raised from 30 mL) = 191 mL/kg/day on 1.34 kg, 162 on BW. Fortified to about 0.8 kcal/mL with 1.5 mL formula. No IV fluid.",
      suggest: "The volume is inside the protocol range on either weight and the fortification step matches Appendix 8. Write both mL/kg/day values. Confirm the powder volume per feed (1.5 mL is slightly under 1.7 mL for 32 mL).",
      refs: [{ d: "NNCP", t: "§5.5 weight for calculation", p: "22" }, { d: "NNCP", t: "Appendix 8 fortification table", p: "95" }, { d: "NNCP", t: "Appendix 9, BW 1.5-2 kg", p: "96" }]
    },
    {
      topic: "Weight trend and growth monitoring", verdict: "gap",
      protocol: "Expect birth weight by week 2, then 15-20 g/kg/day. If not gaining: maximise volume, feed 8 times a day, check that feeds are given, treat hypothermia, look for feeding intolerance and 'investigate other causes of growth failure'. Weekly plotting on the preterm chart; head circumference weekly.",
      current: "Weight 1.36 → 1.375 → 1.35 → 1.34 kg, 15% below BW. Plan only raises the volume and fortifies. No work-up, growth chart or head circumference mentioned.",
      suggest: "Treat this as growth failure with a cause to find. Check the dates, re-weigh, send Hb, CRP, electrolytes, count the vomits, and plot the chart. Review daily with the senior.",
      refs: [{ d: "NNCP", t: "§5.6 Table 6, poor weight gain", p: "24" }, { d: "NNCP", t: "Appendix 7", p: "94" }]
    },
    {
      topic: "Anaemia check", verdict: "check",
      protocol: "Preterm Hb nadir 8-10 g/dL at 4-10 weeks. Transfuse if Hb below 7.5 g/dL after 14 days on room air, or below 8 g/dL with symptoms, including weight gain below 10 g/kg/day over 4 days on at least 120 kcal/kg/day. Oral iron for anaemia of prematurity.",
      current: "No Hb in the note. Iron started today. Plan says 'monitor for any bleeding tendency' without a reason or a result.",
      suggest: "Send a FBC. His weight and calorie figures fit the symptom criterion if Hb is under 8 g/dL. Write why bleeding is being watched (any platelet or clotting result?).",
      refs: [{ d: "NNCP", t: "§11.1 Anaemia, Table 14", p: "60-61" }]
    },
    {
      topic: "Opisthotonic posture and neurological follow-up", verdict: "check",
      protocol: "Seizure causes include IVH, CNS infection, hypoglycaemia, hypocalcaemia, hypomagnesaemia, and hypo/hypernatraemia. Seizures can be subtle (limb extension, vital sign changes). IVH, infection and metabolic causes are all listed under apnoea. No section on opisthotonus.",
      current: "Exam: 'good tone, opisthotonic position'. Plan: 'close monitoring of vital signs'. No neurological item.",
      suggest: "Add it to the problem list. Describe it, get a senior review, check glucose, Na, Ca, Mg, bilirubin, repeat the head scan, and decide on infection work-up.",
      refs: [{ d: "NNCP", t: "§12.3", p: "67-68" }, { d: "NNCP", t: "§7.5.8", p: "41" }]
    },
    {
      topic: "IV line extravasation and swollen leg", verdict: "outside",
      protocol: "Not covered by NNCP or ETAT. NNCP lists IPC as the basis of infection control.",
      current: "Swollen right leg 'from tissueing IV line'; CRT under 3 s, pulses palpable. Plan: 'maintain IPC', 'monitor perfusion and urine output'.",
      suggest: "Remove the line, elevate, examine and record the skin and perfusion every shift, mark the swelling margin, and call a senior or surgical review for blistering, tightness or colour change. Review the need for any IV access. (General practice)",
      refs: [{ d: "NNCP", t: "§1.2 IPC", p: "3" }, { d: "GEN", t: "Extravasation management" }]
    },
    {
      topic: "Gastro-oesophageal reflux", verdict: "outside",
      protocol: "GERD is named as a cause of apnoea and aspiration pneumonia. There is no reflux grading and no treatment section. KMC is encouraged for stable LBW babies; discharge advice is to sleep flat on the back.",
      current: "GER grade 3. Feeds in a propped-up position while in KMC, with a monitor; mother educated. No drug for reflux.",
      suggest: "Positioning and monitoring match good practice. Add the grading, the number of vomits per day, and a plan if weight keeps falling. Medicines for reflux are outside the protocols; discuss with the senior and pharmacist.",
      refs: [{ d: "NNCP", t: "§7.5.8", p: "41" }, { d: "NNCP", t: "§4.3 KMC", p: "15-16" }, { d: "GEN", t: "Reflux management in preterm babies" }]
    },
    {
      topic: "Iron, vitamin D and multivitamin", verdict: "check",
      protocol: "Iron for babies under 35 weeks or under 2 kg from 2 weeks of age: 2-4 mg/kg/day elemental iron (2 mg/kg/day preventive; 4 mg/kg/day if fully breast milk). Vitamin D 400 IU/day. Multivitamin must be checked for enough vitamin D.",
      current: "Started today: multivitamin 1 mL OD, Fercefol 0.5 mL OD, vitamin D 400 IU OD. Strengths not written.",
      suggest: "Write the elemental iron in mg and compare with 2.7-5.4 mg/day (2-4 mg/kg at 1.34 kg). Check the vitamin D in the multivitamin so the total is about 400 IU, not double. Iron was due at about DOL 14, so it is about 2 weeks late.",
      refs: [{ d: "NNCP", t: "§5.6", p: "25" }, { d: "NNCP", t: "§18.2-18.3", p: "83-84" }, { d: "ETAT", t: "Appendix 2, iron", p: "66" }]
    },
    {
      topic: "IVH and cranial imaging", verdict: "check",
      protocol: "Routine cranial ultrasound for all babies born under 32 weeks where possible. IVH is a listed cause of apnoea and seizures.",
      current: "IVH grade II on bedside ultrasound. Date and repeat not recorded.",
      suggest: "Record the date; repeat the scan now given the new posture; weekly head circumference.",
      refs: [{ d: "NNCP", t: "§18.2", p: "83" }, { d: "NNCP", t: "§7.5.8", p: "41" }]
    },
    {
      topic: "ROP screening, immunisation, vitamin K", verdict: "check",
      protocol: "Preterm and LBW babies must have ROP screening done or booked before discharge. A follow-up plan for immunisation is needed (BCG, polio 0, hepatitis B). Vitamin K at birth.",
      current: "None of these is recorded.",
      suggest: "Book the eye screening now (born at 31+6 weeks and ventilated). Tick off BCG, OPV0, hepatitis B and vitamin K in the file.",
      refs: [{ d: "NNCP", t: "§18.2", p: "83" }, { d: "NNCP", t: "Newborn care: immunisation", p: "3" }]
    },
    {
      topic: "Respiratory status and oxygen", verdict: "aligned",
      protocol: "SpO₂ above 90% in room air for discharge; RR 30-60. No respiratory distress.",
      current: "Stable in air, SpO₂ 91%, RR 48, clear chest, 18 days post extubation. Plan: monitor work of breathing and SpO₂.",
      suggest: "Appropriate. Note that 91% leaves little margin; explain any dip below 90%.",
      refs: [{ d: "NNCP", t: "§18.1", p: "82" }]
    },
    {
      topic: "Temperature and kangaroo care", verdict: "aligned",
      protocol: "Axillary temperature 36.5-37.5 °C. KMC for stable LBW babies, and for the mother to practise regularly.",
      current: "T 36.8. KMC with a propped-up position and a monitor; mother educated.",
      suggest: "Continue. Keep recording the temperature in KMC and out of the incubator.",
      refs: [{ d: "NNCP", t: "§4.3 KMC", p: "15-16" }, { d: "NNCP", t: "§18.1", p: "82" }]
    },
    {
      topic: "Perfusion, urine output and glycaemia", verdict: "aligned",
      protocol: "Sepsis and shock signs include CRT over 3 s and HR over 180 or under 80. Treat glucose under 2.5 mmol/L (45 mg/dL).",
      current: "CRT under 3 s, warm extremities, HR 156. Plan: monitor perfusion, urine output, glycaemia 6-hourly.",
      suggest: "Reasonable. Add a daily total urine output in mL/kg/h if the kidneys were affected by the maternal illness.",
      refs: [{ d: "NNCP", t: "Table 10", p: "53" }, { d: "NNCP", t: "§6.1", p: "29" }]
    }
  ],

  actions: {
    today: [
      { t: "Examine the right leg and write down the skin, perfusion, margins of the swelling and any treatment. Remove the line if still in place and decide whether any IV access is needed." },
      { t: "Describe the opisthotonic posture, ask for senior neurological review, and check glucose, Na, Ca, Mg and bilirubin." },
      { t: "Re-weigh on the same scale and confirm all four dates. Write mL/kg/day on both birth weight and current weight." },
      { t: "Send FBC with Hb, CRP and electrolytes with urea and creatinine." },
      { t: "Write the product, strength and elemental dose of Fercefol, the multivitamin and vitamin D." },
      { t: "Record the 'GER grade 3' definition and the number of vomits per day." }
    ],
    week: [
      { t: "Repeat the cranial ultrasound and measure head circumference weekly." },
      { t: "Book ROP screening and check BCG, OPV0, hepatitis B and vitamin K." },
      { t: "Daily weight with a target of 15-20 g/kg/day (about 20-27 g/day). If still falling after the work-up, review the feeding plan with the senior." },
      { t: "Decide whether to add calories (steps of 0.06 kcal/mL) or raise volume (180-200 mL/kg/day) only after intake has been confirmed and other causes excluded." },
      { t: "Review the leg daily until healed." },
      { t: "Plot weight, length and head circumference on the preterm growth chart." }
    ],
    discharge: [
      { t: "No IV fluids; mature feeding skills; weight gain of at least 20 g/kg/day for 3 days in a row.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "No respiratory distress, SpO₂ above 90% in air, no apnoea for 5-7 days off caffeine (if ever given).", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Axillary temperature 36.5-37.5 °C out of the incubator for 3 days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "ROP screening done or booked; cranial ultrasound done; immunisation plan; iron and vitamin D prescribed with the dose and demonstration to the caregiver.", refs: [{ d: "NNCP", t: "§18.2", p: "83" }] },
      { t: "Stop fortification about 3 days before discharge so that weight gain on breast milk alone can be checked.", refs: [{ d: "NNCP", t: "§5.6", p: "25" }] },
      { t: "Sleeping flat on the back; follow-up at 1 week (preterm under 35 weeks, BW under 2 kg).", refs: [{ d: "NNCP", t: "§18.3-18.4", p: "83-84" }] }
    ]
  },

  teaching: [
    "**Name the weight you used.** The same 32 mL feed is 191 mL/kg/day on today's weight and 162 mL/kg/day on birth weight. The protocol uses birth weight until the baby is heavier than that.",
    "**A falling weight on a high intake is not a volume problem.** Look for losses (vomiting), anaemia, infection, electrolytes and work of breathing before adding more milk or more calories.",
    "**Posture is a finding, not a diagnosis.** Arching with reflux is common, but in a preterm baby with an IVH and past sepsis it should be described, examined and explained.",
    "**A tissued line needs follow-up, not only a note.** Look at the skin and perfusion every shift and mark the edge of the swelling. The national protocols do not cover this. (General practice)",
    "**A multivitamin is not a vitamin D supplement.** NNCP warns that many contain very little. Write the vitamin D content so the total is 400 IU.",
    "**Corrected age matters.** 31+6 plus 28 days is 35+6 weeks; check the calculation because screening and discharge decisions depend on it."
  ]
};
