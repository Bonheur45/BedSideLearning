/* Learn BedSide review: Neonatology, Bed 11.
   Written from the note of DOL 1 (11 Dec 2026). Rewrite when the note changes materially.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-11"] = {
  title: "Term neonate, DOL 1, 3.5 kg, born by caesarean section, maternal fever in labour",
  basedOn: "Note of DOL 1 (Dr Agaba and team)",
  reviewed: "11 Dec 2026",

  summary: "Term girl, 3.5 kg, born by caesarean section. The mother had fever during labour, and she is admitted to rule out infection (written as 'NNIR', read here as neonatal infection risk). She is well: alert, normal fontanelle and primitive reflexes, warm and well perfused, clear chest, soft abdomen. HR 138, T 36.6, SpO₂ 95% in air, RR 38. The plan is a CRP and electrolytes, following up earlier labs, and encouraging breastfeeding. **The protocol gives a different answer for a baby whose mother had fever: ETAT says to start ampicillin and gentamicin as soon as possible, and to stop at 48-72 hours if she stays well and the screen is normal. No antibiotic is written in the note.** The review below is built around that question.",

  findings: [
    { t: "Maternal fever in labour is a protocol indication for antibiotics.", d: "ETAT: ampicillin + gentamicin as soon as possible after birth for any newborn whose mother had a temperature above 38 °C. Labs are taken at the same time and antibiotics are not withheld." },
    { t: "The note does not say whether antibiotics were started.", d: "If they were, the drugs, doses and times belong in the note. If not, the decision and the reason should be written." },
    { t: "She is clinically well, which is why a stop rule matters.", d: "Treatment is stopped at 48-72 hours if she stays entirely well and the baseline septic work-up is normal." },
    { t: "The planned tests are a CRP and electrolytes only.", d: "The protocol work-up also lists a white cell count with differential, and CRP is often still normal in the first hours of life." },
    { t: "Details of the mother's illness are missing.", d: "Temperature, how long membranes were ruptured, any antibiotics she received, and her HIV, syphilis and hepatitis B results." },
    { t: "Routine newborn items are not recorded:", d: "vitamin K, BCG, polio 0 and hepatitis B, first breastfeed, glucose, jaundice check." }
  ],

  confirm: [
    { q: "Were antibiotics started? Which drugs, which doses, what time?", why: "Not written. The protocol regimen for a term baby at day 1 is ampicillin 50 mg/kg every 12 h (175 mg) and gentamicin 5 mg/kg every 24 h (17.5 mg). If none was started, please write why (for example, a sepsis-risk assessment by the senior) so the file is clear." },
    { q: "What was the mother's temperature, and for how long was labour or rupture of membranes?", why: "The protocol threshold is above 38 °C. Rupture of membranes beyond 18 hours or suspected chorioamnionitis are separate indications. Maternal antibiotics during labour should be recorded as well." },
    { q: "What is the 'prior labs requested' and what do they show?", why: "The plan says to follow up earlier labs, but none is listed. Is there a FBC, CRP, blood culture or glucose already done?" },
    { q: "What does 'NNIR' mean?", why: "Read here as 'neonatal infection risk'. Please confirm; the problem is the same either way, but the problem list should be unambiguous." },
    { q: "What was the indication for the caesarean section, and what were the Apgar scores?", why: "Not in the note. They help decide whether other risks (fetal distress, meconium) apply." },
    { q: "Has she fed, and what is her glucose?", why: "'Encourage breastfeeding' is the plan, but the time of the first feed and any glucose are not recorded." },
    { q: "Maternal HIV, syphilis and hepatitis B status?", why: "Not in the note. HIV-exposed babies need the EMTCT pathway; untreated maternal syphilis needs a dose of benzathine penicillin." }
  ],

  numbers: [
    { label: "Weight", value: "3.5 kg (term)", note: "Birth weight is the weight for calculation." },
    { label: "Ampicillin (term, 7 days or less)", value: "50 mg/kg every 12 h = 175 mg/dose", note: "NNCP Table 11. Flush with saline before gentamicin." },
    { label: "Gentamicin (term)", value: "5 mg/kg every 24 h = 17.5 mg/dose", note: "NNCP Table 11. Use a cephalosporin instead if urine output is poor." },
    { label: "Cefotaxime (if gentamicin avoided)", value: "50 mg/kg every 12 h = 175 mg/dose", note: "NNCP Table 11, term 7 days or less." },
    { label: "Fluids if not feeding well", value: "Day 1: total 90 mL/kg/day = 315 mL/day; enteral 40 mL/kg/day = 140 mL/day (about 17 mL every 3 h)", note: "Appendix 4, weight 1.5 kg or more. Breast milk is the first choice." },
    { label: "CRP cut-off", value: "Below 10 mg (units as in the lab)", note: "Table 12 'sepsis evaluation negative' needs normal WBC, differential and CRP below 10 mg." },
    { label: "Vitals", value: "HR 138, T 36.6, RR 38, SpO₂ 95% in air", note: "All within the protocol's normal ranges (HR 80-180, RR 30-60, T 36.5-37.5)." },
    { label: "Glucose action level", value: "Below 2.5 mmol/L (45 mg/dL)", note: "Treat and refeed." }
  ],

  problems: [
    {
      name: "Risk of early-onset neonatal infection (maternal fever in labour)",
      status: "active",
      why: "Maternal fever, chorioamnionitis and long rupture of membranes are the main risk factors for early-onset sepsis. Signs in newborns are often subtle and a well baby can deteriorate within hours. ETAT therefore gives antibiotics at once to every baby with these risk factors, and stops them at 48-72 hours if she stays well and the screen is normal. The note records a normal exam and normal vitals, which supports stopping early, not skipping the first dose.",
      ddx: [
        { dx: "No neonatal infection (the most likely outcome in a well baby)", for: "Alert, perfused, normal vitals, clear chest, soft abdomen.", against: "A normal exam does not exclude early sepsis." },
        { dx: "Early-onset bacterial sepsis (for example group B streptococcus or Gram-negative)", for: "Maternal fever in labour.", against: "No fever, grunting, poor perfusion or lethargy." },
        { dx: "Maternal fever from a non-bacterial cause (epidural, malaria, viral illness)", for: "Possible; the cause of the fever is not stated.", against: "Not excluded in the baby without a test." },
        { dx: "Congenital infection (HIV, syphilis, CMV)", for: "Maternal results are not in the note.", against: "No rash, jaundice, hepatosplenomegaly or microcephaly." }
      ],
      check: [
        "Take a blood culture where available, then give ampicillin + gentamicin without waiting for the results; send FBC with differential and CRP at the same time.",
        "Review at 24 h and at 48 h: temperature, tone, feeding, colour, breathing, glucose. Repeat the CRP at 24-48 h, since an early CRP can be normal.",
        "Stop antibiotics at 48-72 h if she stays entirely well and the work-up is normal. If they go beyond 48 h, exclude meningitis (lumbar puncture or clinically).",
        "If she becomes unwell, treat as sepsis: 7 days minimum; 14 days if meningitis or no LP in severe sepsis.",
        "Use a third-generation cephalosporin instead of gentamicin if urine output is poor (below 1 mL/kg/h); note the first urine and stool."
      ],
      refs: [
        { d: "ETAT", t: "Antibiotic treatment of newborns at risk for infection", p: "51" },
        { d: "NNCP", t: "Table 10, risk factors and warning signs", p: "53" },
        { d: "NNCP", t: "Table 11, doses; footnote 2", p: "55" },
        { d: "NNCP", t: "Table 12, antibiotic coverage and duration", p: "55-56" },
        { d: "NNCP", t: "§10.2 other considerations", p: "54" }
      ]
    },
    {
      name: "Feeding, glucose and temperature in the first days",
      status: "watch",
      why: "Early and frequent breastfeeding protects against low glucose and low temperature, and a poorly feeding baby is an early sign of sepsis. The note encourages breastfeeding but gives no time of the first feed, no glucose and no weight plan.",
      ddx: [],
      check: [
        "Record the first breastfeed (ideally within the first hour, skin to skin) and the number of feeds per day (8 or more).",
        "Check glucose if she feeds poorly or becomes unwell; treat below 2.5 mmol/L (45 mg/dL).",
        "If breastfeeding fails, give expressed breast milk by cup or tube following the day 1 volumes (about 40 mL/kg/day enteral with IV fluids making up the rest of the 90 mL/kg/day).",
        "Weigh daily; expect up to 10-12% loss, with birth weight regained by week 2."
      ],
      refs: [
        { d: "NNCP", t: "Appendix 4, Tables 1-2", p: "90" },
        { d: "NNCP", t: "§6.1 Hypoglycaemia", p: "29" },
        { d: "NNCP", t: "§5.6 weight loss and regain", p: "23-24" },
        { d: "NNCP", t: "§4.3 Skin-to-skin and KMC", p: "15-16" }
      ]
    },
    {
      name: "Routine newborn care and jaundice watch",
      status: "watch",
      why: "None of the usual first-day items is in the note. Jaundice thresholds are lower if a baby has sepsis, so a baby on antibiotics for suspected infection should be checked more carefully.",
      ddx: [],
      check: [
        "Record vitamin K and the BCG, polio 0 and hepatitis B doses.",
        "Look for jaundice on every round; measure bilirubin if jaundice appears in the first 24 hours. Start phototherapy at 170 µmol/L on day 1 and 250 µmol/L from day 2 if she has sepsis (260 and 310 if no risk factors).",
        "Check maternal HIV, syphilis and hepatitis B results and act on them.",
        "Teach mother: danger signs, warmth, exclusive breastfeeding, hand hygiene."
      ],
      refs: [
        { d: "NNCP", t: "Newborn care: immunisation", p: "3" },
        { d: "NNCP", t: "§9.4 Table 8, phototherapy thresholds", p: "50" },
        { d: "NNCP", t: "§10.3 Congenital infections", p: "56-57" }
      ]
    }
  ],

  compare: [
    {
      topic: "Antibiotics for a baby with maternal fever", verdict: "gap",
      protocol: "ETAT: give empiric ampicillin + gentamicin as soon as possible to every newborn, term or preterm, whose mother had a temperature above 38 °C, or had suspected chorioamnionitis or sepsis in labour. Start laboratory tests at once and do not withhold antibiotics. Stop at 48-72 hours if the baby is entirely well and the work-up is normal. If there are no risk factors, do not start.",
      current: "Admitted to rule out infection for maternal fever. No antibiotic written in the plan.",
      suggest: "Confirm whether antibiotics were started. If not, discuss with the senior now: the protocol would start them. Write the drugs, doses (175 mg and 17.5 mg) and times, and set the 48-hour review.",
      refs: [{ d: "ETAT", t: "Antibiotic treatment of newborns at risk", p: "51" }, { d: "NNCP", t: "Table 11-12", p: "55-56" }]
    },
    {
      topic: "Septic screen", verdict: "check",
      protocol: "A 'negative' sepsis evaluation needs a normal WBC and differential, CRP below 10 mg and a normal chest X-ray if one was done. Presence of risk factors or signs, or a positive screen, indicates antibiotics.",
      current: "Plan: CRP and electrolytes; follow up 'prior labs'.",
      suggest: "Add FBC with differential, a blood culture if available, and glucose. Repeat the CRP at 24-48 h. Electrolytes are reasonable but are not the screen.",
      refs: [{ d: "NNCP", t: "§10.1 and Table 12", p: "53-56" }]
    },
    {
      topic: "Clinical monitoring", verdict: "check",
      protocol: "Warning signs: temperature above 38 or below 36.5 °C, HR above 180 or below 80, RR above 60 or below 30, capillary refill over 3 s, grunting, poor feeding, lethargy, unexplained glucose changes.",
      current: "Vitals and exam normal. No monitoring frequency written.",
      suggest: "Write how often vitals and feeding are checked (for example every 3-4 hours while on or deciding about antibiotics) and what findings should trigger a senior call.",
      refs: [{ d: "NNCP", t: "Table 10", p: "53" }]
    },
    {
      topic: "Breastfeeding and fluids", verdict: "aligned",
      protocol: "Early and exclusive breastfeeding, skin-to-skin contact, at least 8 feeds a day. Day 1 enteral 40 mL/kg/day and total 90 mL/kg/day when feeds are not yet established.",
      current: "Encourage breastfeeding.",
      suggest: "Appropriate. Add the time of the first feed and the number of feeds per day.",
      refs: [{ d: "NNCP", t: "Appendix 4", p: "90" }, { d: "NNCP", t: "§4.3", p: "15-16" }]
    },
    {
      topic: "Routine newborn care package", verdict: "check",
      protocol: "Refer the newborn for BCG, polio 0 and hepatitis B. Vitamin K at birth. Check maternal HIV, syphilis and hepatitis B status; act on them.",
      current: "Not recorded.",
      suggest: "Tick off each item in the file; if done in the labour ward, copy it into this note.",
      refs: [{ d: "NNCP", t: "Newborn care: immunisation", p: "3" }, { d: "NNCP", t: "§10.3", p: "56-57" }]
    },
    {
      topic: "Jaundice", verdict: "aligned",
      protocol: "Start phototherapy for any jaundice in the first 24 hours; thresholds for a baby with sepsis are 170 µmol/L on day 1 and 250 µmol/L from day 2.",
      current: "No jaundice described.",
      suggest: "Keep checking each round. No action needed now.",
      refs: [{ d: "NNCP", t: "Table 8", p: "50" }]
    }
  ],

  actions: {
    today: [
      { t: "Confirm whether antibiotics were started. If not, decide with the senior; the protocol is ampicillin 175 mg every 12 h + gentamicin 17.5 mg every 24 h at 3.5 kg." },
      { t: "Send FBC with differential, CRP, blood culture if available, and glucose. Write the time." },
      { t: "Write the mother's temperature, rupture-of-membranes duration, antibiotics in labour, and her HIV, syphilis and hepatitis B results." },
      { t: "Record the first breastfeed, the number of feeds, and the vitamin K and vaccine doses." },
      { t: "Write the monitoring plan and what should trigger a senior call." }
    ],
    week: [
      { t: "Review at 24 h and 48 h; repeat the CRP at 24-48 h." },
      { t: "Stop antibiotics at 48-72 h if she is entirely well and the work-up is normal; otherwise decide on LP and duration (7-14 days)." },
      { t: "Daily weight; regain birth weight by week 2." },
      { t: "Check for jaundice daily; measure bilirubin if it appears." },
      { t: "Arrange BCG, polio 0 and hepatitis B if not given." }
    ],
    discharge: [
      { t: "Off antibiotics, or the course completed, with no danger signs including fever, jaundice, vomiting or abdominal distension.", refs: [{ d: "NNCP", t: "§18.2", p: "83" }] },
      { t: "Breastfeeding established, confident caregiver, weight gain pattern acceptable.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "Immunisation plan in place and maternal infection results acted on.", refs: [{ d: "NNCP", t: "§18.2", p: "83" }] },
      { t: "Parent teaching: danger signs, warmth, exclusive breastfeeding, hygiene, return for follow-up.", refs: [{ d: "NNCP", t: "§18.3", p: "83-84" }] }
    ]
  },

  teaching: [
    "**A well baby with a risky mother is still treated first.** ETAT starts ampicillin and gentamicin for maternal fever above 38 °C, then stops them at 48-72 hours if the baby stays well and the work-up is normal.",
    "**Take the labs, then give the antibiotics.** The protocol says to start laboratory investigations immediately but not to withhold antibiotics while waiting.",
    "**An early CRP can be normal.** CRP rises over 12-24 hours, so repeat it at 24-48 hours before using it to stop antibiotics. (General practice)",
    "**Write the reason for what you did not do.** If antibiotics are deliberately not started, the note should say who decided and why.",
    "**Ask about the mother.** Her temperature, the rupture-of-membranes time, antibiotics in labour and her HIV and syphilis results change the plan for the baby."
  ]
};
