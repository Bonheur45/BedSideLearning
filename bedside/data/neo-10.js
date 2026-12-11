/* Learn BedSide review: Neonatology, Bed 10.
   Written from the undated DOL 5 note (Dr Agaba and team) as filed on 11 Dec 2026. Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-10"] = {
  title: "Term neonate, DOL 5, infant of a diabetic mother, BW 5 kg (as written)",
  basedOn: "Undated DOL 5 note (Dr Agaba and team), as filed 11 Dec 2026",
  reviewed: "11 Dec 2026",

  summary: "Term male born by caesarean to a mother with diabetes; birth weight is written as 5 kg (macrosomia). He is breastfeeding well, passing urine and stool, stable, with no respiratory distress and a normal systemic examination, but he is jaundiced on the face and trunk. The labs carry the case: total bilirubin 340 µmol/L, LDH 1950, Hb 21, WBC 6.72 and platelets 42. On the protocol's lower 'risk factor' line, 340 µmol/L is at the exchange-transfusion level and 90 µmol/L above the phototherapy level. Platelets of 42 are severely low. Plan: ampicillin + cefotaxime, continue phototherapy, EBM 80 mL 3-hourly plus IV fluid 10.8 mL/h (about 180 mL/kg/day), and monitor vital signs and glucose.",

  findings: [
    { t: "Bilirubin 340 µmol/L is at the exchange-transfusion threshold on the risk-factor line.", d: "The plan says only 'keep phototherapy'. No repeat bilirubin, direct fraction, blood groups, Coombs test or exchange preparation is written." },
    { t: "Platelets 42 ×10⁹/L is severe thrombocytopenia", d: "and is not on the problem list. Only 'neonatal jaundice' and 'macrosomia' are listed, and no clotting tests are recorded." },
    { t: "The cause of the jaundice is open.", d: "LDH 1950 points to haemolysis, Hb 21 and a diabetic mother point to polycythaemia, and the low platelets raise sepsis. Each needs its own test." },
    { t: "Cefotaxime is written as 'BID'.", d: "NNCP Table 11 and ETAT Appendix 2 give 8-hourly for a term baby of 7 days or less; ETAT Appendix 1 lists 12-hourly. The documents disagree, so the interval needs a decision." },
    { t: "Total fluids of 180 mL/kg/day are inside the protocol range", d: "(170-190 with phototherapy and hydration), but only if the weight really is 5 kg and the IV fluid type is known." }
  ],

  confirm: [
    { q: "Is the birth weight really 5 kg, and what is the gestation in weeks?", why: "Every mg/kg and mL/kg figure here uses 5 kg. If he weighs 4 kg, the same 899 mL/day is about 225 mL/kg/day and a 250 mg antibiotic dose is 62.5 mg/kg. Please re-weigh today. 'Term' needs a number of weeks." },
    { q: "When was the 340 µmol/L taken, and how long has he already been on phototherapy?", why: "'KEEP phototherapy' suggests he is already under the lights. A bilirubin of 340 after hours of treatment means treatment is failing, which is a different problem from a first value of 340. The time of the sample and the time phototherapy started are not in the note." },
    { q: "Is 340 total bilirubin in µmol/L, and what is the direct (conjugated) fraction?", why: "Read here as µmol/L (about 19.9 mg/dL). The protocol bases treatment on total, direct and indirect values. A raised direct fraction would point to liver or biliary disease, not haemolysis." },
    { q: "Mother's and baby's blood group and Rh, Coombs test, reticulocytes, smear, G6PD?", why: "The protocol names these for suspected haemolysis. None is recorded, and LDH 1950 is the only haemolysis hint. Maternal blood group may already be on the antenatal card." },
    { q: "LDH 1950: what units, what sample, what reference range?", why: "A haemolysed heel-prick sample can raise LDH. The protocol gives no LDH range, so it cannot be judged against it." },
    { q: "Hb 21: venous or capillary, and what is the haematocrit?", why: "Polycythaemia is defined on venous Hb above 22 g/dL or Hct above 65%, confirmed twice. Capillary samples read higher. No Hct is recorded." },
    { q: "What are the blood glucose results and how often are they checked? What IV fluid is running?", why: "He is both an infant of a diabetic mother and macrosomic, both on the protocol's high-risk list. 'Monitor glycaemia' has no values or interval, and 10.8 mL/h has no fluid type (G10%?)." },
    { q: "Why cefotaxime rather than gentamicin, and what is the indication for antibiotics?", why: "The protocol's first line is ampicillin + gentamicin. Cefotaxime replaces gentamicin for poor urine output, kidney problems or suspected meningitis. No CRP, blood culture, urine result or maternal infection history is in the note. Was vitamin K given at birth?" }
  ],

  numbers: [
    { label: "Weight", value: "5 kg (as written)", note: "Confirm. All per-kg figures below use it." },
    { label: "Total bilirubin", value: "340 µmol/L = 19.9 mg/dL", note: "DOL 5. Direct fraction not given." },
    { label: "Phototherapy threshold, DOL 2+", value: "250 µmol/L (risk-factor line) or 310 (healthy line)", note: "340 is 90 above the first and 30 above the second." },
    { label: "Exchange threshold, DOL 2+", value: "340 µmol/L (risk-factor line) or 425 (healthy line)", note: "Risk-factor line applies if sepsis or haemolysis is present. He is being treated for possible sepsis and has LDH 1950, so this is the safer line to use." },
    { label: "Platelets", value: "42 ×10⁹/L", note: "Severe is 50 or less. No transfusion criterion met (under 30, or under 100 with bleeding or surgery)." },
    { label: "Hb", value: "21 g/dL", note: "Term mean is 18.5 at 1-3 days. Polycythaemia is venous Hb above 22 or Hct above 65%." },
    { label: "WBC", value: "6.72 ×10⁹/L", note: "Inside the protocol's 5-20 range, so not a sepsis marker by itself." },
    { label: "LDH", value: "1950", note: "No unit or reference range. Outside the protocols." },
    { label: "Feeds", value: "Was 70 mL q3h = 112 mL/kg/day; now 80 mL q3h = 640 mL/day = 128 mL/kg/day", note: "Protocol enteral target for day 5+ at 1.5 kg or more: 150 mL/kg/day." },
    { label: "IV fluid", value: "10.8 mL/h = 259 mL/day = 51.8 mL/kg/day", note: "If G10%, this gives about 3.6 mg/kg/min of glucose (general practice, not in the protocols)." },
    { label: "Total fluids", value: "640 + 259 = 899 mL/day = 180 mL/kg/day", note: "Base 150 + 20 for phototherapy + 20-40 for hydration = 170-190. The plan's 180 fits." },
    { label: "Ampicillin", value: "50 mg/kg q12h = 250 mg per dose", note: "Matches NNCP Table 11 for term, 7 days or less." },
    { label: "Cefotaxime", value: "50 mg/kg = 250 mg per dose; written q12h", note: "q8h would be 750 mg/day instead of 500 mg/day." }
  ],

  problems: [
    {
      name: "Severe hyperbilirubinaemia: total bilirubin 340 µmol/L on DOL 5",
      status: "active",
      why: "A bilirubin this high needs urgent action, and the right threshold depends on risk factors. He is being treated for possible sepsis and may be haemolysing, so the lower line applies: phototherapy from 250 and exchange transfusion from 340. At exactly 340 he is at the exchange level. The protocol expects intensive phototherapy plus hydration to bring the level down sharply in 4-6 hours; if it does not, preparation for exchange should start. He is alert with normal reflexes, which is reassuring, but a rising bilirubin can damage the brain before signs appear.",
      ddx: [
        { dx: "Haemolysis (ABO or Rh incompatibility, G6PD deficiency)", for: "LDH 1950, bilirubin at the exchange level, G6PD deficiency is a listed risk factor.", against: "Hb 21 is high, not low. Onset at DOL 5 is late for ABO disease. No liver or spleen enlargement." },
        { dx: "Polycythaemia (infant of a diabetic mother)", for: "Diabetic mother, macrosomia, Hb 21 close to the cut-off, low platelets, jaundice.", against: "Hb is below 22 and Hct is not recorded. No plethora or jitteriness described." },
        { dx: "Sepsis", for: "Jaundice and low platelets are both listed warning signs; antibiotics already started.", against: "WBC 6.72, well-looking, feeding, no respiratory distress. CRP and cultures unknown." },
        { dx: "Exaggerated physiological or breast-feeding jaundice with dehydration", for: "DOL 5, exclusively breast-fed, diabetic mother.", against: "340 µmol/L is far above the usual physiological range, and passing urine and stool." },
        { dx: "Blood collection outside the vessels (cephalohaematoma, bruising after a large-baby caesarean)", for: "Macrosomia, caesarean delivery.", against: "Examination does not mention either; please confirm they were looked for. (General practice)" },
        { dx: "Conjugated or metabolic causes (biliary, thyroid, galactosaemia)", for: "Direct bilirubin not given.", against: "Alert, feeding, normal abdomen. Usually a rising conjugated fraction. (General practice)" }
      ],
      check: [
        "Repeat total and direct bilirubin now, and every 6-12 hours while above 340; 12-24 hours once clearly falling. Write the time on every result.",
        "Check the phototherapy set-up: eye protection on, baby naked with maximum skin exposed, lamp working and close, interruptions only for feeds. Feed under the lights.",
        "Tell the senior now. At the exchange threshold, find where an exchange could be done and whether blood can be cross-matched, so there is time if the level does not fall within 4-6 hours or rises. Never stop phototherapy while preparing.",
        "Send mother's and baby's blood group and Rh, Coombs test, FBC with smear and reticulocytes. Ask about G6PD testing.",
        "Examine for bruising or cephalohaematoma, and watch for lethargy, poor feeding, arching or a high-pitched cry, which mean the brain is being affected.",
        "Phototherapy stops when bilirubin is 50 µmol/L under the threshold (about 200 on the risk-factor line), then recheck after 24 hours for rebound."
      ],
      refs: [
        { d: "NNCP", t: "§9.1 risk factors, diabetic mother", p: "49" },
        { d: "NNCP", t: "§9.3 investigations, haemolysis work-up", p: "49-50" },
        { d: "NNCP", t: "Table 8 phototherapy thresholds", p: "50" },
        { d: "NNCP", t: "Table 9 exchange transfusion thresholds", p: "51" },
        { d: "NNCP", t: "Figure 12 flow chart, repeat bilirubin and stopping", p: "52" },
        { d: "ETAT", t: "Neonatal jaundice and phototherapy checklist", p: "52" },
        { d: "ETAT", t: "Table 18 exchange thresholds", p: "54" },
        { d: "GEN", t: "Warning signs of bilirubin brain injury" }
      ]
    },
    {
      name: "Severe thrombocytopenia: platelets 42 ×10⁹/L (not on the problem list)",
      status: "active",
      why: "The protocol calls 50 or less severe. In a term baby who looks well, a low count still needs a cause: sepsis and DIC, congenital infection and immune causes lead the list. He has no bleeding or petechiae recorded and no clotting tests. It also matters for any lumbar puncture or line.",
      ddx: [
        { dx: "Sepsis or early DIC", for: "Platelets low, jaundice, antibiotics started.", against: "WBC normal, well, no bleeding recorded. No PT, aPTT or fibrinogen." },
        { dx: "Congenital infection (CMV, toxoplasma, syphilis, HIV)", for: "Thrombocytopenia with jaundice.", against: "No rash or enlarged liver or spleen on examination. Maternal results not in the note." },
        { dx: "Immune thrombocytopenia (NAIT, maternal ITP)", for: "Isolated low platelets in a well baby.", against: "Mother's platelet count and bleeding history unknown." },
        { dx: "Polycythaemia or its complications in an infant of a diabetic mother", for: "Hb 21, diabetic mother, jaundice. (General practice)", against: "Hct not measured." },
        { dx: "Vitamin K deficiency", for: "Only if vitamin K was missed.", against: "Usually prolongs PT and aPTT with normal platelets. Check that it was given." }
      ],
      check: [
        "Add FBC with blood smear, PT, aPTT, thrombin time, fibrinogen, CRP and blood culture. Add RPR and HIV PCR if the mother is positive.",
        "Look up the mother's platelet count, HIV, syphilis and hepatitis B results, and any bleeding history in the family.",
        "Record whether vitamin K 1 mg IM was given at birth. If deficiency is suspected, give 0.5-1 mg slowly, subcutaneous preferred.",
        "Examine for petechiae, bruising, bleeding from the cord or puncture sites; check urine for blood. (General practice)",
        "Transfusion thresholds: platelets under 30; 31-50 only if 28 weeks or less and 10 days or older, or before an invasive procedure; under 100 if bleeding or surgery. At 42 with no bleeding none is met. Ask the senior before any lumbar puncture.",
        "Repeat the count within 24 hours and chart the trend."
      ],
      refs: [
        { d: "NNCP", t: "§11.4 Platelet disorders, classification and investigations", p: "63" },
        { d: "NNCP", t: "§11.4 Management, transfusion thresholds", p: "64" },
        { d: "NNCP", t: "Vitamin K deficiency and §11.3 DIC", p: "62" },
        { d: "NNCP", t: "Newborn vitamin K at birth", p: "2" }
      ]
    },
    {
      name: "Possible neonatal sepsis on ampicillin + cefotaxime",
      status: "active",
      why: "Antibiotics were started today at DOL 5, which is the late-onset window (after 72 hours). The indication is not written. Jaundice and low platelets can both be signs of sepsis, but the white count is normal and he looks well. Antibiotics beyond 48 hours need a decision about meningitis, and the choice of cefotaxime over gentamicin needs a reason.",
      ddx: [
        { dx: "Bacterial sepsis (including urinary infection)", for: "Jaundice and thrombocytopenia are listed warning signs. (UTI is a common cause of jaundice in a baby this age: general practice)", against: "WBC 6.72, afebrile as far as recorded, feeding well." },
        { dx: "Meningitis", for: "Antibiotics beyond 48 hours require it to be excluded.", against: "Alert, normal fontanelle, normal reflexes. No LP recorded." },
        { dx: "Non-infective explanation for the labs", for: "Haemolysis or polycythaemia can account for the jaundice and the low platelets.", against: "Not yet tested." }
      ],
      check: [
        "Make sure a blood culture was taken (ideally before the first dose) and send CRP and a urine specimen.",
        "Write the indication and the reason cefotaxime was chosen. Cefotaxime is the right cephalosporin for a jaundiced baby; ceftriaxone is not used because it displaces bilirubin.",
        "Settle the cefotaxime interval (see the comparison tab).",
        "Review at 48 hours. If the work-up is negative and he is well, antibiotics can stop at 48-72 hours; abnormal results mean 7 days. Continuing past 48 hours needs meningitis excluded by LP or clinically; severe sepsis with no LP counts as 14 days.",
        "Record the maternal history: fever, membranes ruptured over 18 hours, urine infection, GBS, HIV and syphilis."
      ],
      refs: [
        { d: "NNCP", t: "Table 10 risk factors and warning signs", p: "53" },
        { d: "NNCP", t: "§10.2 cephalosporin instead of gentamicin", p: "54" },
        { d: "NNCP", t: "Table 11 doses, footnotes 2-4", p: "55" },
        { d: "NNCP", t: "Table 12 coverage and duration", p: "56" },
        { d: "ETAT", t: "Table 16 duration of treatment", p: "51" }
      ]
    },
    {
      name: "Infant of a diabetic mother with macrosomia: hypoglycaemia and related risks",
      status: "watch",
      why: "Both are on the protocol's list of babies at high risk of hypoglycaemia, and he is also on phototherapy and possible sepsis, with IV dextrose that will eventually be weaned. Low glucose in the first days is the main risk; by DOL 5 it is less likely, but the plan has no values and no interval. Macrosomic babies of diabetic mothers also carry other risks (low calcium, birth injury, heart muscle thickening) that the note does not mention.",
      ddx: [],
      check: [
        "Write every glucose result in the note. Treat below 2.5 mmol/L (45 mg/dL); below 1.4 mmol/L (25 mg/dL) give G10% 2 mL/kg over 5 minutes and follow the severe algorithm.",
        "Check glucose with feeds (about 3-hourly) while IV fluids are being changed (general practice). After treating a low value, recheck at 30 minutes, then at 3 hours.",
        "When weaning IV fluid, reduce by 1 mL/h if glucose is above 60 mg/dL; keep the rate if 45-60. Recheck after stopping.",
        "Examine for birth injury (clavicle, arm movement, cephalohaematoma). Consider calcium and magnesium, and an echocardiogram if there is a murmur or distress. (General practice)",
        "Ask the mother's diabetes type and control in pregnancy."
      ],
      refs: [
        { d: "NNCP", t: "§2.1 macrosomia and diabetic mothers as risk", p: "6" },
        { d: "NNCP", t: "§6.1 hypoglycaemia definition and risk factors", p: "29" },
        { d: "NNCP", t: "Figure 7 moderate hypoglycaemia algorithm, weaning", p: "30" },
        { d: "NNCP", t: "Newborn glucose check and severe hypoglycaemia bolus", p: "7" },
        { d: "GEN", t: "Hypocalcaemia, birth injury and cardiomyopathy in IDM" }
      ]
    },
    {
      name: "Hb 21 g/dL: possible polycythaemia",
      status: "watch",
      why: "Hb 21 is above the term mean of 18.5 for 1-3 days but below the polycythaemia cut-off of venous Hb above 22 or Hct above 65%. A diabetic mother and macrosomia are risk factors, and polycythaemia worsens jaundice and can lower platelets. A capillary sample can read falsely high.",
      ddx: [
        { dx: "True polycythaemia", for: "Diabetic mother, macrosomia, jaundice, low platelets.", against: "Hb under 22. Hct not measured. No plethora, jitteriness or distress recorded." },
        { dx: "Haemoconcentration from dehydration or a capillary sample", for: "Phototherapy and DOL 5 feeding.", against: "Passing urine, breast-feeding well." },
        { dx: "Normal for age", for: "Within the normal range at 1-3 days (mean 18.5, so 21 is high-normal).", against: "Combined with other findings it is not reassuring alone." }
      ],
      check: [
        "Repeat Hb with a haematocrit on a venous sample; the diagnosis needs two samples.",
        "If Hct is above 70%, or he has symptoms (poor feeding, lethargy, jitteriness, breathing problems, blood in urine), ask the senior about partial exchange transfusion.",
        "Keep hydration generous: the protocol adds 10-20% to IV fluids for polycythaemia."
      ],
      refs: [
        { d: "NNCP", t: "Table 13 mean haemoglobin", p: "60" },
        { d: "NNCP", t: "§11.5 Polycythaemia", p: "64" }
      ]
    },
    {
      name: "Hydration, feeds and phototherapy care",
      status: "active",
      why: "Phototherapy raises fluid losses, and the protocol uses IV fluids when bilirubin is moderate to severe. The plan's total of 180 mL/kg/day falls in the protocol range, and the enteral volume is already above 100-120 mL/kg/day, the point at which the protocol would normally consider stopping IV fluids. That is reasonable here while bilirubin is this high, but it should be reviewed once the level falls.",
      ddx: [],
      check: [
        "Write the type of IV fluid and its rate (10.8 mL/h), and total the day's intake in mL/kg/day.",
        "Count wet nappies (more than 6 voids a day), weigh daily, and check temperature every 3-4 hours (36.5-37.5 °C).",
        "Keep breast-feeding or EBM feeds 8-12 times a day, with feeds under the lights.",
        "Wean IV fluid as bilirubin falls and enteral feeds stay above 100-120 mL/kg/day; watch glucose while weaning."
      ],
      refs: [
        { d: "NNCP", t: "§9.4 medical management, hydration", p: "50" },
        { d: "NNCP", t: "§5.7 increased losses, weaning IV fluid", p: "26" },
        { d: "NNCP", t: "Appendix 4 Table 1 total daily fluid", p: "90" },
        { d: "NNCP", t: "Figure 12 monitoring on phototherapy", p: "52" },
        { d: "ETAT", t: "Phototherapy checklist, hydration", p: "52" }
      ]
    }
  ],

  compare: [
    {
      topic: "Phototherapy and bilirubin level", verdict: "gap",
      protocol: "Risk-factor line (sepsis, haemolysis, poor feeding): phototherapy from 250 µmol/L and exchange transfusion from 340 µmol/L on DOL 2+. Healthy-term line: 310 and 425. At or above the exchange level, intensive phototherapy and hydration should produce a sharp fall in 4-6 hours; if not, prepare for exchange. Repeat bilirubin in 6-12 hours when above 340.",
      current: "Total bilirubin 340 µmol/L. Plan: 'keep phototherapy'. No repeat bilirubin, direct fraction, time of sample or exchange preparation is written.",
      suggest: "Treat 340 as at the exchange threshold. Repeat total and direct bilirubin now and within 6-12 hours. Tell the senior and identify where an exchange could be done. Check the lamp, eye cover and skin exposure. If the healthy line is judged to apply, phototherapy alone fits, but sepsis is being treated and haemolysis is not excluded.",
      refs: [{ d: "NNCP", t: "Tables 8-9, Figure 12", p: "50-52" }, { d: "ETAT", t: "Tables 17-18", p: "53-54" }]
    },
    {
      topic: "Cause of jaundice: haemolysis work-up", verdict: "check",
      protocol: "For possible haemolysis: FBC, blood type of mother and newborn, Coombs test. For possible sepsis: WBC, CRP, blood culture. TORCH screen if maternal results are not known. Anaemia work-up adds reticulocyte count and smear.",
      current: "LDH 1950, Hb 21, WBC 6.72, platelets 42. No blood groups, Coombs, reticulocytes, smear, CRP or direct bilirubin recorded.",
      suggest: "Add maternal and baby blood group with Rh, Coombs, reticulocytes, smear and direct bilirubin. Ask about G6PD. Check maternal HIV, syphilis and hepatitis B results.",
      refs: [{ d: "NNCP", t: "§9.3", p: "49-50" }, { d: "NNCP", t: "§11.1 investigations", p: "60" }]
    },
    {
      topic: "Choice of antibiotics", verdict: "check",
      protocol: "First line: ampicillin + gentamicin. Use cefotaxime instead of gentamicin if urine output is under 1 mL/kg/h, in renal dysfunction, or to treat presumed meningitis. Cefotaxime is preferred over ceftriaxone; ceftriaxone is not used in hyperbilirubinaemia.",
      current: "Ampicillin + cefotaxime. No reason for omitting gentamicin is written, and urine output is not measured.",
      suggest: "Cefotaxime avoids ceftriaxone's bilirubin problem, which is correct. Write the reason for it (poor urine output, suspected meningitis, or other) or consider ampicillin + gentamicin if none applies.",
      refs: [{ d: "NNCP", t: "§10.2", p: "54" }, { d: "NNCP", t: "Table 11 and footnotes 3-4", p: "55" }, { d: "ETAT", t: "Appendix 1 warnings", p: "64" }]
    },
    {
      topic: "Ampicillin dose", verdict: "aligned",
      protocol: "50 mg/kg/dose IV, 12-hourly for term babies aged 7 days or less. Meningitis dose is 100 mg/kg.",
      current: "Ampicillin 50 mg/kg BID = 250 mg per dose at 5 kg.",
      suggest: "Matches. Recalculate if the weight is corrected. Double the dose only if meningitis is diagnosed.",
      refs: [{ d: "NNCP", t: "Table 11", p: "55" }, { d: "ETAT", t: "Appendix 2 ampicillin", p: "65" }]
    },
    {
      topic: "Cefotaxime interval", verdict: "check",
      protocol: "NNCP Table 11: 50 mg/kg/dose, 12-hourly if preterm or under 2 kg, 8-hourly for term 7 days or less. ETAT Appendix 2: term under 7 days 50 mg/kg 8-hourly. ETAT Appendix 1 (weight table, under 7 days) lists 12-hourly.",
      current: "Cefotaxime 50 mg/kg BID (12-hourly) = 250 mg twice daily.",
      suggest: "Two of the three sources give 8-hourly for a term baby of this age; the plan matches only the ETAT Appendix 1 table. Confirm the interval with the senior or pharmacist and write it in the chart. ETAT Appendix 1 also stops at 4 kg, so the dose at 5 kg must be calculated.",
      refs: [{ d: "NNCP", t: "Table 11", p: "55" }, { d: "ETAT", t: "Appendix 2 cefotaxime", p: "65" }, { d: "ETAT", t: "Appendix 1 table", p: "64" }]
    },
    {
      topic: "Duration, cultures and lumbar puncture", verdict: "check",
      protocol: "If antibiotics continue beyond 48 hours, meningitis must be excluded by LP or clinically. Negative evaluation: 48 hours. Abnormal evaluation: 7 days. Meningitis, or severe sepsis with no LP: 14 days or more.",
      current: "Antibiotics just started. No stop date, culture, CRP or LP decision recorded.",
      suggest: "Set a 48-hour review date. Decide on an LP before then, recognising platelets of 42 and asking the senior. Take or locate the blood culture and CRP.",
      refs: [{ d: "NNCP", t: "Table 11 footnote 2, Table 12", p: "55-56" }, { d: "ETAT", t: "Table 16", p: "51" }]
    },
    {
      topic: "Thrombocytopenia", verdict: "check",
      protocol: "Severe is 50 or less. Work-up: FBC with smear, blood culture, CRP, PT, aPTT, thrombin time, fibrinogen, RPR and HIV PCR if the mother is positive. Transfuse under 30; 31-50 only if 28 weeks or less and 10 days or older, or for a procedure; under 100 if bleeding or surgery.",
      current: "Platelets 42. Not on the problem list. No coagulation tests, smear or maternal results recorded.",
      suggest: "No transfusion criterion is met. Add coagulation tests and smear, check vitamin K and maternal results, and put thrombocytopenia on the problem list. Re-check the count within 24 hours.",
      refs: [{ d: "NNCP", t: "§11.4", p: "63-64" }, { d: "NNCP", t: "§11.3 DIC", p: "62" }]
    },
    {
      topic: "Polycythaemia screen", verdict: "check",
      protocol: "Polycythaemia is venous Hb above 22 g/dL or Hct above 65% on two samples. Maternal diabetes is a risk factor. Increase IV fluids by 10-20%; consider partial exchange if Hct is above 70% or he has symptoms.",
      current: "Hb 21. No haematocrit, sample type or repeat recorded.",
      suggest: "Send a venous Hb and Hct. Review the finding together with the bilirubin and platelet count.",
      refs: [{ d: "NNCP", t: "§11.5", p: "64" }, { d: "NNCP", t: "Table 13", p: "60" }]
    },
    {
      topic: "Glucose monitoring in an infant of a diabetic mother", verdict: "check",
      protocol: "Hypoglycaemia is below 2.5 mmol/L (45 mg/dL) in a term baby. Macrosomia and a diabetic mother are high-risk. Recheck 3 hours after a low value; wean IV fluid by 1 mL/h when glucose is above 60 mg/dL.",
      current: "'Monitor VS and glycaemia'. No values or interval written; IV fluid type not given.",
      suggest: "Write each glucose result, check around feeds, and watch closely when fluids are changed or stopped.",
      refs: [{ d: "NNCP", t: "§6.1, Figure 7", p: "29-30" }, { d: "NNCP", t: "§2.1", p: "6" }]
    },
    {
      topic: "Fluid and feed volume", verdict: "aligned",
      protocol: "Term day 5+, weight 1.5 kg or more: total 150 mL/kg/day. Add 20 for phototherapy and 20-40 for hydration in hyperbilirubinaemia, giving 170-190. Consider stopping IV fluid when enteral intake reaches 100-120 mL/kg/day.",
      current: "EBM 80 mL q3h (128 mL/kg/day) + IV 10.8 mL/h (52 mL/kg/day) = about 180 mL/kg/day.",
      suggest: "Within range, if the weight is 5 kg. Record the fluid type. Reduce the IV share as bilirubin falls and feeds hold above 100-120 mL/kg/day. ETAT says IV fluids are not needed unless dehydrated; NNCP supports them for moderate to severe bilirubin.",
      refs: [{ d: "NNCP", t: "Appendix 4 Table 1", p: "90" }, { d: "NNCP", t: "§5.7", p: "26" }, { d: "NNCP", t: "Figure 12", p: "52" }, { d: "ETAT", t: "Phototherapy checklist", p: "52" }]
    },
    {
      topic: "Monitoring on phototherapy", verdict: "aligned",
      protocol: "Temperature every 3 hours (36.5-37.5 °C), hydration, feeds 8-12 times a day, urine over 6 voids a day, daily weight. Periodic bilirubin, 12-24 hourly once improving.",
      current: "'Monitor VS and glycaemia'.",
      suggest: "Reasonable. Add voids, daily weight and a bilirubin schedule to the plan.",
      refs: [{ d: "NNCP", t: "Figure 12", p: "52" }, { d: "ETAT", t: "Phototherapy checklist", p: "52" }]
    }
  ],

  actions: {
    today: [
      { t: "Re-weigh and confirm the gestation in weeks. Recalculate every mg/kg and mL/kg figure if the weight is not 5 kg." },
      { t: "Write the time of the bilirubin sample and the time phototherapy started. Repeat total and direct bilirubin now." },
      { t: "Tell the senior that bilirubin is at the exchange level on the risk-factor line. Find out where an exchange transfusion could be done and prepare in case the level does not fall in 4-6 hours.", refs: [{ d: "NNCP", t: "Table 9, flow chart", p: "51-52" }] },
      { t: "Send mother's and baby's blood group and Rh, Coombs test, FBC with smear, reticulocytes, venous Hb and Hct, PT, aPTT, thrombin time, fibrinogen, CRP and blood culture. Ask about G6PD." },
      { t: "Settle the cefotaxime interval (8-hourly or 12-hourly) and write the reason cefotaxime was chosen over gentamicin." },
      { t: "Record glucose values with a check schedule, the IV fluid type, urine voids and temperature." },
      { t: "Look up maternal HIV, syphilis, hepatitis B, platelets, blood group and diabetes details, and check that vitamin K was given at birth." }
    ],
    week: [
      { t: "Repeat bilirubin every 6-12 hours until clearly falling, then every 12-24 hours. Stop phototherapy 50 µmol/L below the threshold, then recheck after 24 hours.", refs: [{ d: "NNCP", t: "Figure 12", p: "52" }] },
      { t: "Review antibiotics at 48 hours with culture and CRP. Decide on an LP before continuing beyond 48 hours." },
      { t: "Re-check platelets daily until rising; escalate if bleeding or if a procedure is planned." },
      { t: "Wean IV fluid as bilirubin falls and enteral feeds stay above 100-120 mL/kg/day, checking glucose around each reduction." },
      { t: "Add the cause of the jaundice and the thrombocytopenia to the problem list once known." },
      { t: "Weight gain for a term baby should be above 20 g/day.", refs: [{ d: "NNCP", t: "Table 6 optimum growth", p: "24" }] }
    ],
    discharge: [
      { t: "Bilirubin below the threshold off phototherapy, with a normal recheck at 24 hours.", refs: [{ d: "NNCP", t: "Figure 12", p: "52" }] },
      { t: "No IV fluids, mature feeding, and weight gain of at least 20 g/kg/day for 3 days in a row.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Glucose stable off IV dextrose for at least 12 hours.", refs: [{ d: "NNCP", t: "Figure 7", p: "30" }] },
      { t: "Antibiotic course finished or stopped with a documented reason; platelets recovering and the cause identified.", refs: [{ d: "NNCP", t: "Table 12", p: "56" }] },
      { t: "No jaundice or other danger signs, passing urine and stool normally, temperature 36.5-37.5 °C.", refs: [{ d: "NNCP", t: "§18.1-18.2", p: "82" }] },
      { t: "Arrange a follow-up visit; also consider a hearing check after severe jaundice. (General practice)", refs: [{ d: "GEN", t: "Follow-up after severe hyperbilirubinaemia" }] }
    ]
  },

  teaching: [
    "**Pick the threshold from the risk factors, not the age alone.** A term baby with sepsis or haemolysis uses the 250 / 340 µmol/L line, not 310 / 425.",
    "**Date and time every lab and every treatment start.** A bilirubin of 340 means one thing before phototherapy and another after hours of it.",
    "**Diabetic mother plus a large baby means a list of risks:** low glucose, polycythaemia, jaundice, low calcium and birth injury. Check each one by name.",
    "**Use cefotaxime, never ceftriaxone, in a jaundiced newborn,** and look up the interval for the baby's age: NNCP and ETAT disagree in places, so confirm it.",
    "**A well-looking baby can still have a serious number.** Platelets of 42 need a cause even when the examination is normal.",
    "**Write the weight and the units.** Every per-kg dose and fluid figure depends on a weight that, at 5 kg, is unusual for a term baby."
  ]
};
