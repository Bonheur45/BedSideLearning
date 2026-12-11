/* Learn BedSide review: Neonatology, Bed 4.
   Written from the note with labs up to 09/12/2026 (DOL 64). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-4"] = {
  title: "Neonate, DOL 64, born at 26+3 weeks, BW 0.95 kg (ELBW)",
  basedOn: "Note with labs to 09/12/2026 (Dr Shofel and team)",
  reviewed: "11 Dec 2026",

  summary: "Boy born at 26+3 weeks, 0.95 kg, now 35+4 weeks PMA and 1.28 kg (07/12). A long NICU course: early hypernatraemia and hyperkalaemia, coagulase-negative staphylococcus in the first blood culture, repeated high CRP, recurrent hypokalaemia, anaemia of prematurity, IVH (grade II or III) and a possible BPD. Today he is alert, SpO₂ 96% on 0.5 L/min by nasal prongs, RR 46, HR 148, T 36.8, no distress, abdomen soft. He takes 28 mL of fortified EBM every 3 hours (175 mL/kg/day, about 140 kcal/kg/day), prednisolone 2 mg/kg daily (day 2), hydrochlorothiazide 2 mg/kg twice daily, iron-folate, a multivitamin and vitamin D. The review finds five points: a systemic steroid that the protocol does not support at this oxygen level, poor weight gain despite high calories, an ALP of 859 with a low magnesium that point to bone disease of prematurity, an SpO₂ above target with no ROP screening recorded, and dates and an IVH grade in the note that do not agree.",

  findings: [
    { t: "Prednisolone 2 mg/kg is outside the protocol.", d: "The NNCP allows only dexamethasone, and only for severe BPD on 2 L/min or more for over 2 weeks. He is on 0.5 L/min. It also asks for daily glucose when a steroid is given, and the note has no glucose." },
    { t: "Weight gain is poor.", d: "0.95 kg to 1.28 kg in about 64 days is about 5 g/day (about 4-5 g/kg/day), against 15-20 g/kg/day, despite 140 kcal/kg/day. The weights also swing (1.350, 1.155, 1.280)." },
    { t: "ALP 859 with Mg 0.61 and no phosphate result.", d: "This pattern points to metabolic bone disease of prematurity. The plan only doubles vitamin D to 800 IU." },
    { t: "SpO₂ 96% is above the 90-95% target, and no ROP screening is recorded.", d: "He is 26 weeks at birth and on oxygen. The note also says both 'on RA' and 'on 0.5 L/min'." },
    { t: "The note's dates and IVH grade do not agree.", d: "DOL 64 implies birth about 07/10, but labs are dated 01/10 to 05/10. IVH is written as grade II with grade 3 arrowed beside it." }
  ],

  confirm: [
    { q: "Which dates are right: DOL 64, or the lab dates from 01/10?", why: "DOL 64 and PMA 35+4 put his birth at about 07/10/2026. Labs dated 01/10, 03/10 and 05/10 fall before that. If the lab dates are right he was born in late September, is over 70 days old and is about 36+ weeks PMA. That changes the BPD classification at 36 weeks PMA and the ROP timing." },
    { q: "Is he in room air or on oxygen, and how much?", why: "The note says 'still desaturating on RA' and also 'SpO₂ 96% on 0.5 [L/min]' and plans 'keep on oxygen nasal prongs'. Write the flow, FiO₂ and what the desaturations are (how low, how often, with feeds?)." },
    { q: "IVH grade II or grade III? Date of the last scan, and head circumference?", why: "The note shows both. Grade 3 carries a risk of ventricular dilatation, so weekly scans and head circumference matter. The fontanelle is soft." },
    { q: "Why prednisolone, at what total dose and for how long?", why: "It is marked 'D2' with a dose of 2 mg/kg once daily (about 2.6 mg/day at 1.28 kg). The indication, the planned course, the taper and who agreed it are not written." },
    { q: "What are the weight dates, and which weight is used for doses?", why: "1.350, then 1.155, then 1.280 kg (07/12) have no dates for the first two. The note gives 175 mL/kg/day in one place and 180 in another; 28 mL q3h is 175 at 1.28 kg and 180 at about 1.24 kg." },
    { q: "How much elemental iron is in 0.5 mL of Fercefol, and how much vitamin D is in the multivitamin?", why: "The iron dose in mg/kg and the total vitamin D cannot be worked out from the note. The vitamin D plan is going up to 800 IU on top of the multivitamin." },
    { q: "Transfusion and antibiotic history, and the latest CRP?", why: "Hb went 12.9 (25-26/11), 15.2 (02/12), 10.3 (09/12), which suggests a transfusion that is not written. CRP was 44.5, 65.1 and 36.2 at three points, with no antibiotic course noted and no CRP in the last two sets. Units of CRP are not stated (read as mg/L)." },
    { q: "Has ROP screening been done?", why: "Not mentioned. At 26+3 weeks and on oxygen it should be done or booked." }
  ],

  numbers: [
    { label: "Gestation / PMA", value: "26+3 wk at birth; 35+4 wk (per note)", note: "36+0 is about 3 days away. See the date mismatch in Confirm first." },
    { label: "Weights", value: "BW 0.95 kg; 1.350, 1.155, then 1.280 kg (07/12)", note: "The drop from 1.350 to 1.155 is -195 g (-14%). Current weight is above BW, so use it for calculations." },
    { label: "Weight gain since birth", value: "+330 g in about 64 days = about 5 g/day", note: "Target 15-20 g/kg/day = about 19-26 g/day at 1.28 kg." },
    { label: "Feeds", value: "EBM 28 mL q3h = 224 mL/day = 175 mL/kg/day", note: "Note says 180 mL/kg/day in the plan; 180 would be 230 mL/day (28.8 mL q3h)." },
    { label: "Calories", value: "175 mL/kg x 0.8 kcal/mL = 140 kcal/kg/day", note: "180 x 0.8 = 144 kcal/kg/day in the plan." },
    { label: "Fortification", value: "1.3 mL formula powder per feed (if per 28 mL) is about 0.79 kcal/mL", note: "NNCP Appendix 8 for 0.8 kcal/mL: about 1.5 mL per 28 mL of EBM (1.6 mL per 30 mL)." },
    { label: "Prednisolone", value: "2 mg/kg once daily = about 2.6 mg/day", note: "About twice the dexamethasone-equivalent of the protocol's starting 0.15 mg/kg/day (General practice conversion; verify with pharmacy)." },
    { label: "Hydrochlorothiazide", value: "2 mg/kg twice daily = 2.6 mg/dose, 5.1 mg/day", note: "Not in the protocols. 'D10' read as day 10." },
    { label: "Oxygen", value: "0.5 L/min by nasal prongs; SpO₂ 96%", note: "Protocol target 91-95% (BPD) or 90-95%." },
    { label: "Vitals", value: "HR 148, RR 46, T 36.8 °C, CRT <3 s", note: "All within the protocol's normal ranges." },
    { label: "ALP / Ca / Mg, 09/12", value: "859 / 2.27 / 0.61 mmol/L", note: "ALP was 191 (25-26/11), 880 (02/12). Mg was 0.78-0.9 before. Phosphate not measured." },
    { label: "Na / K / Cl, 09/12", value: "136 / 4.5 / 104 mmol/L", note: "Na was 131 on 25/11 and 02/12. K was 2.3-2.9 on five checks between 08/10 and 25/11." },
    { label: "Hb, 09/12", value: "10.3 g/dL (MCV 84)", note: "Week 3+ transfusion thresholds: 8.5 on significant respiratory support, 7.5 without." },
    { label: "WBC / platelets, 09/12", value: "11.48 / 199 ×10⁹/L", note: "Both normal." },
    { label: "CRP history", value: "44.5 (08/10), 65.1 (29/10), 36.2 (25-26/11)", note: "None recorded on 02/12 or 09/12." }
  ],

  problems: [
    {
      name: "Poor growth on high-calorie fortified feeds",
      status: "active",
      why: "About 5 g/day over 64 days is a quarter of the expected gain, even at 140 kcal/kg/day. The protocol says that if a baby is not gaining, other causes of growth failure should be sought. Several are present here: chronic lung disease, a long infection history, repeated steroid and diuretic treatment, anaemia and bone disease. The unexplained weight swings make the trend hard to read.",
      ddx: [
        { dx: "Increased energy use from chronic lung disease (BPD)", for: "On oxygen at DOL 64; chronic lung disease raises energy use.", against: "No respiratory distress, RR 46." },
        { dx: "Diuretic and fluid shifts", for: "Weight fell 195 g (-14%) between two weights, then rose. Hydrochlorothiazide is on.", against: "Dates of the weights are missing." },
        { dx: "Metabolic bone disease and electrolyte loss", for: "ALP 859, Mg 0.61, repeated K and Na losses.", against: "Calcium is normal (2.27)." },
        { dx: "Recurrent infection or steroid catabolism", for: "CRP high three times, now on prednisolone.", against: "WBC 11.48 and platelets 199 are normal." },
        { dx: "Feeds not given in full, or poor tolerance", for: "Possible with a tube-fed baby on nasal prongs.", against: "Abdomen soft, stools passed, no vomiting recorded." }
      ],
      check: [
        "Weigh daily, date every weight, and plot weekly with head circumference on the preterm growth chart (Appendix 6).",
        "Calculate mL/kg/day and kcal/kg/day with the current weight. Make the note give one figure (175 or 180).",
        "Check that the fortification is made to the protocol table: 0.8 kcal/mL needs about 1.5 mL of formula powder per 28 mL of EBM.",
        "Review the 130 mL/kg/day fluid limit that the BPD section suggests against the 180-200 mL/kg/day for poor growth; the team decides, but write the reason.",
        "Ask for a nutrition or pharmacy review, and treat the causes listed above."
      ],
      refs: [
        { d: "NNCP", t: "§5.6 Table 6; poor weight gain", p: "23-24" },
        { d: "NNCP", t: "Appendix 7, enhanced-calorie feeding", p: "94" },
        { d: "NNCP", t: "Appendix 8, fortification table (0.8 kcal/mL)", p: "95" },
        { d: "NNCP", t: "§7.5.7 BPD, nutrition and fluid restriction", p: "40" }
      ]
    },
    {
      name: "Possible bronchopulmonary dysplasia, still oxygen-dependent",
      status: "active",
      why: "He has needed oxygen for over 28 days, which is the usual way BPD is defined, though the note keeps a question mark. SpO₂ is 96% on 0.5 L/min, above the protocol target of 91-95%. High saturations in an extremely preterm baby raise the risk of ROP. The note also says both 'on RA' and 'on oxygen'.",
      ddx: [
        { dx: "BPD", for: "26 weeks, on oxygen at DOL 64, on a diuretic and a steroid.", against: "Not yet formally classified; PMA is a few days short of 36 weeks." },
        { dx: "Anaemia raising oxygen need", for: "Hb 10.3 and falling; the protocol lists increased oxygen need as an anaemia sign.", against: "Above the transfusion threshold of 8.5." },
        { dx: "Recurrent infection or aspiration", for: "CRP raised on three occasions; preterm tube feeding.", against: "Clear chest, no distress." },
        { dx: "Fluid overload or a patent ductus", for: "Diuretic was started, which suggests a fluid issue.", against: "No murmur: 'S1 and S2 audible, no added sounds'." }
      ],
      check: [
        "Write the actual flow and FiO₂ and wean to keep SpO₂ 90-95% (91-95% in the BPD section).",
        "Classify the BPD at 36 weeks PMA (about 13/12 by the note) by how much support he needs.",
        "Book ROP screening if it has not been done, and record the result.",
        "Nasal washout as needed (in the plan). Keep the head midline and the airway clear.",
        "Check Hb and look for infection if the oxygen need rises."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.7 BPD; oxygenation 91-95%", p: "40" },
        { d: "NNCP", t: "§2.2 Oxygen target 90-95% to prevent ROP and BPD", p: "8" },
        { d: "NNCP", t: "§11.1 Anaemia, clinical presentation", p: "60" },
        { d: "NNCP", t: "§18.2 ROP screening", p: "82-83" }
      ]
    },
    {
      name: "Prednisolone 2 mg/kg daily (day 2) and hydrochlorothiazide",
      status: "active",
      why: "Systemic steroids in a preterm baby help to get off oxygen but can cause high glucose, high blood pressure, infection, bowel perforation, slower growth and bone loss. The NNCP supports only dexamethasone, and only for severe BPD oxygen-dependent for more than 2 weeks on 2 L/min or more. At 0.5 L/min he does not meet that. The protocol also tells the team to avoid long-term diuretics.",
      ddx: [
        { dx: "Steroid indicated for severe BPD", for: "Oxygen-dependent for weeks; the team has chosen it.", against: "Flow is only 0.5 L/min; drug and dose differ from the protocol." },
        { dx: "Steroid for another reason (for example low blood pressure, adrenal)", for: "Not stated in the note.", against: "No other indication is written." },
        { dx: "Diuretic needed for fluid overload", for: "BPD section lists diuretics for fluid overload.", against: "Hydrochlorothiazide is not the protocol drug (furosemide and spironolactone) and can lower sodium, potassium and magnesium." }
      ],
      check: [
        "Write the indication, planned length and taper of the steroid, and get a senior to confirm it.",
        "Check glucose every day while on the steroid (protocol), and record blood pressure.",
        "Repeat CRP and look for infection before and during the course; a steroid can hide fever.",
        "Check the doses with pharmacy: prednisolone about 2.6 mg/day and hydrochlorothiazide 2.6 mg per dose at 1.28 kg. The steroid is roughly double the dexamethasone-equivalent start dose in the protocol.",
        "Set a date to stop or change the diuretic, and follow Na, K, Mg and Ca while it runs."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.7 BPD: diuretics and steroids", p: "40" },
        { d: "NNCP", t: "§6.2 Hyperglycaemia, glucose daily on corticosteroids", p: "32" },
        { d: "GEN", t: "Steroid dose equivalence; steroid side effects; thiazide dosing" }
      ]
    },
    {
      name: "Metabolic bone disease of prematurity: ALP 859 and low magnesium",
      status: "active",
      why: "ALP rose from 191 to 880 in a week and stays at 859. Values this high in an extremely preterm baby are a common sign of bone mineral loss. Calcium is normal (2.27), so phosphate is the missing piece. Magnesium is 0.61 and low. Steroids, diuretics and long hospital stay make it worse.",
      ddx: [
        { dx: "Metabolic bone disease (phosphate, calcium and vitamin D deficiency)", for: "26 weeks, long stay, ALP 859, diuretic and steroid, on EBM.", against: "Calcium normal; no fractures or rib signs are described." },
        { dx: "Cholestasis or liver disease", for: "ALP is also raised in liver disease.", against: "No bilirubin or GGT is given; stools are greenish, which is normal." },
        { dx: "Transient high ALP of infancy", for: "A benign rise that settles.", against: "A rise to 880 with a low Mg and a thiazide is less likely benign." }
      ],
      check: [
        "Add phosphate, calcium, magnesium, ALP (and GGT if cholestasis is a concern) to the next draw, and consider a wrist or chest film if available.",
        "Pharmacy and team to agree the vitamin D dose. The plan raises it to 800 IU. The NNCP minimum is 400 IU; ETAT maintenance is 200-400 IU and rickets treatment 3,000 IU. Count the vitamin D in the multivitamin.",
        "Check calcium and phosphate content of the fortifier or supplement (not recorded).",
        "Handle gently: bones are fragile."
      ],
      refs: [
        { d: "NNCP", t: "§5.6 Vitamin D supplementation", p: "25" },
        { d: "ETAT", t: "Appendix 2, vitamin D rickets and maintenance", p: "67" },
        { d: "GEN", t: "ALP and phosphate in preterm bone disease; magnesium" }
      ]
    },
    {
      name: "Recurrent electrolyte losses: low potassium, sodium and magnesium",
      status: "watch",
      why: "Potassium was 2.3-2.9 on five checks between 08/10 and 25/11, sodium 131 on 25/11 and 02/12, and magnesium has drifted from 0.9 to 0.61. Today K is 4.5 and Na 136, so the current picture is better, but he is on a thiazide, which wastes all three.",
      ddx: [
        { dx: "Diuretic losses", for: "Hydrochlorothiazide causes K, Na and Mg loss.", against: "K was low before HCTZ was added (days unknown)." },
        { dx: "Low intake of sodium and potassium in EBM", for: "Preterm babies often need supplements on EBM.", against: "No supplement is listed." },
        { dx: "Low magnesium keeping potassium low", for: "Mg 0.61 and low K occur together.", against: "K is 4.5 today." },
        { dx: "Steroid effect (mineralocorticoid)", for: "Prednisolone can lower potassium.", against: "Only on day 2." }
      ],
      check: [
        "Repeat Na, K, Mg, Ca and phosphate at the planned control labs, and again after any diuretic or steroid change.",
        "ETAT gives oral potassium 1-2 mmol/kg/day in 6-hourly doses if K is low; magnesium replacement is not in the protocols.",
        "Write who reviews the results and the date, since the plan only says 'FBC and electrolytes'."
      ],
      refs: [
        { d: "ETAT", t: "Appendix 2, potassium", p: "66" },
        { d: "GEN", t: "Magnesium replacement and sodium supplements for preterm babies" }
      ]
    },
    {
      name: "Recurrent anaemia of prematurity",
      status: "watch",
      why: "Hb was 8.7 on 06/11, 12.9 on 25-26/11, 15.2 on 02/12 and 10.3 on 09/12. A fall of 5 g/dL in a week suggests a transfusion on or before 02/12, or a sampling difference. At 10.3 he is above the protocol's transfusion level. Frequent blood draws are a main cause in preterm babies.",
      ddx: [
        { dx: "Anaemia of prematurity with blood sampling losses", for: "ELBW, frequent labs, recurrent anaemia.", against: "MCV 84 is normal; no bleeding recorded." },
        { dx: "Iron deficiency", for: "Iron needs are high in preterm babies.", against: "Already on Fercefol (dose unknown)." },
        { dx: "Infection suppressing the marrow", for: "CRP raised repeatedly.", against: "WBC and platelets are normal." }
      ],
      check: [
        "Write the transfusion history and dates in the note.",
        "Transfuse only at the protocol limit: at over 14 days, Hb 8.5 on significant respiratory support, or 7.5 without; or under 12 with severe lung disease.",
        "Check the elemental iron dose: NNCP says 4 mg/kg/day for fully breast-fed premature babies (5.1 mg/day at 1.28 kg); ETAT gives 2 mg/kg/day to prevent and 6 mg/kg/day to treat.",
        "Reduce blood draws: group the tests and measure what changes the plan."
      ],
      refs: [
        { d: "NNCP", t: "§11.1 Anaemia, Table 14 transfusion", p: "60-61" },
        { d: "NNCP", t: "§5.6 Iron supplementation", p: "25" },
        { d: "ETAT", t: "Appendix 2, iron", p: "66" }
      ]
    },
    {
      name: "Intraventricular haemorrhage (grade II or III)",
      status: "watch",
      why: "The grade is written both ways. Grade III carries a higher chance of ventricular enlargement and later problems, so the exact grade and the trend matter. The fontanelle is soft and he is alert.",
      ddx: [],
      check: [
        "Decide the grade on the last scan, write the date, and repeat weekly as planned.",
        "Measure head circumference weekly (expected gain 0.5-1 cm/week) and watch for a bulging fontanelle, apnoea or irritability.",
        "Routine cranial ultrasound is advised for babies under 32 weeks; arrange a formal scan if one has not been done.",
        "Plan neurodevelopmental follow-up after discharge."
      ],
      refs: [
        { d: "NNCP", t: "§18.2 Cranial ultrasound under 32 weeks", p: "83" },
        { d: "NNCP", t: "§5.6 Table 6, head circumference gain", p: "24" }
      ]
    },
    {
      name: "Infection history: coagulase-negative staphylococcus and repeated raised CRP",
      status: "watch",
      why: "The first blood culture grew coagulase-negative staphylococcus, and CRP has been 44.5, 65.1 and 36.2 at different times. WBC and platelets are normal now, but there is no CRP from the last two lab sets, and he has just started a steroid that can hide the usual signs.",
      ddx: [
        { dx: "Late-onset sepsis episodes", for: "Three CRP peaks, long NICU stay, lines and tube feeds.", against: "Antibiotic courses are not recorded; he is afebrile and well perfused." },
        { dx: "Contaminant culture", for: "Coagulase-negative staphylococcus is a common skin contaminant.", against: "Repeated CRP rises in a very preterm baby." },
        { dx: "NEC or chronic inflammation", for: "Extremely preterm on fortified feeds.", against: "Abdomen soft, not distended, passing stools." }
      ],
      check: [
        "Repeat CRP and FBC now and at the start and end of the steroid course.",
        "Record the antibiotics given and the dates; treat suspected sepsis under the protocol.",
        "Examine the abdomen before any increase in feeds; stop feeds and call for help if distended, bilious, or bloody stool."
      ],
      refs: [
        { d: "NNCP", t: "Table 10, signs of sepsis", p: "53" },
        { d: "NNCP", t: "Tables 11-12, antibiotics and duration", p: "55-56" },
        { d: "NNCP", t: "§5.9 NEC", p: "27" }
      ]
    }
  ],

  compare: [
    {
      topic: "Systemic steroid for BPD", verdict: "gap",
      protocol: "Dexamethasone only, for severe BPD that stays oxygen-dependent for more than 2 weeks on 2 L/min or more, or ventilator-dependent. IV 0.15 mg/kg/day divided every 12 hours for 3 days, then taper to a total of 0.89 mg/kg over 10 days. Check blood glucose daily if a corticosteroid is given.",
      current: "Prednisolone 2 mg/kg once daily, day 2. Oxygen 0.5 L/min. No taper, indication or glucose result in the note.",
      suggest: "Senior review of the indication, drug, dose and stop date. Prednisolone is not in the protocols, and 2 mg/kg is about twice the dexamethasone-equivalent of the protocol start dose (General practice). Add daily glucose and blood pressure.",
      refs: [{ d: "NNCP", t: "§7.5.7", p: "40" }, { d: "NNCP", t: "§6.2", p: "32" }, { d: "GEN", t: "Dose equivalence" }]
    },
    {
      topic: "Diuretic (hydrochlorothiazide 2 mg/kg twice daily)", verdict: "outside",
      protocol: "For fluid overload in BPD, furosemide (0.5-2 mg/kg/dose every 12 hours at PMA over 31 weeks) and oral spironolactone 1.5 mg/kg/dose every 12 hours. Avoid long-term use of diuretics.",
      current: "Hydrochlorothiazide po 2 mg/kg BD, day 10. K, Na and Mg have been low on and off.",
      suggest: "The drug is not in the protocols, so the dose cannot be checked against them. Ask pharmacy to confirm the dose, agree a stop date, and follow Na, K, Mg and calcium while it runs.",
      refs: [{ d: "NNCP", t: "§7.5.7", p: "40" }, { d: "GEN", t: "Formulary dose check" }]
    },
    {
      topic: "Oxygen target and ROP", verdict: "check",
      protocol: "Keep SpO₂ 90-95% on oxygen (91-95% in the BPD section) to limit ROP and BPD. Preterm and LBW babies should have ROP screening done or booked before discharge.",
      current: "SpO₂ 96% on 0.5 L/min. Note also says 'on RA'. No ROP result.",
      suggest: "Wean to keep 90-95%. Clarify room air or oxygen in the note. Book or record ROP screening.",
      refs: [{ d: "NNCP", t: "§2.2", p: "8" }, { d: "NNCP", t: "§7.5.7", p: "40" }, { d: "NNCP", t: "§18.2", p: "82-83" }]
    },
    {
      topic: "Feeding volume and fortification", verdict: "check",
      protocol: "Poor weight gain: maximise feeds toward 180-200 mL/kg/day, at least 8 feeds a day, fortify. 0.8 kcal/mL needs about 1.6 mL of formula powder per 30 mL EBM. The BPD section suggests fluid restriction (for example 130 mL/kg/day) with high-calorie feeds. Fortification should not be routine.",
      current: "EBM 28 mL q3h = 175 mL/kg/day (note says 180 in the plan), about 1.3 mL formula per feed, 140-144 kcal/kg/day.",
      suggest: "Choose one figure and write it. Check the fortifier volume (about 1.5 mL per 28 mL for 0.8 kcal/mL). Note the two protocol aims pull in different directions, so record why 175-180 is chosen.",
      refs: [{ d: "NNCP", t: "Appendix 7", p: "94" }, { d: "NNCP", t: "Appendix 8", p: "95" }, { d: "NNCP", t: "§7.5.7", p: "40" }, { d: "NNCP", t: "§5.6", p: "24" }]
    },
    {
      topic: "Weight gain and growth charting", verdict: "gap",
      protocol: "Preterm gain 15-20 g/kg/day. Weigh daily. Plot weekly weight on a preterm chart. Weekly head circumference gain 0.5-1 cm and length 0.8-1 cm.",
      current: "About 5 g/day since birth. Weights 1.350, 1.155 and 1.280 kg without dates. No head circumference or chart.",
      suggest: "Date and chart every weight, plot weekly, and work through the causes of growth failure listed in the Problems tab.",
      refs: [{ d: "NNCP", t: "§5.6 Table 6", p: "23-24" }, { d: "NNCP", t: "Appendix 6", p: "92" }]
    },
    {
      topic: "Vitamin D and bone health", verdict: "check",
      protocol: "NNCP: premature babies get vitamin D at a minimum of 400 IU/day to 12 months, and the multivitamin's vitamin D must be counted. ETAT maintenance 200-400 IU; rickets treatment 3,000 IU/day for 8-12 weeks with calcium. No protocol section on phosphate.",
      current: "Vitamin D 400 IU to be raised to 800 IU, plus a multivitamin. ALP 859, Ca 2.27, Mg 0.61, phosphate not done.",
      suggest: "Send phosphate with the next labs and agree the vitamin D dose with pharmacy once the total (including the multivitamin) is known.",
      refs: [{ d: "NNCP", t: "§5.6", p: "25" }, { d: "ETAT", t: "Appendix 2", p: "67" }]
    },
    {
      topic: "Iron and transfusion", verdict: "check",
      protocol: "Iron 4 mg/kg/day for premature babies fully on breast milk (NNCP §5.6); VLBW 2-4 mg/kg/day, preventive 2 mg/kg/day if not anaemic (discharge medicines). ETAT 6 mg/kg/day to treat. Transfusion at over 14 days: Hb 8.5 on significant respiratory support, 7.5 without; under 8 with symptoms; under 12 with severe lung disease. EPO not routine.",
      current: "Fercefol 0.5 mL daily (iron content not stated). Hb 10.3, down from 15.2.",
      suggest: "No transfusion criterion is met. Confirm the iron dose and record the transfusion history. Repeat Hb with the control labs.",
      refs: [{ d: "NNCP", t: "§11.1 Table 14", p: "61" }, { d: "NNCP", t: "§5.6; §18.3", p: "25, 84" }, { d: "ETAT", t: "Appendix 2", p: "66" }]
    },
    {
      topic: "Electrolytes: K, Na and Mg", verdict: "check",
      protocol: "ETAT potassium replacement: oral 1-2 mmol/kg/day in 6-hourly doses, or IV 0.25-0.5 mmol/kg with close monitoring. Magnesium is not covered.",
      current: "K 4.5, Na 136, Mg 0.61 on 09/12. Control labs 'FBC and electrolytes'.",
      suggest: "Add magnesium, calcium and phosphate. Repeat after any diuretic or steroid change.",
      refs: [{ d: "ETAT", t: "Appendix 2, potassium", p: "66" }]
    },
    {
      topic: "Glucose on steroids", verdict: "gap",
      protocol: "Check blood glucose daily if the newborn is treated with a corticosteroid. Treat if two values are 14 mmol/L or higher, 2 hours apart (or 12 with glycosuria).",
      current: "No glucose result or schedule in the note.",
      suggest: "Start daily glucose while on prednisolone and write the results.",
      refs: [{ d: "NNCP", t: "§6.2", p: "32" }]
    },
    {
      topic: "IVH monitoring", verdict: "check",
      protocol: "Routine cranial ultrasound for babies under 32 weeks where possible. Head circumference gain 0.5-1 cm/week.",
      current: "IVH II or III; weekly transfontanelle ultrasound planned. No head circumference.",
      suggest: "Settle the grade, date the scans and add weekly head circumference.",
      refs: [{ d: "NNCP", t: "§18.2", p: "83" }, { d: "NNCP", t: "Table 6", p: "24" }]
    },
    {
      topic: "Kangaroo care and temperature", verdict: "aligned",
      protocol: "Stable VLBW babies can have intermittent KMC; continuous KMC when stable with no or only mild respiratory distress. Axillary temperature 36.5-37.5 °C.",
      current: "T 36.8 °C. Plan: intermittent KMC. No distress.",
      suggest: "He may be ready for longer or continuous KMC if the team agrees; this also helps weight gain.",
      refs: [{ d: "NNCP", t: "§4.3", p: "15-16" }, { d: "NNCP", t: "§18.1", p: "82" }]
    },
    {
      topic: "Perfusion and vital signs", verdict: "aligned",
      protocol: "Poor perfusion is capillary refill over 3 seconds. Sepsis signs include heart rate over 180 or under 80, respiratory rate over 60 or under 30.",
      current: "HR 148, RR 46, CRT <3 s, warm extremities, T 36.8 °C.",
      suggest: "Matches. Keep monitoring through the steroid course.",
      refs: [{ d: "NNCP", t: "Table 10", p: "53" }]
    }
  ],

  actions: {
    today: [
      { t: "Ask a senior to review prednisolone: indication, dose, stop date and taper. Start daily blood glucose and blood pressure checks.", refs: [{ d: "NNCP", t: "§7.5.7; §6.2", p: "40, 32" }] },
      { t: "Clarify room air or oxygen, the flow and FiO₂, and wean to keep SpO₂ 90-95%.", refs: [{ d: "NNCP", t: "§2.2", p: "8" }] },
      { t: "Add phosphate, magnesium, calcium, ALP and CRP to the control labs (FBC and electrolytes), and decide who reads them and when." },
      { t: "Clear up the dates (DOL 64 against labs from 01/10) and the IVH grade, and add the current weight date and head circumference." },
      { t: "Check the iron dose in mg/kg and the total vitamin D with pharmacy before the vitamin D is doubled." }
    ],
    week: [
      { t: "Book or record ROP screening.", refs: [{ d: "NNCP", t: "§18.2", p: "82-83" }] },
      { t: "Weigh daily, plot weekly, aim for 15-20 g/kg/day (about 19-26 g/day), and work through the causes of poor gain.", refs: [{ d: "NNCP", t: "§5.6", p: "23-24" }] },
      { t: "Repeat the cranial ultrasound weekly and measure head circumference weekly.", refs: [{ d: "NNCP", t: "§18.2", p: "83" }] },
      { t: "Set a stop date for hydrochlorothiazide and follow Na, K, Mg and calcium while it runs.", refs: [{ d: "NNCP", t: "§7.5.7", p: "40" }] },
      { t: "Classify the BPD at 36 weeks PMA and record the support he needs.", refs: [{ d: "NNCP", t: "§7.5.7", p: "40" }] },
      { t: "Review Hb with the control labs; transfuse only at the Table 14 limit.", refs: [{ d: "NNCP", t: "Table 14", p: "61" }] },
      { t: "Offer longer KMC periods when stable.", refs: [{ d: "NNCP", t: "§4.3", p: "15-16" }] }
    ],
    discharge: [
      { t: "No IV fluids; mature feeding skills; weight gain of at least 20 g/kg/day for 3 days in a row; stop fortification about 3 days before going home.", refs: [{ d: "NNCP", t: "§18.1; §5.6", p: "82, 25" }] },
      { t: "No respiratory distress and SpO₂ above 90% in room air. Discharge on oxygen is not covered by the protocols.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Axillary temperature 36.5-37.5 °C out of the incubator for at least 3 days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "ROP screening done, cranial ultrasound done, iron and vitamin D prescribed and shown to the caregiver.", refs: [{ d: "NNCP", t: "§18.2-18.3", p: "82-84" }] },
      { t: "Review at 1 week; the protocol lists BPD and preterm babies under 35 weeks for early follow-up.", refs: [{ d: "NNCP", t: "§18.4", p: "84" }] }
    ]
  },

  teaching: [
    "**A steroid needs three lines in the note:** why, how much and when it stops. The NNCP names dexamethasone, and only for severe BPD on 2 L/min or more. Check glucose daily while it runs.",
    "**ALP above about 800 in an extremely preterm baby means look for bone disease.** Calcium can stay normal while phosphate and vitamin D fall, so send phosphate.",
    "**Thiazides waste sodium, potassium and magnesium.** A baby with recurrent low potassium and a low magnesium needs those measured together, not one at a time.",
    "**Calories in does not equal weight gain.** At about 5 g/day on 140 kcal/kg/day, look for what the calories are being spent on: lung disease, infection, steroids, bone disease and anaemia.",
    "**Write one date for every lab and weight.** In this note some labs predate the implied birth date and two weights have no date, which makes the trend unreliable."
  ]
};
