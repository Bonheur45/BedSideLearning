/* Learn BedSide review: Neonatology, Bed 1.
   Written from the note of 10/12/2026 (DOL 11). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-1"] = {
  title: "Neonate, DOL 11, born at 31 weeks, BW 1.44 kg",
  basedOn: "Note of 10/12/2026 (consultant Dr Agaba and team)",
  reviewed: "11 Dec 2026",

  summary: "Preterm baby (31 weeks, 1.44 kg) delivered under general anaesthesia because of maternal pre-eclampsia, HELLP and AKI with hyperkalaemia. Apgar 2-4-7, up to three resuscitations, two apnoea episodes in the NICU. Course so far: RDS, suspected sepsis now on day 6 of meropenem + vancomycin, IVH grade 1, and AKI, electrolyte disturbance and jaundice recorded as resolved. Today he is active, well perfused, SpO₂ 94%, HR 148, T 36.9, abdomen soft.",

  findings: [
    { t: "Labs and problem list disagree.", d: "Potassium (2.8 and 6.4) and platelets (84 and 50) need to be placed in time." },
    { t: "Low white cells and platelets on day 6 of broad-spectrum antibiotics.", d: "Sepsis, DIC and other causes need to be separated." },
    { t: "Feeds are below target.", d: "111 mL/kg/day against 160-180 in the protocol." },
    { t: "Meropenem and vancomycin are outside the protocols,", d: "so they cannot be checked against them." },
    { t: "Confirm the caffeine salt.", d: "15 mg matches the dose only if it is caffeine citrate." }
  ],

  confirm: [
    { q: "Which lab set is the latest?", why: "The set labelled 'today' is dated 03/12/2026, but the note is dated 10/12/2026 and the problem list says Na and K are resolved. If the 03/12 set is the latest, K is **6.4**, platelets **50**, WBC **3.58**. If it is the older set, the latest is K **2.8**, Na **131**, platelets **84**. The two readings need opposite actions for potassium." },
    { q: "What does 'NNS' and 'NNI' stand for?", why: "Read here as NNS = neonatal sepsis and NNI = neonatal infection. Please confirm; the review changes if NNI means something else." },
    { q: "Units of CRP (9.8)?", why: "The protocol treats CRP >1 mg/dL as concerning. 9.8 mg/L is 0.98 mg/dL (borderline); 9.8 mg/dL would be markedly raised." },
    { q: "Is the caffeine 15 mg caffeine citrate or caffeine base?", why: "20 mg citrate = 10 mg base. 15 mg citrate is the protocol dose (10.4 mg/kg/day); 15 mg base would be about double." },
    { q: "What respiratory support is he on, if any?", why: "RDS is still listed as an active problem but the chest is clear and there is no distress. Support, FiO₂, and whether antenatal steroids or surfactant were given are not recorded." },
    { q: "Cultures, lumbar puncture, urine output, total fluids?", why: "Blood/urine/CSF results, whether an LP was done, hourly urine output and any IV fluids on top of the 20 mL feeds are not in the note. They decide antibiotic duration, drug dosing and the true fluid total." }
  ],

  numbers: [
    { label: "Gestation / PMA", value: "31 wk at birth; about 32+4 wk now", note: "Assumes exactly 31+0 at birth." },
    { label: "Weight", value: "1.44 kg (BW 1.44 kg)", note: "Back to birth weight at DOL 11; protocol expects this by week 2." },
    { label: "Feeds", value: "20 mL q3h = 160 mL/day = 111 mL/kg/day", note: "Protocol target for <1.5 kg from day 5: 160-180 mL/kg/day." },
    { label: "Meropenem", value: "30 mg q12h = 20.8 mg/kg/dose", note: "Not in the protocols." },
    { label: "Vancomycin", value: "21 mg q12h = 14.6 mg/kg/dose", note: "Not in the protocols." },
    { label: "Caffeine", value: "15 mg daily = 10.4 mg/kg/day", note: "Matches NNCP citrate dose of 10 mg/kg/day." },
    { label: "Platelets", value: "84 and 50 ×10⁹/L", note: "50 is at the 'severe' boundary (≤50)." },
    { label: "WBC", value: "2.91 and 3.58 ×10⁹/L", note: "Below 5 is a concerning sepsis marker." },
    { label: "Bilirubin (TSB / DSB)", value: "160.3 / 10.5, then 120 / 6.9 µmol/L", note: "Below preterm phototherapy thresholds." },
    { label: "Vitals", value: "SpO₂ 94%, HR 148, T 36.9 °C", note: "All within the protocol's normal ranges." }
  ],

  problems: [
    {
      name: "Suspected late-onset sepsis (NNS) on day 6 of meropenem + vancomycin",
      status: "active",
      why: "Prematurity, resuscitation at birth, a long stay and invasive care are all risk factors, and in preterm babies the signs are often subtle. He is afebrile and well perfused, but the white count is under 5 and the platelet count is low, which are the markers the protocol uses.",
      ddx: [
        { dx: "Ongoing bacterial sepsis (hospital-acquired Gram-negative or staphylococcal)", for: "WBC 2.9-3.6, platelets 50-84, CRP raised, antibiotics escalated to broad spectrum.", against: "Afebrile, HR 148, well perfused, good tone, tolerating feeds." },
        { dx: "Meningitis (not excluded)", for: "Antibiotics beyond 48 h with no LP recorded; two apnoea episodes earlier.", against: "Flat fontanelle, active, good tone." },
        { dx: "Fungal sepsis", for: "VLBW preterm with prolonged broad-spectrum antibiotics and persistent cytopenias.", against: "No culture or imaging evidence is given." },
        { dx: "Early NEC", for: "Preterm, sepsis, low platelets.", against: "Abdomen soft, not distended, feeds tolerated." }
      ],
      check: [
        "Collect and write down blood (and urine, CSF if done) culture results and which organism the antibiotics were chosen for.",
        "Decide on an LP, or record why not: it sets the duration (7-14 days without meningitis; at least 14 days if meningitis cannot be excluded).",
        "Trend CRP and WBC with each draw; set a day-7 and day-14 antibiotic review.",
        "Examine the abdomen before each feed advance (distension, bilious vomit, blood in stool)."
      ],
      refs: [
        { d: "NNCP", t: "Table 10, risk factors and warning signs", p: "53" },
        { d: "NNCP", t: "Table 12, antibiotic coverage and duration", p: "56" },
        { d: "NNCP", t: "Table 11 footnote 2, rule out meningitis after 48 h", p: "55" },
        { d: "ETAT", t: "Table 16, duration of treatment", p: "51" }
      ]
    },
    {
      name: "Thrombocytopenia and leukopenia (not yet on the problem list)",
      status: "active",
      why: "Platelets of 84 and 50 and WBC of 2.9-3.6 appear in the labs but not in the problem list. Together they point to sepsis or DIC until shown otherwise, and low platelets matter more with an IVH.",
      ddx: [
        { dx: "Sepsis or early DIC", for: "Low WBC and platelets on day 6 of treatment; CRP raised.", against: "No bleeding described; clotting tests not recorded." },
        { dx: "Transient effect of maternal pre-eclampsia/HELLP", for: "Maternal HELLP is a recognised cause of neonatal neutropenia and thrombocytopenia.", against: "Usually appears in the first days and recovers; less likely to explain a new fall at DOL 11. (General knowledge)" },
        { dx: "Drug effect (vancomycin, meropenem)", for: "Timing after starting both drugs.", against: "Uncommon; sepsis is far more likely." },
        { dx: "Congenital infection (CMV, toxoplasma, syphilis, HIV)", for: "Cytopenias in a preterm baby; maternal results not in the note.", against: "No rash, hepatosplenomegaly or other signs described." },
        { dx: "Immune thrombocytopenia (NAIT or maternal ITP)", for: "Mother had HELLP.", against: "Usually isolated and early; white cells are low here too." }
      ],
      check: [
        "Add PT, aPTT, fibrinogen and a blood smear to the next draw (the protocol's own work-up).",
        "Record whether vitamin K was given at birth (0.5 mg IM for <1.5 kg).",
        "Look up the maternal HIV, syphilis and hepatitis B results.",
        "Transfusion thresholds: platelets <30; 31-50 only if ≤28 weeks and ≥10 days old or before an invasive procedure; <100 if bleeding or surgery. At 31 weeks with no bleeding, 50 does not meet them, but the threshold changes if an LP or line is planned."
      ],
      refs: [
        { d: "NNCP", t: "§11.4 Platelet disorders", p: "63-64" },
        { d: "NNCP", t: "§11.3 DIC", p: "62" },
        { d: "NNCP", t: "§2.2 Risk of perinatal infection (WBC <5)", p: "9" },
        { d: "ETAT", t: "Vitamin K, newborn care", p: "56" }
      ]
    },
    {
      name: "Potassium and sodium: two sets that disagree",
      status: "active",
      why: "K 2.8 with Na 131 in one set and K 6.4 with Na 140, Cl 120 in the other, while the problem list calls both resolved. The plan only repeats electrolytes.",
      ddx: [
        { dx: "Spurious hyperkalaemia (haemolysed heel-prick sample)", for: "A swing from 2.8 to 6.4 in a baby with no new symptoms.", against: "Recent AKI and sepsis make a real rise possible." },
        { dx: "Non-oliguric hyperkalaemia of prematurity or recurrent AKI", for: "Preterm, recent AKI, creatinine 118.9 earlier, on two renally cleared drugs.", against: "Urine output is not recorded." },
        { dx: "Potassium over-replacement after the low K", for: "K 2.8 earlier, now labelled resolved.", against: "No potassium prescription is listed in the plan." },
        { dx: "Persisting hypokalaemia / hyponatraemia", for: "If the K 2.8, Na 131 set is the latest.", against: "Problem list says both resolved." }
      ],
      check: [
        "If K 6.4 is the latest: repeat now on a free-flowing sample, check the monitor/ECG, stop any potassium source, and get senior input. The treatment steps for true hyperkalaemia are not in either protocol.",
        "If IV fluid is running and potassium is a concern, the protocol prefers G10% ¼ NS over ¼ RL.",
        "If K 2.8 is the latest: ETAT gives oral 1-2 mmol/kg/day in 6-hourly doses, or IV 0.25-0.5 mmol/kg with close level monitoring.",
        "Chloride 120 is high: review saline flushes and drug diluents."
      ],
      refs: [
        { d: "NNCP", t: "§5.7 IV fluids, hyperkalaemia and G10% ¼ NS", p: "26" },
        { d: "ETAT", t: "Appendix 2, potassium", p: "66" }
      ]
    },
    {
      name: "Prematurity with apnoea of prematurity (on caffeine)",
      status: "watch",
      why: "Two apnoea episodes in the NICU and none now. Apnoea in a preterm baby can be the first sign of sepsis, IVH or a metabolic problem, so each new episode needs a search for a cause, not just more caffeine.",
      ddx: [
        { dx: "Apnoea of prematurity", for: "31 weeks, responds to caffeine.", against: "Onset beyond the first days should prompt a look for other causes." },
        { dx: "Sepsis", for: "Present in this baby.", against: "Currently on treatment." },
        { dx: "IVH extension", for: "IVH grade 1 and low platelets.", against: "Fontanelle flat, tone good." },
        { dx: "Metabolic (glucose, sodium, potassium, calcium)", for: "Electrolytes have been unstable.", against: "Glucose checked 6-hourly." },
        { dx: "PDA or anaemia", for: "Both cause apnoea in preterms.", against: "No murmur; Hb 19-20." }
      ],
      check: [
        "Confirm the caffeine salt (see the comparison tab).",
        "Plan the stop: caffeine is stopped at more than 34 weeks PMA (about 20-21 Dec 2026), then observed for 3 days. Discharge criteria ask for 5-7 days without apnoea off caffeine.",
        "Keep the head midline and the airway clear; CPAP and a search for causes if apnoea returns."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.8 Apnoea and bradycardia in premature newborns", p: "40-42" },
        { d: "NNCP", t: "§18.1 Discharge criteria, respiratory", p: "82" },
        { d: "ETAT", t: "Appendix 2, caffeine", p: "65" }
      ]
    },
    {
      name: "Respiratory distress syndrome (RDS)",
      status: "watch",
      why: "Listed as active, but today there is no distress, the chest is clear and SpO₂ is 94%. It probably needs moving to the resolved list once the support history is recorded.",
      ddx: [],
      check: [
        "Record the current support (room air, prongs, CPAP) and FiO₂. Target SpO₂ is 90-95% when on oxygen, to limit ROP and BPD.",
        "Record antenatal steroid and surfactant history.",
        "Book ROP screening per local practice."
      ],
      refs: [
        { d: "NNCP", t: "§7.5.2 RDS", p: "36" },
        { d: "NNCP", t: "§7.4 Oxygen targets and CPAP", p: "34" },
        { d: "ETAT", t: "CPAP, Figure 12", p: "57" }
      ]
    },
    {
      name: "Intraventricular haemorrhage, grade 1",
      status: "watch",
      why: "Found on bedside ultrasound. With platelets of 50-84 and earlier apnoea, an extension is the thing to rule out.",
      ddx: [],
      check: [
        "Record the date of the scan and repeat it; arrange a formal cranial ultrasound if available (routine for all babies under 32 weeks where possible).",
        "Avoid ibuprofen and indomethacin (used for PDA) while platelets are low or the kidneys are affected.",
        "Watch for a bulging fontanelle, seizures, new apnoea or falling Hb."
      ],
      refs: [
        { d: "NNCP", t: "§18.2 Cranial ultrasound under 32 weeks", p: "83" },
        { d: "NNCP", t: "§8.3 PDA treatment contraindications", p: "48" }
      ]
    },
    {
      name: "Nutrition and growth",
      status: "active",
      why: "Weight is back to birth weight, which is on time. From here the target is 15-20 g/kg/day. The current volume is below the protocol table, which can slow that gain.",
      ddx: [
        { dx: "Intake below target", for: "111 mL/kg/day against 160-180 in the protocol.", against: "Total may be higher if IV fluids are running but not written down." },
        { dx: "Limited maternal milk", for: "Mother had HELLP and AKI and may be unwell or unable to express often.", against: "Not stated." },
        { dx: "Feeding held back by sepsis", for: "Severe sepsis is an absolute contraindication.", against: "He is haemodynamically stable and on 20 mL every 3 h." }
      ],
      check: [
        "Work out the total mL/kg/day every day (enteral plus IV).",
        "If feeds are tolerated, advance step by step toward 160-180 mL/kg/day, which is about 230-259 mL/day or 29-32 mL every 3 h.",
        "Support the mother to express at least every 3 hours; fortify the milk once full feeds are reached.",
        "Weigh daily; use birth weight for drug and fluid calculations until current weight exceeds it."
      ],
      refs: [
        { d: "NNCP", t: "Appendix 4, enteral feed calculations", p: "90" },
        { d: "NNCP", t: "§5.5 Feeding sick newborns; Table 5 contraindications", p: "22-23" },
        { d: "NNCP", t: "§5.6 Table 6, optimum growth", p: "24" },
        { d: "ETAT", t: "Table 21, fluid requirements under 1.5 kg", p: "59" }
      ]
    },
    {
      name: "Resolved problems still worth watching: AKI and jaundice",
      status: "resolved",
      why: "Creatinine was 118.9 µmol/L and urea 9.5 in the first set, which is still high for a baby. Bilirubin is well below the thresholds. Both antibiotics are cleared by the kidneys, so renal function matters for dosing.",
      ddx: [],
      check: [
        "Add urea and creatinine to the control labs and chart urine output.",
        "Phototherapy thresholds for under 35 weeks, day 2 or later: 250 µmol/L (NNCP). The gestation-specific table puts it at about 200-220 for 30-32 weeks after 72 h. Current values are below both.",
        "Avoid ceftriaxone in a jaundiced preterm baby."
      ],
      refs: [
        { d: "NNCP", t: "§9.4 Table 8, phototherapy thresholds", p: "50" },
        { d: "ETAT", t: "Table 19, preterm phototherapy thresholds", p: "55" },
        { d: "NNCP", t: "§10.2 Urine output and nephrotoxic drugs", p: "54" }
      ]
    }
  ],

  compare: [
    {
      topic: "Respiratory support and oxygen targets", verdict: "check",
      protocol: "Keep SpO₂ 90-95% when on oxygen. Preterm under 33 weeks or under 2 kg with any distress gets CPAP. Surfactant for 32 weeks or less with RDS where available. Antenatal steroids for labour before 34 weeks.",
      current: "SpO₂ 94%, no distress, clear lungs. Support and steroid or surfactant history not recorded; RDS still listed as active.",
      suggest: "Record support and FiO₂ daily. Move RDS to resolved if it is. Add steroid and surfactant history to the file.",
      refs: [{ d: "NNCP", t: "§2.2", p: "8" }, { d: "NNCP", t: "§7.4-7.5.2", p: "34-36" }]
    },
    {
      topic: "Caffeine for apnoea of prematurity", verdict: "check",
      protocol: "All babies under 1.5 kg or 33 weeks start caffeine. Caffeine citrate load 20 mg/kg, then 10 mg/kg/day once daily (20 mg citrate = 10 mg base). Stop above 34 weeks PMA and observe. ETAT Appendix 2 lists maintenance 5 mg/kg without naming the salt.",
      current: "Caffeine 15 mg once daily = 10.4 mg/kg/day. No apnoea reported now.",
      suggest: "The dose matches the NNCP citrate dose. Confirm that the 15 mg is citrate; if it is base, it is about double. Review the stop at 34 weeks PMA, about 20-21 Dec 2026.",
      refs: [{ d: "NNCP", t: "§7.5.8", p: "41-42" }, { d: "ETAT", t: "Appendix 2, caffeine", p: "65" }]
    },
    {
      topic: "Antibiotics for late-onset sepsis", verdict: "outside",
      protocol: "First line ampicillin + gentamicin. If not improving at 48 h: ampicillin + cefotaxime (preferred over ceftriaxone) or ciprofloxacin, guided by culture. Total 7-14 days. If antibiotics go beyond 48 h, exclude meningitis (LP or clinically). ETAT: severe sepsis at least 7 days; meningitis, or severe sepsis with no LP, at least 14 days.",
      current: "Meropenem 30 mg q12h (20.8 mg/kg/dose) + vancomycin 21 mg q12h (14.6 mg/kg/dose), both day 6. Cultures, LP and stop date not recorded.",
      suggest: "Neither drug is in the protocols, so the choice and doses cannot be checked against them. Verify doses with pharmacy or a neonatal formulary using postnatal age, PMA and creatinine. Write the indication (culture result or local resistance pattern). Review on day 7 and day 14 and narrow when cultures return.",
      refs: [{ d: "NNCP", t: "Tables 11-12", p: "55-56" }, { d: "ETAT", t: "Neonatal sepsis, Table 16", p: "50-51" }, { d: "GEN", t: "Formulary dose check" }]
    },
    {
      topic: "Renal function and nephrotoxic drug safety", verdict: "check",
      protocol: "Check urine output (above 1 mL/kg/h) before aminoglycosides. NSAIDs for PDA are contraindicated in kidney injury or low platelets.",
      current: "AKI labelled resolved, yet creatinine was 118.9 and urea 9.5. Control labs are FBC, electrolytes, CRP only. Urine output not recorded.",
      suggest: "Add urea and creatinine to the next draw and chart urine output in mL/kg/h. Compare creatinine with your lab's neonatal range and the trend.",
      refs: [{ d: "NNCP", t: "§10.2", p: "54" }, { d: "GEN", t: "Meropenem and vancomycin are renally cleared" }]
    },
    {
      topic: "Potassium and electrolytes", verdict: "check",
      protocol: "No dedicated hyperkalaemia or hypokalaemia section. If hyperkalaemia is a concern, IV fluid should be G10% ¼ NS. ETAT potassium replacement: oral 1-2 mmol/kg/day in 6-hourly doses; IV 0.25-0.5 mmol/kg, repeat with close monitoring.",
      current: "Problem list says Na and K resolved. Lab sets show K 2.8 / Na 131 and K 6.4 / Na 140 / Cl 120. Plan: repeat electrolytes.",
      suggest: "Establish which set is current. If K 6.4: repeat now, check monitor or ECG, stop potassium sources, get senior input. Chloride 120: review saline load.",
      refs: [{ d: "NNCP", t: "§5.7", p: "26" }, { d: "ETAT", t: "Appendix 2, potassium", p: "66" }]
    },
    {
      topic: "Platelets, leukopenia and bleeding", verdict: "check",
      protocol: "Platelets: mild 100-150, moderate 50-100, severe 50 or less. Work-up: FBC and smear, culture, CRP, PT, aPTT, thrombin time, fibrinogen. Transfuse at under 30; 31-50 if 28 weeks or less and 10 days or older, or before a procedure; under 100 with bleeding or surgery. WBC under 5 is concerning for sepsis.",
      current: "Platelets 84 and 50; WBC 2.91 and 3.58. Plan: monitor for bleeding, repeat FBC.",
      suggest: "No transfusion criterion is met on the count alone. Add PT, aPTT, fibrinogen and a smear. Confirm vitamin K at birth. Re-check thresholds before any LP or line.",
      refs: [{ d: "NNCP", t: "§11.4", p: "63-64" }, { d: "NNCP", t: "§2.2", p: "9" }]
    },
    {
      topic: "Feeding and fluid volume", verdict: "gap",
      protocol: "Under 1.5 kg, from day 5: NNCP Appendix 4 gives total fluid 180 mL/kg/day with enteral 160; ETAT Table 21 gives 160 and its VLBW table 180. Stop IV when enteral reaches 100-120 mL/kg/day. Use birth weight to calculate until current weight is above it.",
      current: "EBM 20 mL q3h = 160 mL/day = 111 mL/kg/day. No IV fluid documented. Weight 1.44 kg equals birth weight.",
      suggest: "If tolerated, advance toward 160-180 mL/kg/day (about 29-32 mL every 3 h at 1.44 kg), watching the abdomen. Check milk supply. Record any IV fluid so the true total is known.",
      refs: [{ d: "NNCP", t: "Appendix 4", p: "90" }, { d: "NNCP", t: "§5.5-5.7", p: "22-26" }, { d: "ETAT", t: "Tables 21, VLBW fluid tables", p: "59-60" }]
    },
    {
      topic: "Hyperbilirubinaemia", verdict: "aligned",
      protocol: "Under 35 weeks, day 2 or later: start phototherapy at 250 µmol/L (NNCP). Gestation-specific table: about 200-220 at 30-32 weeks after 72 h. Stop 50 µmol/L below threshold.",
      current: "TSB 160.3 (DSB 10.5), later 120 (DSB 6.9). Labelled resolved.",
      suggest: "No phototherapy needed. Conjugated fraction is under 7%. Re-check only if jaundice returns or sepsis worsens.",
      refs: [{ d: "NNCP", t: "Table 8", p: "50" }, { d: "ETAT", t: "Table 19, jaundice under 37 weeks", p: "55" }, { d: "ETAT", t: "Stopping phototherapy", p: "52" }]
    },
    {
      topic: "IVH and cranial imaging", verdict: "check",
      protocol: "IVH is a listed cause of apnoea. Routine cranial ultrasound for all babies under 32 weeks where possible. No specific IVH treatment section.",
      current: "IVH grade 1 on bedside ultrasound; flat fontanelle, good tone; platelets low.",
      suggest: "Record the scan date and repeat it, and arrange a formal ultrasound if available.",
      refs: [{ d: "NNCP", t: "§7.5.8 causes of apnoea", p: "41" }, { d: "NNCP", t: "§18.2", p: "83" }]
    },
    {
      topic: "Temperature and kangaroo care", verdict: "aligned",
      protocol: "Axillary temperature 36.5-37.5 °C. Start kangaroo care as soon as a low-birth-weight baby is stable.",
      current: "T 36.9 °C.",
      suggest: "Continue. Offer kangaroo care when the team is happy with stability.",
      refs: [{ d: "NNCP", t: "§4.3 KMC", p: "15" }]
    },
    {
      topic: "Monitoring (perfusion, glucose, bleeding)", verdict: "aligned",
      protocol: "Sepsis signs include capillary refill over 3 s, HR over 180 or under 80, RR over 60 or under 30. Treat glucose below 2.5 mmol/L (45 mg/dL).",
      current: "Perfusion, bleeding and 6-hourly glycaemia monitored.",
      suggest: "Reasonable for a stable baby. Tighten it when feeds change, sepsis worsens or the glucose infusion changes.",
      refs: [{ d: "NNCP", t: "Table 10", p: "53" }, { d: "NNCP", t: "§6.1", p: "29" }]
    },
    {
      topic: "Supplements and prophylaxis (due soon)", verdict: "check",
      protocol: "Iron from 2 weeks for babies under 1.5 kg (2-4 mg/kg/day; preventive 2 mg/kg/day). Vitamin D 400 IU daily. Vitamin K at birth 0.5 mg IM if under 1.5 kg.",
      current: "None in the plan (he is DOL 11).",
      suggest: "Prepare iron for about DOL 14. Add vitamin D once on full feeds. Confirm vitamin K was given.",
      refs: [{ d: "NNCP", t: "§18.3 Discharge medications", p: "84" }, { d: "NNCP", t: "§5.6 Supplementation", p: "25" }, { d: "ETAT", t: "Newborn care, vitamin K", p: "56" }]
    }
  ],

  actions: {
    today: [
      { t: "Clarify which lab set is the latest and put dates on both in the note. If K 6.4 is current, repeat it now on a good sample, check the monitor or ECG, stop potassium sources and involve a senior." },
      { t: "Add urea, creatinine, PT, aPTT, fibrinogen and a blood smear to the next draw, alongside FBC, electrolytes and CRP." },
      { t: "Confirm the caffeine salt (citrate or base) on the prescription." },
      { t: "Get the culture results and write the indication for meropenem + vancomycin in the note." },
      { t: "Chart urine output in mL/kg/h and the total daily fluid, including any IV." }
    ],
    week: [
      { t: "Decide on a lumbar puncture, or record why not; it sets the antibiotic duration." },
      { t: "Set antibiotic review dates (day 7 and 14), narrow on culture, and have pharmacy check both doses against renal function." },
      { t: "Advance feeds toward 160-180 mL/kg/day as tolerated; support the mother to express every 3 hours; fortify at full feeds." },
      { t: "Weigh daily; aim for 15-20 g/kg/day (about 22-29 g/day)." },
      { t: "Repeat the cranial ultrasound and record the dates." },
      { t: "Start iron at 2 weeks, vitamin D 400 IU, confirm vitamin K was given." },
      { t: "Book ROP screening and plan the caffeine stop at 34 weeks PMA." }
    ],
    discharge: [
      { t: "No IV fluids; mature feeding skills; weight gain of at least 20 g/kg/day for 3 days in a row.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "No respiratory distress, SpO₂ above 90% in air, no apnoea for 5-7 days off caffeine.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Axillary temperature 36.5-37.5 °C out of the incubator for 3 days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "ROP screening done or booked, cranial ultrasound done, iron and vitamin D prescribed.", refs: [{ d: "NNCP", t: "§18.2", p: "83" }] },
      { t: "Review at 1 week (preterm under 35 weeks, birth weight under 2 kg).", refs: [{ d: "NNCP", t: "§18.4", p: "84" }] }
    ]
  },

  teaching: [
    "**Date every lab set.** When a note holds two sets and a problem list that fits neither, abnormal values get missed. Trends beat snapshots.",
    "**Sepsis in a preterm baby is quiet.** A WBC under 5, a falling platelet count and a rising CRP can be the only signs while the baby looks well.",
    "**Always write the caffeine salt.** 20 mg caffeine citrate = 10 mg caffeine base. NNCP gives 10 mg/kg/day as citrate; ETAT lists 5 mg/kg without naming the salt.",
    "**Check before treating a high potassium, but never ignore it.** Haemolysed heel-prick samples overestimate K, but a confirmed high value in a preterm baby needs prompt action and senior input. (General practice)",
    "**For babies under 1.5 kg, feed by the table.** Compute mL/kg/day every day, not just the mL per feed. NNCP Appendix 4 lays out the steps."
  ]
};
