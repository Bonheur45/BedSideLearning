/* Learn BedSide review: Neonatology, Bed 9. Text supports **bold**. */
window.BEDSIDE = window.BEDSIDE || {};
(function(){
function N(t,p){return {d:"NNCP",t:t,p:p};}
var G={d:"GEN"};
window.BEDSIDE["neo-9"] = {
title:"Extremely preterm boy, born 26+3, BW 0.84 kg, DOL 74",
basedOn:"NICU note (Dr Agaba and team), latest dated weight 7/12/2026, Hb 8/12",
reviewed:"11 Dec 2026",
summary:"Extremely low birth weight boy after 4 days of PPROM, antenatal dexamethasone given. Problems: IVH, possible ROP awaiting review at Kabgayi, low sodium and potassium, anaemia of prematurity (transfused 1/12), resolved infection. On room air (SpO₂ 93%), feeding fortified EBM.",
findings:[
{t:"ROP review on 30/12 looks late",d:"for a baby born at 26 weeks who is already DOL 74."},
{t:"Ages do not agree.",d:"26+3 plus 74 days is about 37+0, not 34+4."},
{t:"Growth is below target",d:"and the last weight fell."},
{t:"IVH grade is unclear (II or 3),",d:"with no ultrasound date or head circumference."},
{t:"Salt is given as a 'pinch',",d:"which is not a measurable dose."}],
confirm:[
{q:"Has any eye examination been done? What does 'ROP(?)' mean?",why:"If none, ask a senior about an **earlier appointment than 30/12**."},
{q:"True DOL, gestation and corrected age?",why:"This affects ROP timing, caffeine, growth charts and vaccines."},
{q:"IVH grade now, date of last cranial ultrasound, head circumference trend?",why:"Grade 3 needs watching for ventricular dilatation."},
{q:"Dates of Na 133 and K 2.9, and any repeat?",why:"Salt and KCl cannot be judged without a current result."},
{q:"Is 3/12 weight (1.17 kg) correct?",why:"It jumps 150 g in 2 days, then falls 65 g."},
{q:"Fercefol elemental iron per mL? Caffeine stop date? KMC or incubator?",why:"None is recorded."}],
numbers:[
{label:"Net gain since birth",value:"265 g (0.84 to 1.105 kg)"},
{label:"Gain 23/11 to 7/12",value:"about 12 g/kg/day",note:"175 g in 14 days. Target 15-20."},
{label:"Feeds",value:"27 mL q3h = 216 mL/day = 195 mL/kg/day"},
{label:"Energy",value:"about 156 kcal/kg/day"},
{label:"Fortifier",value:"1.4 mL per 27 mL = 0.8 kcal/mL",note:"Matches Appendix 8."},
{label:"KCl",value:"2 mEq BID = 3.6 mEq/kg/day"},
{label:"Iron needed",value:"about 2.2-4.4 mg/day",note:"2-4 mg/kg elemental iron."},
{label:"Hb",value:"10.4 g/dL (8/12), after transfusion 1/12"}],
problems:[
{name:"Possible ROP",status:"active",why:"Very high risk: born at 26 weeks and ELBW. Delayed screening can cost sight. Usual practice is a first examination by about 31 weeks corrected age for this gestation.",
check:["Find any previous eye report.","Discuss bringing the Kabgayi visit forward and arrange transport.","Keep saturation targets if oxygen is restarted (90-95%)."],refs:[N("Oxygen targets","7"),N("18.2 ROP screening","82-83"),G]},
{name:"IVH grade II or III",status:"active",why:"Fontanelle is soft and he is alert, but progressive dilatation can be silent at first.",
check:["Repeat cranial ultrasound.","Head circumference at least weekly (expected 0.5-1 cm/week).","Watch for bulging fontanelle, apnoea, seizures."],refs:[N("Table 6","24"),G]},
{name:"Poor growth",status:"active",why:"High volume and energy on paper, still below target.",
ddx:[
{dx:"Sodium depletion",for:"Na 133; preterm kidneys lose sodium.",against:"Salt already added."},
{dx:"Anaemia",for:"Needed transfusion.",against:"Hb 10.4, HR 148."},
{dx:"Infection recurring",for:"Previous infection.",against:"Afebrile, soft abdomen, no new issue."},
{dx:"Cold stress or feed not delivered",for:"1.1 kg; thermal care not recorded.",against:"T 36.8."}],
check:["Daily weight on one scale; verify feed preparation.","Plot weight, length and head circumference."],refs:[N("5.6","23-24"),G]},
{name:"Hyponatraemia and hypokalaemia",status:"active",why:"K 2.9 can cause ileus and arrhythmia. The supplied protocol was not found to give neonatal replacement doses.",
check:["Repeat Na, K, Cl, creatinine, magnesium and blood gas.","Prescribe sodium as a measured dose in mEq/kg/day."],refs:[G]},
{name:"Anaemia of prematurity",status:"watch",why:"No transfusion threshold is met on room air: below 7.5 g/dL after week 2, or below 8 with symptoms.",check:["Continue iron; repeat Hb and reticulocytes."],refs:[N("11.1 and Table 14","60-61")]},
{name:"Neonatal infection",status:"resolved",why:"Recorded as resolved.",check:["Reassess if apnoea, temperature change or feed intolerance."]}],
compare:[
{topic:"Eye screening",verdict:"check",protocol:"ROP screening done or booked, with follow-up. The timing used here is general practice.",current:"Kabgayi 30/12.",suggest:"Request an earlier date if never examined.",refs:[N("18.2","82-83"),G]},
{topic:"Cranial ultrasound",verdict:"gap",protocol:"Screen all born below 32 weeks where possible.",current:"No date or follow-up plan in the note.",suggest:"Record the latest scan and book the next.",refs:[N("18.2","83")]},
{topic:"Feeds",verdict:"aligned",protocol:"180-200 mL/kg/day for poor gain; 0.8 kcal/mL by fortification.",current:"195 mL/kg/day at 0.8 kcal/mL.",suggest:"Keep; watch tolerance.",refs:[N("5.6","24"),N("Appendix 8","95")]},
{topic:"Weight gain",verdict:"gap",protocol:"15-20 g/kg/day.",current:"About 12 g/kg/day.",suggest:"Correct sodium and look for other causes before adding calories.",refs:[N("Table 6","24")]},
{topic:"Temperature care",verdict:"check",protocol:"Stable VLBW babies can have KMC; below 1.25 kg may need incubator support.",current:"T 36.8; method not written.",suggest:"Add incubator/KMC plan.",refs:[N("4.3 KMC","16-17")]},
{topic:"Electrolytes",verdict:"outside",protocol:"No replacement dose found in the supplied neonatal protocol.",current:"Pinch of salt; KCl 2 mEq BID.",suggest:"Measured doses and repeat levels.",refs:[G]},
{topic:"Iron",verdict:"check",protocol:"4 mg/kg/day for breast-milk-fed preterms; 2-4 mg/kg for VLBW.",current:"Fercefol 0.8 mL daily.",suggest:"Convert to mg/kg elemental iron.",refs:[N("5.6","25"),N("Discharge medicines","84")]},
{topic:"Vitamin D",verdict:"aligned",protocol:"At least 400 IU/day.",current:"400 IU plus multivitamin 0.5 mL.",suggest:"Check calcium, phosphate and ALP for bone disease.",refs:[N("5.6","25"),G]}],
actions:{
today:[{t:"**Settle the eye screening history** and appointment date.",refs:[G]},{t:"Repeat electrolytes; write salt as a measured dose.",refs:[G]},{t:"Correct the age; re-weigh and measure head circumference.",refs:[N("5.6","23-24")]}],
week:[{t:"Cranial ultrasound.",refs:[N("18.2","83")]},{t:"Check vaccines due for chronological age; calcium, phosphate, ALP.",refs:[G]}],
discharge:[{t:"Not ready on current growth: needs 20 g/kg/day for 3 days, stable temperature without heaters, no apnoea off caffeine.",refs:[N("18.1","82")]},{t:"Eye and neurodevelopment follow-up, hearing test, family teaching.",refs:[N("18.2-18.4","82-84"),G]}]},
teaching:["Time-critical screening (eyes, head scan) can be missed in a stable baby.","Check that gestation, DOL and corrected age agree.","Every supplement, including salt, needs a measurable dose."]
};
})();
