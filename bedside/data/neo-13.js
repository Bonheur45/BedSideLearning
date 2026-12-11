/* Learn BedSide review: Neonatology, Bed 13.
   Written from the NICU day note of Dr Agaba and team (DOL 2, no date written in the note). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-13"] = {
  title: "Neonate, DOL 2, born by caesarean, BW 3.3 kg",
  basedOn: "NICU day note by Dr Agaba and team (DOL 2; the note has no date)",
  reviewed: "11 Dec 2026",

  summary: "Female baby, 3.3 kg, born by caesarean, admitted with suspected neonatal infection (NNI) and vomiting. On DOL 2 she is clinically stable: alert, warm, strong pulses, clear lungs, soft non-distended abdomen, no respiratory distress. Her only abnormal result is a **white cell count of 4.82**; Hb 17.2 and platelets 248 are normal. She is on ampicillin 50 mg/kg twice daily and gentamicin 5 mg/kg once daily, breastfeeding, with vitals and vomiting being watched. The note does not say **why infection was suspected, what the vomit looks like, or what her vitals, glucose and CRP are.**",

  findings: [
    { t: "The reason for suspecting infection is not written.", d: "Gestation, the reason for the caesarean, maternal fever, membrane rupture and maternal screening results are all missing." },
    { t: "Vomiting on DOL 2 has no description.", d: "Bilious vomit would be an emergency and an absolute contraindication to feeds; plain vomit has several ordinary causes." },
    { t: "WBC 4.82 is below the protocol's cut-off of 5.", d: "It is the one abnormal result. No CRP or blood culture is recorded, and no differential." },
    { t: "The drugs and doses match the protocol for a term baby,", d: "but gentamicin is 3 mg/kg, not 5, if she is under 35 weeks or under 2.5 kg, so gestation matters." },
    { t: "The 48-hour decision is due.", d: "Antibiotics beyond 48 hours need meningitis excluded, and the duration depends on the labs and how she looks." },
    { t: "Vitals, glucose, urine output, feeds and vitamin K are not recorded.", d: "They are needed for gentamicin safety, hypoglycaemia risk and routine newborn care." }
  ],

  confirm: [
    { q: "What is her gestation, why was a caesarean done, and what are the infection risk factors?", why: "BW 3.3 kg suggests a term baby, but it is not written. Risk factors the protocol uses: maternal fever above 38 °C, membranes ruptured over 18 hours, chorioamnionitis, maternal UTI or GBS, foul liquor, resuscitation at birth. Maternal HIV, syphilis and hepatitis B results are also needed." },
    { q: "What does the vomit look like, and how often?", why: "Colour (green or bilious versus milky or blood-stained), volume, timing with feeds, and whether she has passed meconium and urine. Bilious vomit changes everything." },
    { q: "What are her current vitals and blood glucose?", why: "Temperature, heart rate, respiratory rate, SpO₂, capillary refill and a glucose value are not in the note ('monitor vs')." },
    { q: "When were the labs taken, and were a CRP and a blood culture sent before the antibiotics?", why: "'wbc 4,82, hb 17,2' is read as 4.82 and 17.2 (comma as decimal point). The hour of life matters: counts in the first hours of life are hard to interpret. No CRP, culture or differential is written." },
    { q: "How many mg of each drug are given, and on which weight?", why: "The note gives mg/kg only. On 3.3 kg: ampicillin 165 mg twice daily, gentamicin 16.5 mg once daily. Is 3.3 kg the birth weight or today's weight?" },
    { q: "What do 'NNI' and 'bid' stand for?", why: "Read here as NNI = neonatal infection and bid = twice daily (12-hourly). The review changes if NNI means something else." }
  ],

  numbers: [
    { label: "Weight", value: "3.3 kg (birth weight)", note: "Birth weight is the calculation weight until the current weight is above it." },
    { label: "Ampicillin", value: "50 mg/kg twice daily = 165 mg per dose", note: "NNCP: 50 mg/kg/dose, 12-hourly for under 35 weeks and for term babies up to 7 days." },
    { label: "Gentamicin", value: "5 mg/kg once daily = 16.5 mg per dose", note: "NNCP: 5 mg/kg for term; 3 mg/kg (9.9 mg here) if preterm or under 2.5 kg." },
    { label: "WBC", value: "4.82 ×10⁹/L (4,820 per µL)", note: "NNCP: concerning if under 5,000 or over 20,000." },
    { label: "Haemoglobin", value: "17.2 g/dL", note: "NNCP Table 13, 1-3 days: mean 18.5, lower limit 14.5. Normal." },
    { label: "Platelets", value: "248 ×10⁹/L", note: "Normal." }
  ],

  problems: [
    {
      name: "Suspected neonatal infection (NNI) on ampicillin + gentamicin",
      status: "active",
      why: "In the first days of life infection can show only as vomiting, poor feeding or a few lab changes, and the protocol asks for a low threshold to treat in any baby. A well-looking baby with no risk factors and a normal screen does not need antibiotics, so the note should say which risk factors or signs led to treatment.",
      ddx: [
        { dx: "Early-onset bacterial sepsis", for: "Vomiting (a listed sign), WBC 4.82 under 5, treated as NNI.", against: "Alert, warm, strong pulses, no distress; CRP and culture not available." },
        { dx: "Risk-factor treatment only (well baby, low suspicion)", for: "Stable examination and normal Hb and platelets.", against: "Risk factors are not recorded, so this cannot be confirmed." },
        { dx: "Meningitis (not excluded)", for: "Any antibiotic course past 48 hours requires it to be ruled out.", against: "Alert, normal fontanelle and reflexes." },
        { dx: "Non-infectious cause of the vomiting", for: "Swallowed maternal blood or fluid, over-feeding, reflux or an obstruction (see the vomiting problem).", against: "Would not explain the low WBC." }
      ],
      check: [
        "Write the risk factors or signs that led to antibiotics, the hour of life they started, and the maternal results.",
        "Send or record a CRP and a blood culture; repeat the FBC with a differential in 12-24 hours.",
        "At 48 hours decide: stop if she stays well and the screen is normal, or continue. Rule out meningitis (LP or clinically) before going beyond 48 hours.",
        "Give a saline flush between ampicillin and gentamicin; never mix them in one syringe."
      ],
      refs: [
        { d: "NNCP", t: "Table 10 risk factors and warning signs", p: "53" },
        { d: "NNCP", t: "§10.1 Indications for starting antibiotics", p: "53" },
        { d: "NNCP", t: "Table 11 doses; footnote 2 (rule out meningitis after 48 h)", p: "55" },
        { d: "NNCP", t: "Table 12 antibiotic coverage and duration", p: "56" },
        { d: "ETAT", t: "Antibiotic treatment of newborns at risk for infection", p: "51" }
      ]
    },
    {
      name: "Vomiting on DOL 2",
      status: "active",
      why: "Vomiting is common and often harmless in the first days, but it is also a warning sign of sepsis and the main sign of a bowel obstruction. The note does not say what it looks like, so the dangerous causes cannot be separated from the ordinary ones.",
      ddx: [
        { dx: "Swallowed maternal blood or amniotic fluid", for: "Common in the first 1-2 days and settles by itself. (General practice)", against: "Would be blood-stained or mucousy and not need antibiotics." },
        { dx: "Sepsis", for: "Vomiting and abnormal feeding are listed warning signs; WBC 4.82.", against: "Otherwise well." },
        { dx: "Intestinal obstruction (atresia, malrotation)", for: "Bilious vomit, distension, no meconium would point here.", against: "Abdomen soft and non-distended; colour of vomit and stool not recorded." },
        { dx: "Feeding intolerance or over-feeding", for: "Starting breastfeeds; protocol lists vomiting as a sign of intolerance.", against: "Not described." },
        { dx: "Hypoglycaemia or metabolic cause", for: "Poor feeding and sepsis both lower glucose.", against: "No glucose recorded, no jitteriness or lethargy." },
        { dx: "NEC (rare at term)", for: "Vomiting with sepsis.", against: "Abdomen soft, no blood in stool recorded." }
      ],
      check: [
        "Describe the vomit: colour, amount, timing, how many. If bilious, stop feeds, start IV fluids, check gastric residual and call the senior at once.",
        "Record meconium passed in the first 24-48 hours and urine passed.",
        "Re-examine the abdomen before each feed; check for bloody stool or distension.",
        "Check the glucose; the goal is above 2.5 mmol/L (45 mg/dL).",
        "Support breastfeeding with good attachment and watch weight and hydration."
      ],
      refs: [
        { d: "NNCP", t: "§5.5 Table 5 contraindications to enteral feeds (bilious emesis, NEC)", p: "23" },
        { d: "NNCP", t: "§5.8 Feeding intolerance; §5.9 NEC", p: "27" },
        { d: "NNCP", t: "Table 10 warning signs (abnormal feeding, vomiting)", p: "53" },
        { d: "GEN", t: "Swallowed maternal blood or fluid in the first days" }
      ]
    },
    {
      name: "White cell count 4.82 (not on the problem list)",
      status: "watch",
      why: "A WBC under 5,000 is one of the markers the protocol uses for sepsis risk. One value with no differential, no CRP and no time of sampling is a prompt to repeat, not a diagnosis.",
      ddx: [
        { dx: "Sepsis", for: "Under 5 and vomiting.", against: "Hb and platelets normal; looks well." },
        { dx: "Transient neutropenia (for example after maternal hypertension)", for: "Common and often settles in days. (General practice)", against: "Maternal history not written." },
        { dx: "Early-hours sample or lab variation", for: "Counts shift a lot in the first 24 hours.", against: "Time of sample not written." }
      ],
      check: [
        "Record the hour of life the sample was taken and ask for a differential.",
        "Repeat FBC with CRP in 12-24 hours and compare the trend.",
        "Treat a falling count with a rising CRP as sepsis until proven otherwise."
      ],
      refs: [
        { d: "NNCP", t: "§2.2 Risk of perinatal infection (WBC and CRP)", p: "9" },
        { d: "NNCP", t: "Table 12 antibiotic coverage (abnormal WBC)", p: "56" }
      ]
    },
    {
      name: "Routine newborn care and early risks (not recorded)",
      status: "watch",
      why: "The note covers the examination but not the basics that protect a well term baby: glucose, vitamin K, temperature, weight and jaundice. Sick or poorly feeding babies are at higher risk of hypoglycaemia.",
      ddx: [],
      check: [
        "Record vitamin K (1 mg IM for a term baby) and the eye ointment.",
        "Check glucose and temperature; treat a glucose under 2.5 mmol/L (45 mg/dL) with the hypoglycaemia algorithm.",
        "Weigh daily; expect a loss of under 10-12% in the first days.",
        "Watch for jaundice in the first 24-48 hours and check the maternal HIV, syphilis and hepatitis B results."
      ],
      refs: [
        { d: "NNCP", t: "§1.1.4 Vitamin K and eye ointment", p: "2" },
        { d: "NNCP", t: "§6.1 Hypoglycaemia", p: "29" },
        { d: "NNCP", t: "§5.6 expected weight loss", p: "23" },
        { d: "NNCP", t: "§10.3 Congenital infections (HIV, syphilis, hepatitis B)", p: "56-57" }
      ]
    }
  ],

  compare: [
    {
      topic: "Antibiotic choice and doses", verdict: "check",
      protocol: "First line ampicillin + gentamicin. Ampicillin 50 mg/kg/dose, 12-hourly under 35 weeks and for term up to 7 days (8-hourly after 7 days). Gentamicin 24-hourly: 3 mg/kg for preterm or under 2.5 kg, 5 mg/kg for term.",
      current: "Ampicillin 50 mg/kg twice daily and gentamicin 5 mg/kg once daily. Gestation not written.",
      suggest: "Both match the protocol for a term baby. Confirm that she is term and over 2.5 kg; if she is preterm, gentamicin should be 3 mg/kg. Write the mg given and the weight used.",
      refs: [{ d: "NNCP", t: "Table 11", p: "55" }]
    },
    {
      topic: "Indication, 48-hour review and duration", verdict: "check",
      protocol: "Start antibiotics for risk factors, signs or a positive screen. A well baby with a normal septic work-up can stop at 48-72 hours. Abnormal vitals, ill-appearing or abnormal WBC/CRP: ampicillin + gentamicin for 7 days. Beyond 48 hours, rule out meningitis.",
      current: "Treated for NNI with vomiting and WBC 4.82, otherwise well. No stop date, no CRP or culture, risk factors not written.",
      suggest: "Write the indication and a decision date at 48 hours. If the repeat WBC and CRP are normal and she stays well, stop; if not, continue to 7 days and exclude meningitis.",
      refs: [{ d: "NNCP", t: "§10.1; Table 12", p: "53, 56" }, { d: "NNCP", t: "Table 11 footnote 2", p: "55" }, { d: "ETAT", t: "Antibiotic treatment of newborns at risk", p: "51" }]
    },
    {
      topic: "Septic screen (FBC, CRP, culture)", verdict: "check",
      protocol: "FBC concerning if WBC under 5,000 or over 20,000; CRP above 1 mg/dL; blood culture before antibiotics where available.",
      current: "WBC 4.82, Hb 17.2, platelets 248. No CRP, culture or differential recorded.",
      suggest: "Add CRP and a culture (if not sent), and repeat the FBC in 12-24 hours. Hb and platelets are normal for age.",
      refs: [{ d: "NNCP", t: "§2.2", p: "9" }, { d: "NNCP", t: "Table 13 mean haemoglobin", p: "60" }]
    },
    {
      topic: "Gentamicin safety: urine output and flush", verdict: "check",
      protocol: "If urine output is not above 1 mL/kg/h, use a third-generation cephalosporin (cefotaxime preferred) instead of gentamicin. Flush with saline between ampicillin and gentamicin.",
      current: "Gentamicin 5 mg/kg daily; urine output not recorded.",
      suggest: "Chart urine and stool output. If urine output is poor, discuss changing to cefotaxime.",
      refs: [{ d: "NNCP", t: "§10.2", p: "54" }, { d: "NNCP", t: "Table 11 comments", p: "55" }]
    },
    {
      topic: "Vomiting and feeding", verdict: "check",
      protocol: "Bilious emesis is an absolute contraindication to enteral feeds (bowel obstruction); gastric residuals are checked in bilious emesis or distension. Vomiting is also a sign of feeding intolerance and of sepsis. Exclusive breastfeeding is encouraged.",
      current: "Vomiting; abdomen soft and non-distended; plan to encourage breastfeeding and monitor vomiting.",
      suggest: "Breastfeeding is reasonable if the vomit is not bilious. Describe the vomit and stool, and set a rule: bilious, blood-stained or distended means stop feeds and call the senior.",
      refs: [{ d: "NNCP", t: "Table 5; §5.8-5.9", p: "23, 27" }, { d: "NNCP", t: "Table 10", p: "53" }]
    },
    {
      topic: "Glucose and vital-sign monitoring", verdict: "check",
      protocol: "Hypoglycaemia is a glucose under 2.5 mmol/L (45 mg/dL) in a term baby; sepsis and feeding difficulty are risk factors. Sepsis signs: HR over 180 or under 80, RR over 60 or under 30, capillary refill over 3 s.",
      current: "'Monitor vs' with no values; glucose not mentioned. Examination otherwise reassuring.",
      suggest: "Record temperature, HR, RR, SpO₂ and a glucose, then a monitoring schedule (for example 3-hourly with feeds).",
      refs: [{ d: "NNCP", t: "§6.1", p: "29" }, { d: "NNCP", t: "Table 10", p: "53" }]
    },
    {
      topic: "Vitamin K and newborn care", verdict: "check",
      protocol: "Vitamin K 1 mg IM for a term newborn, tetracycline eye ointment, a head-to-toe examination with weight, length and head circumference charted.",
      current: "Examination documented; vitamin K and eye ointment not recorded.",
      suggest: "Confirm and record both, and the maternal HIV, syphilis and hepatitis B results.",
      refs: [{ d: "NNCP", t: "§1.1.4", p: "2" }, { d: "NNCP", t: "§10.3", p: "56-57" }]
    }
  ],

  actions: {
    today: [
      { t: "Write the risk factors or signs behind 'NNI', the gestation, the hour of life antibiotics started, and the maternal results." },
      { t: "Describe the vomit (colour, amount) and record meconium and urine passed. If bilious: stop feeds, IV fluids, senior." },
      { t: "Record temperature, HR, RR, SpO₂, capillary refill and a blood glucose." },
      { t: "Add a CRP and blood culture if not sent, and write the time the FBC was taken." },
      { t: "Write the mg dose of each antibiotic and the weight used; start charting urine output." }
    ],
    week: [
      { t: "At 48 hours: repeat FBC and CRP, review the culture, and decide to stop or continue. If continuing, exclude meningitis and set a stop date (7 days if the screen is abnormal).", refs: [{ d: "NNCP", t: "Table 11-12", p: "55-56" }] },
      { t: "Weigh daily; watch breastfeeding, hydration and jaundice.", refs: [{ d: "NNCP", t: "§5.6", p: "23" }] },
      { t: "Confirm vitamin K and eye ointment were given." }
    ],
    discharge: [
      { t: "Antibiotics finished or stopped with a reason written; no vomiting; feeding well at the breast.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Weight gaining, passing urine and stool, no jaundice or other danger signs.", refs: [{ d: "NNCP", t: "§18.2", p: "82" }] },
      { t: "Immunisation follow-up arranged and the mother confident with feeding.", refs: [{ d: "NNCP", t: "§18.1-18.2", p: "82" }] }
    ]
  },

  teaching: [
    "**Write why you are treating.** 'NNI' with no risk factor, sign or screen result leaves the 48-hour decision with nothing to hang on.",
    "**Describe the vomit.** Bilious vomit is a surgical emergency and stops feeds; milky or blood-stained vomit on DOL 2 is usually benign.",
    "**Gentamicin depends on gestation and urine output.** 5 mg/kg for term, 3 mg/kg under 35 weeks or 2.5 kg; poor urine output means a cephalosporin instead.",
    "**A single low WBC is a prompt to repeat, not a diagnosis.** Get the hour of life, a differential and a CRP, and look at the trend.",
    "**A well-looking baby can stop antibiotics at 48-72 hours** if the work-up is normal. Past 48 hours, rule out meningitis."
  ]
};
