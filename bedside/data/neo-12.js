/* Learn BedSide review (short, discharge-readiness): Neonatology, Bed 12.
   Written from the note of DOL 2 (marked DISCHARGED). The note holds no labs, feeds or weights, so this review lists what is missing.
   Text supports **bold**. Citations: {d: source key, t: section/title, p: printed page}. */
window.BEDSIDE = window.BEDSIDE || {};
window.BEDSIDE["neo-12"] = {
  title: "Neonate, DOL 2, born at 34+4 weeks, 2.3 kg: discharge readiness",
  basedOn: "NICU day note, DOL 2 (Dr Agaba and team); plan: discharge",
  reviewed: "11 Dec 2026",

  summary: "Late-preterm baby (34+4 weeks, 2.3 kg) born to a mother with PPROM, a uterine scar and epilepsy on levetiracetam (Keppra). On DOL 2 he is alert, not in distress, clear lungs, well perfused, soft abdomen, HR 153, RR 48. The plan is discharge. The note does not record feeding, weight, bilirubin, glucose, temperature, or how long the membranes were ruptured, and SpO₂ 100% is written as 'on oxygen'. Against the protocol's discharge criteria, the note cannot yet show that he is ready.",

  findings: [
    { t: "SpO₂ 100% 'on oxygen' does not fit a discharge plan.", d: "The criterion is SpO₂ above 90% in room air with no respiratory distress. Oxygen on DOL 2 needs a reason, a wean and a room-air check." },
    { t: "PPROM is a sepsis risk factor, and he is still inside the early-onset window.", d: "The duration of rupture, maternal fever and whether antibiotics were given are not recorded." },
    { t: "Feeding, weight, temperature and bilirubin are missing.", d: "These are the core discharge criteria for a baby born under 35 weeks." },
    { t: "Maternal levetiracetam is outside the protocols.", d: "Feeding advice and monitoring for sedation or poor feeding need pharmacy or senior input." }
  ],

  confirm: [
    { q: "Is he on oxygen, and why?", why: "SpO₂ is 100% 'on oxygen' with RR 48 and clear lungs. The protocol keeps SpO₂ at 90-95% when on oxygen and requires above 90% in room air before discharge. Record the support, FiO₂, the reason, and a room-air saturation." },
    { q: "How long were the membranes ruptured, and was there maternal fever or antibiotics?", why: "Rupture over 18 hours is a risk factor. If present, ETAT gives empiric ampicillin and gentamicin for 48-72 hours, stopped if he stays well and the work-up is normal. No antibiotic or work-up is recorded." },
    { q: "Is 'DOL 2' correct, and is discharge planned today?", why: "Discharge on DOL 2 for a 34-week baby needs the criteria below to be met. If the note was written for a later day, the dates need correcting." },
    { q: "Feeding method, volume, weight, temperature, glucose and bilirubin?", why: "None are in the note. Each is a discharge criterion or a safety check at this age and gestation." },
    { q: "Mother's levetiracetam and the baby: any sedation, poor suck or jitteriness?", why: "The note records normal primitive reflexes and a normal fontanelle. Whether the team has agreed breastfeeding with this drug is not stated." }
  ],

  numbers: [
    { label: "Gestation / weight", value: "34+4 weeks, 2.3 kg", note: "Born under 35 weeks, so the protocol's preterm thresholds and 1-week follow-up apply." },
    { label: "Vitals (DOL 2)", value: "HR 153, RR 48, SpO₂ 100% on oxygen, CRT under 2 s", note: "HR and RR are normal. Temperature is not recorded." },
    { label: "Phototherapy threshold", value: "250 µmol/L (15 mg/dL) from DOL 2", note: "Table 8, column for under 35 weeks. No bilirubin is recorded." },
    { label: "Sepsis window", value: "Early-onset: first 72 hours", note: "He is in it. Rupture over 18 hours is a listed risk factor." },
    { label: "Weight gain for discharge", value: "20 g/kg/day or more for 3 consecutive days", note: "About 46 g/day at 2.3 kg. Not possible to show on DOL 2." }
  ],

  problems: [
    {
      name: "Oxygen on DOL 2 before a discharge plan",
      status: "active",
      why: "The note records SpO₂ 100% on oxygen, no distress and clear lungs. The cause is not given. A late-preterm baby can have transient tachypnoea or mild RDS, and oxygen can also hide early sepsis.",
      ddx: [
        { dx: "Transient tachypnoea or mild RDS of the late preterm", for: "34+4 weeks; maternal uterine scar suggests possible caesarean delivery.", against: "RR 48 and clear lungs on examination." },
        { dx: "Early-onset sepsis", for: "PPROM; preterm; oxygen requirement may be a sign.", against: "Alert, well perfused, CRT under 2 s, HR 153." },
        { dx: "Oxygen given as routine and no longer needed", for: "Well on examination.", against: "Not stated; needs a room-air trial." }
      ],
      check: [
        "Write the oxygen method and FiO₂, and wean to room air; record SpO₂ in air (above 90%).",
        "Keep SpO₂ at 90-95% while on oxygen, to avoid over-oxygenation.",
        "Do not discharge until he is off oxygen, with no distress."
      ],
      refs: [
        { d: "NNCP", t: "§7.4 Oxygen targets", p: "34" },
        { d: "NNCP", t: "§18.1 Discharge criteria, respiratory", p: "82" }
      ]
    },
    {
      name: "Risk of early-onset sepsis (PPROM)",
      status: "watch",
      why: "PPROM is a perinatal risk factor, and preterm labour adds to it. On DOL 2 he looks well, but signs in newborns are often subtle and the work-up and antibiotic decision are not written.",
      ddx: [],
      check: [
        "Record the duration of rupture, maternal fever, urinary infection and any antenatal antibiotics.",
        "If risk factors are present, give empiric ampicillin and gentamicin and stop at 48-72 hours if he stays well and the work-up is normal (FBC, CRP, blood culture where available).",
        "Check maternal HIV, syphilis and hepatitis B results.",
        "Watch temperature, heart rate, respiratory rate, feeding and tone before each discharge decision."
      ],
      refs: [
        { d: "NNCP", t: "Table 10, risk factors and warning signs", p: "53" },
        { d: "NNCP", t: "§2.2 Risk of perinatal infection", p: "9" },
        { d: "ETAT", t: "Antibiotic treatment of newborns at risk", p: "51" }
      ]
    },
    {
      name: "Feeding, weight, temperature and jaundice not recorded",
      status: "active",
      why: "A baby born at 34 weeks must show effective feeding, a steady temperature and acceptable bilirubin before discharge. None of these is in the note.",
      ddx: [],
      check: [
        "Record the feeding method (breast, cup, tube), the volume and tolerance.",
        "Weigh daily; expected loss under 10-12% with return to birth weight by week 2.",
        "Measure axillary temperature (36.5-37.5 °C) and keep him skin to skin or in KMC.",
        "Check bilirubin if visibly jaundiced. Under 35 weeks, phototherapy starts at 250 µmol/L from DOL 2.",
        "Check glucose if risk factors or poor feeding."
      ],
      refs: [
        { d: "NNCP", t: "§5.6 Weight; §4.3 KMC", p: "23" },
        { d: "NNCP", t: "Table 8, phototherapy thresholds", p: "50" },
        { d: "NNCP", t: "§18.1 Discharge criteria", p: "82" }
      ]
    },
    {
      name: "Mother on levetiracetam (epilepsy)",
      status: "watch",
      why: "Maternal anti-seizure treatment can affect a newborn through the placenta and breast milk. The protocols cover neonatal seizures but not this exposure, so the team needs a local decision.",
      ddx: [],
      check: [
        "Record the maternal dose and whether she plans to breastfeed.",
        "Observe for sedation, poor suck, jitteriness or seizures; the note records normal reflexes and a normal fontanelle.",
        "Ask pharmacy or the neurologist about breastfeeding advice and follow-up. (General practice)"
      ],
      refs: [
        { d: "GEN", t: "Maternal anti-seizure drug exposure" }
      ]
    }
  ],

  compare: [
    {
      topic: "Respiratory status before discharge", verdict: "gap",
      protocol: "No respiratory distress; SpO₂ above 90% on room air. On oxygen, keep SpO₂ at 90-95%.",
      current: "SpO₂ 100% on oxygen; no distress; clear lungs.",
      suggest: "Not met as written. Wean to room air, record the saturation in air, and explain why oxygen was needed.",
      refs: [{ d: "NNCP", t: "§18.1", p: "82" }, { d: "NNCP", t: "§7.4", p: "34" }]
    },
    {
      topic: "Feeding and weight", verdict: "check",
      protocol: "No IV fluids; mature feeding skills; weight gain of at least 20 g/kg/day for 3 consecutive days; mother confident to feed.",
      current: "Nothing recorded.",
      suggest: "Record the feeding method and weights. Discharge on DOL 2 would not usually show 3 days of weight gain; confirm the criterion is met or document the senior decision.",
      refs: [{ d: "NNCP", t: "§18.1", p: "82" }]
    },
    {
      topic: "Temperature", verdict: "check",
      protocol: "Axillary temperature 36.5-37.5 °C without incubator or radiant heater for at least 3 days.",
      current: "Not recorded.",
      suggest: "Record temperature and heating source. Continue KMC.",
      refs: [{ d: "NNCP", t: "§18.1", p: "82" }, { d: "NNCP", t: "§4.3", p: "15" }]
    },
    {
      topic: "Sepsis risk after PPROM", verdict: "check",
      protocol: "Rupture over 18 hours is a risk factor: empiric ampicillin and gentamicin for 48-72 hours, stopped if the baby stays well and the work-up is normal. A well preterm baby with no risk factors needs no routine antibiotics.",
      current: "PPROM noted; no duration, work-up or antibiotic recorded. Baby well.",
      suggest: "Record the duration of rupture and the decision (treat or observe), with the reason.",
      refs: [{ d: "ETAT", t: "Antibiotic treatment of newborns at risk", p: "51" }, { d: "NNCP", t: "Table 10", p: "53" }]
    },
    {
      topic: "Jaundice and glucose", verdict: "check",
      protocol: "Under 35 weeks, DOL 2 or later: start phototherapy at 250 µmol/L. Discharge requires no danger signs including jaundice and vomiting.",
      current: "Not recorded.",
      suggest: "Examine for jaundice and measure bilirubin if visible. Record a glucose.",
      refs: [{ d: "NNCP", t: "Table 8", p: "50" }, { d: "NNCP", t: "§18.2", p: "82" }]
    },
    {
      topic: "Follow-up after discharge", verdict: "check",
      protocol: "Review at 1 week for preterm babies, especially those born under 35 weeks, and for LBW under 2 kg. Immunisation follow-up plan and caregiver education before discharge.",
      current: "'Plan: discharge'; no follow-up written.",
      suggest: "Write the 1-week review and the immunisation plan, and teach warning signs, KMC and feeding before he goes.",
      refs: [{ d: "NNCP", t: "§18.3-18.4", p: "83-84" }]
    },
    {
      topic: "Maternal levetiracetam", verdict: "outside",
      protocol: "The supplied protocols give no guidance on newborn exposure to maternal anti-seizure drugs.",
      current: "Mentioned in the history only.",
      suggest: "Ask pharmacy or the neurologist and write the feeding advice in the notes.",
      refs: [{ d: "GEN", t: "Maternal anti-seizure drug exposure" }]
    }
  ],

  actions: {
    today: [
      { t: "Clarify the oxygen: method, FiO₂, reason, and a room-air SpO₂. Hold discharge until he is off oxygen." },
      { t: "Record the duration of membrane rupture, maternal fever and the antibiotic decision." },
      { t: "Record feeding method, weight, temperature, bilirubin (if jaundiced) and glucose." },
      { t: "Confirm the day of life and the date of discharge in the note." }
    ],
    week: [
      { t: "Review at 1 week at the hospital or health centre, with weight check.", refs: [{ d: "NNCP", t: "§18.4", p: "84" }] },
      { t: "Arrange immunisation follow-up and agree breastfeeding advice with pharmacy or neurology." }
    ],
    discharge: [
      { t: "No IV fluids; mature feeding skills; weight gain of at least 20 g/kg/day for 3 consecutive days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "No respiratory distress, SpO₂ above 90% in air, axillary temperature 36.5-37.5 °C without a heat source for 3 days.", refs: [{ d: "NNCP", t: "§18.1", p: "82" }] },
      { t: "No danger signs (fever, jaundice, vomiting, distension); passing urine and stool.", refs: [{ d: "NNCP", t: "§18.2", p: "82" }] },
      { t: "Caregiver taught warning signs, KMC, feeding and medicines; full examination and discharge form completed.", refs: [{ d: "NNCP", t: "§18.3", p: "83-84" }] }
    ]
  },

  teaching: [
    "**A discharge plan needs its own evidence.** 'Improved, plan discharge' is not enough: feeding, weight, temperature and oxygen status each need a recorded value.",
    "**Oxygen on the chart is a flag, not a detail.** Any oxygen in a baby planned for discharge needs a reason and a room-air check.",
    "**PPROM starts a clock.** Rupture over 18 hours makes antibiotics and observation a decision to document, even in a well baby.",
    "**Under 35 weeks changes the thresholds.** Phototherapy at 250 µmol/L from DOL 2, and a 1-week review, both follow from the gestation."
  ]
};
