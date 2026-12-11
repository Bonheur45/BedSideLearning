/* Learn BedSide review: Neonatology, Bed 7. Text supports **bold**. */
window.BEDSIDE = window.BEDSIDE || {};
(function(){
function N(t,p){return {d:"NNCP",t:t,p:p};}
var G={d:"GEN"};
window.BEDSIDE["neo-7"] = {
title:"Preterm girl, DOL 41, BW 1.435 kg",
basedOn:"Ward note (Dr Shofel and team), latest dated weight 7/12/2026, labs 8/12/2026",
reviewed:"11 Dec 2026",
summary:"Preterm VLBW girl born by emergency caesarean for pre-eclampsia with severe features. Listed: RDS, resolved breastfeeding jaundice, possible GERD, anaemia of prematurity. Now stable on room air with fortified EBM and KMC. The bed is tagged **discharged**. The main concern is growth: only **80 g above birth weight at 41 days**.",
findings:[
{t:"Growth failure.",d:"1.435 to 1.515 kg in about 6 weeks; protocol expects 15-20 g/kg/day after regaining birth weight."},
{t:"Calorie figure does not match.",d:"The stated volume at 0.8 kcal/mL gives about 160 kcal/kg/day, not 147."},
{t:"Anaemia is not shown by the latest Hb",d:"(13.8 g/dL)."},
{t:"Discharge status conflicts with the note,",d:"which still reads as an inpatient plan."}],
confirm:[
{q:"Has she actually been discharged, and on what daily weights?",why:"Discharge needs at least 20 g/kg/day (about 30 g/day) for 3 consecutive days."},
{q:"Are the weights correct, and when was 1.455 kg taken?",why:"Re-weigh on the same scale and plot every weight since birth."},
{q:"Gestation: is '33w7d' 34+0 or 33+?",why:"It changes the corrected age and growth centile."},
{q:"How is fortifier measured: 1.6 mL per feed or per 30 mL?",why:"For 0.8 kcal/mL, Appendix 8 gives 1.6 mL per 30 mL, so about **2 mL per 38 mL feed**."},
{q:"Fercefol: how much elemental iron per mL?",why:"The iron dose per kg cannot be calculated without it."},
{q:"Not recorded: caffeine stop date, transfusion, ROP screen, vaccines, HIV exposure, head circumference, length.",why:"Needed to judge discharge readiness."}],
numbers:[
{label:"Corrected age",value:"about 39-40 weeks",note:"Estimate; depends on true gestation."},
{label:"Net gain since birth",value:"80 g (5.6%)",note:"Birth weight should be regained by week 2."},
{label:"Feeds",value:"38 mL q3h = 304 mL/day = 201 mL/kg/day",note:"At the top of the 180-200 range for poor gain."},
{label:"Energy",value:"about 160 kcal/kg/day at 0.8 kcal/mL",note:"147 would correspond to about 0.73 kcal/mL."},
{label:"Target gain",value:"23-30 g/day",note:"15-20 g/kg/day at 1.515 kg."},
{label:"Iron needed",value:"3 mg/day (2 mg/kg) to 6 mg/day (4 mg/kg)",note:"Elemental iron."},
{label:"Hb",value:"18.8 (31/10), 13.8 g/dL (8/12)"},
{label:"Creatinine",value:"78.3, then 43.9",note:"Falling."}],
problems:[
{name:"Poor weight gain",status:"active",why:"Intake on paper is high, so first check what she really receives, then look for losses or higher demand.",
ddx:[
{dx:"Intake lower than charted",for:"Calorie figures disagree; fortifier measure unclear.",against:"38 mL q3h is prescribed."},
{dx:"Losses from reflux",for:"GERD queried; large feed volume.",against:"No vomiting or new complaint recorded."},
{dx:"Hidden illness (infection, anaemia, cold stress, cardiac, metabolic)",for:"Growth is far below target.",against:"Normal exam and temperature, CRP 0.3, Hb 13.8."},
{dx:"Measurement error",for:"Only two current weights recorded.",against:"Both are close to birth weight."}],
check:["Watch and record a full feed: volume taken, spills, method.","Daily weight; weekly length and head circumference on a preterm chart.","Consider glucose, urinalysis and culture, blood gas, phosphate, stool review."],
refs:[N("5.6 Weight gain","23-24"),G]},
{name:"Possible GERD",status:"watch",why:"Listed with question marks and no symptoms described. Reflux is common in preterm babies and is often managed without drugs.",
check:["Record vomiting, choking, desaturation or apnoea with feeds.","Hold upright after feeds; sleep flat on the back.","Red flags: bilious or projectile vomiting, distension, blood in stool."],refs:[N("18.3 Sleeping position","83-84"),G]},
{name:"Anaemia of prematurity (as listed)",status:"watch",why:"Hb 13.8 is above the usual preterm nadir of 8-10 g/dL. No transfusion indication. Continue iron; revisit the label unless there is other evidence.",
check:["Repeat Hb and reticulocytes if pale, tachycardic or still not growing.","Ask about a transfusion that could mask a low Hb."],refs:[N("11.1 Anaemia","60-61")]},
{name:"RDS and prematurity",status:"resolved",why:"SpO₂ 96% on room air, RR 48, no distress. The note still lists RDS; mark it resolved if the team agrees.",check:["Confirm no apnoea for 5-7 days off caffeine."],refs:[N("18.1 Discharge criteria","82")]},
{name:"Breastfeeding jaundice",status:"resolved",why:"Recorded as resolved. No bilirubin values are in the note.",check:["Check for jaundice at follow-up."]}],
compare:[
{topic:"Growth",verdict:"gap",protocol:"Preterm gain 15-20 g/kg/day.",current:"1.515 kg at DOL 41.",suggest:"Treat as the main active problem and get a senior or nutrition review.",refs:[N("Table 6","24")]},
{topic:"Feed volume",verdict:"aligned",protocol:"For poor gain, up to 180-200 mL/kg/day, at least 8 feeds.",current:"201 mL/kg/day, 8 feeds.",suggest:"No further volume without checking tolerance.",refs:[N("5.6","24")]},
{topic:"Fortification",verdict:"check",protocol:"0.8 kcal/mL needs 0.052 mL formula powder per mL EBM.",current:"'1.6 mL', stated 147 kcal/kg/day.",suggest:"Write it as mL per 38 mL feed (about 2 mL). Escalate calories only after delivery is verified; higher strengths are exceptional.",refs:[N("Appendix 8","95")]},
{topic:"Iron",verdict:"check",protocol:"4 mg/kg/day for breast-milk-fed preterms; discharge section allows 2 mg/kg/day if not anaemic.",current:"Fercefol 0.8 mL daily.",suggest:"Convert to mg/kg of elemental iron and adjust with weight.",refs:[N("5.6 Iron","25"),N("Discharge medicines","84")]},
{topic:"Vitamin D",verdict:"check",protocol:"At least 400 IU/day; 400 IU/day at discharge.",current:"800 IU plus multivitamin 1 mL (may add more). Ca 2.79.",suggest:"Count total vitamin D, repeat calcium with phosphate, and consider 400 IU if no reason for 800.",refs:[N("5.6 Vitamin D","25"),N("Discharge medicines","84"),G]},
{topic:"KMC",verdict:"check",protocol:"Success means normal temperature and gain above 15 g/kg/day. Continue at home until 2.5 kg.",current:"KMC; T 36.8.",suggest:"Temperature is met, growth is not.",refs:[N("4.3 KMC","16-17")]},
{topic:"Discharge",verdict:"gap",protocol:"20 g/kg/day for 3 days; consider stopping fortification 3 days before discharge.",current:"Tagged discharged; plan continues fortification; gain not shown.",suggest:"Verify status. If she is home, arrange early recall for weight and feeding.",refs:[N("18.1","82"),N("Stopping enhanced feeds","25")]}],
actions:{
today:[{t:"Confirm discharge status; if home, **contact the family for early review**.",refs:[G]},{t:"Re-weigh, plot growth, verify feed and fortifier preparation.",refs:[N("5.6","23-24")]},{t:"Calculate iron and total vitamin D doses.",refs:[N("5.6","25")]}],
week:[{t:"Daily weights; investigate if gain stays below 15 g/kg/day.",refs:[N("Table 6","24")]},{t:"Repeat calcium with phosphate.",refs:[G]}],
discharge:[{t:"Meets feeding, weight, temperature and breathing criteria.",refs:[N("18.1","82")]},{t:"ROP screening done or booked; immunisation plan (check which doses are due at about 6 weeks).",refs:[N("18.2","82-83"),G]},{t:"Teach danger signs, medicines, KMC and feeding; follow-up in 1 week.",refs:[N("18.3-18.4","83-84")]}]},
teaching:["A stable-looking baby can still have serious growth failure: read the weight trend.","Recalculate mL/kg and kcal/kg yourself.","Check each problem-list label against current data."]
};
})();
