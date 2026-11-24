const fs = require('fs');
const data = JSON.parse(fs.readFileSync('scratch/master_155_flowcharts.json', 'utf8'));

const updates = {
  "cyberknife-understanding-precision-radiation-treatment": {
    takeaway: "Robotic sub-millimeter precision tracks tumor motion in real time, delivering high ablative radiation doses without rigid invasive frames.",
    statusMap: ["3D volumetric target contouring", "Robotic real-time respiratory tracking", "Sub-millimeter non-coplanar pencil beams", "Outpatient session with immediate return home"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "car-t-cell-therapy-how-does-the-treatment-work": {
    takeaway: "Reprogramming autologous T-cells with synthetic chimeric antigen receptors directs the immune system to recognize and eradicate refractory hematologic malignancies.",
    statusMap: ["Mononuclear cell apheresis harvest", "Viral vector genetic reprogramming", "Ex-vivo CAR-T cellular expansion", "Targeted cytotoxicity and tumor clearance"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "what-happens-during-car-t-cell-treatment": {
    takeaway: "Comprehensive pre-infusion conditioning and proactive cytokine release syndrome monitoring safeguard patient recovery following cell therapy.",
    statusMap: ["Baseline staging & apheresis collection", "Lymphodepleting chemotherapy conditioning", "Direct intravenous CAR-T cell infusion", "Inpatient neuro & cytokine surveillance"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "epilepsy-causes-symptoms-and-treatment": {
    takeaway: "Immediate calm positioning and airway protection during an acute seizure prevent secondary head trauma and aspiration.",
    statusMap: ["Keep patient safe from sharp objects", "Turn gently onto side in recovery position", "Do not restrain limbs or insert oral objects", "Call emergency services if seizure >5 mins"],
    statusTypes: ["warning", "success", "alert", "danger"]
  },
  "what-is-deep-brain-stimulation-dbs": {
    takeaway: "High-frequency chronic stimulation of the subthalamic nucleus interrupts aberrant neural oscillatory loops, relieving Parkinsonian tremor and rigidity.",
    statusMap: ["MRI target localization & micro-electrode mapping", "Subthalamic nucleus quadripolar lead placement", "Subclavicular neurostimulator IPG tunneling", "Tailored outpatient impulse programming"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "craniotomy-why-is-brain-surgery-performed": {
    takeaway: "Microsurgical craniotomy provides direct optical access for lesion resection, vascular clipping, or decompression while preserving eloquent cortex.",
    statusMap: ["Neuro-navigation stealth trajectory planning", "Precision bone flap osteotomy elevation", "Microsurgical resection under operative microscope", "Rigid titanium cranial plate fixation"],
    statusTypes: ["info", "warning", "alert", "success"]
  },
  "understanding-stroke-and-its-early-warning-signs": {
    takeaway: "Recognizing BE FAST symptoms and arriving at a stroke center within 4.5 hours enables life-saving intravenous thrombolysis and mechanical thrombectomy.",
    statusMap: ["Sudden loss of balance or unilateral weakness", "Acute diplopia, visual loss, or facial droop", "Unilateral arm drift or severe speech slurring", "Emergency 108 dispatch — time is brain"],
    statusTypes: ["warning", "alert", "danger", "danger"]
  },
  "recovery-and-rehabilitation-after-a-neurological-condition": {
    takeaway: "Early multidisciplinary neuro-rehabilitation leverages neuroplasticity to restore functional motor independence and cognitive function.",
    statusMap: ["Acute neuro-ICU bed mobilization", "High-intensity inpatient motor re-education", "Outpatient gait & speech language therapy", "Independent community and vocational integration"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "when-do-you-need-a-knee-replacement": {
    takeaway: "Total knee arthroplasty is indicated when advanced cartilage eburnation and nocturnal pain fail conservative non-operative measures.",
    statusMap: ["Weight-bearing bilateral knee X-rays", "Physiotherapy, weight loss & unloader bracing", "Intra-articular steroid or viscosupplementation", "Definitive total knee replacement surgery"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "acl-injury-symptoms-diagnosis-and-treatment": {
    takeaway: "Immediate RICE therapy and high-field MRI assessment confirm ligament rupture, determining non-operative versus arthroscopic surgical pathways.",
    statusMap: ["Rest knee and avoid weight-bearing", "Apply ice packs 20 minutes every 2 hours", "Compress with elastic bandage to limit effusion", "Elevate limb above heart level"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "acl-reconstruction-what-happens-during-surgery": {
    takeaway: "Phased post-operative rehabilitation guides graft remodeling, progressive quadriceps hypertrophy, and safe return to pivoting sports.",
    statusMap: ["Full passive knee extension & effusion control", "Normal gait mechanics & quad activation", "Jogging, neuromuscular agility & plyometrics", "Functional return-to-sport testing passed"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "understanding-osteoarthritis": {
    takeaway: "Stepwise osteoarthritis management progresses from joint offloading and low-impact conditioning to joint-sparing injections and joint replacement.",
    statusMap: ["Physical activity & quadriceps strengthening", "Paracetamol & topical NSAID analgesia", "Ultrasound-guided intra-articular injection", "Joint replacement when severe mobility loss occurs"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "joint-replacement-what-happens-before-and-after-surgery": {
    takeaway: "Preoperative medical optimization combined with day-zero mobilization minimizes surgical risk and accelerates discharge home.",
    statusMap: ["Pre-anesthetic evaluation & bone templating", "Precision robotic-assisted joint replacement", "Same-day standing & guided corridor walking", "Home exercise regimen & surgical follow-up"],
    statusTypes: ["info", "warning", "success", "success"]
  },
  "physiotherapy-after-joint-replacement-why-is-it-important": {
    takeaway: "Dedicated daily physiotherapy prevents joint arthrofibrosis, rebuilds muscular stabilizing power, and guarantees full long-term implant performance.",
    statusMap: ["In-bed ankle pumps & quad isometric sets", "Independent transfer & stair climbing mastery", "Progression to single crutch or unassisted gait", "Full independent recreational mobility restored"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "minimally-invasive-spine-surgery-explained": {
    takeaway: "Tubular muscle-dilating retractors protect paraspinal musculature, reducing post-operative pain, blood loss, and recovery time.",
    statusMap: ["Targeted fluoroscopic incision localization", "Serial tubular muscle-splitting dilators", "Microsurgical decompression under high magnification", "Band-aid dressing with same-day walking"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "spine-decompression-surgery-explained": {
    takeaway: "Surgical resection of hypertrophic ligamentum flavum and osteophytes decompresses the central thecal sac and exit nerve roots.",
    statusMap: ["Preoperative MRI localization of stenosis", "Selective laminotomy & facet undercutting", "Hypertrophied ligamentum flavum excision", "Thecal sac and nerve roots fully mobilized"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "recovery-after-spine-surgery-what-should-patients-expect": {
    takeaway: "Observing spine precautions with log-roll turning in the initial weeks protects bone healing and promotes smooth functional recovery.",
    statusMap: ["Day 1: Assisted walking & log-rolling technique", "Weeks 2-6: Walking program, avoid BLT (bending, lifting, twisting)", "Weeks 6-12: Core stabilization physiotherapy", "After 3 months: Unrestricted routine daily activities"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "hair-transplant-procedure-explained": {
    takeaway: "Meticulous single-follicle micro-punch extraction followed by natural angulation graft seating ensures maximum yield and natural hairline aesthetics.",
    statusMap: ["Hairline design & local ring anesthesia", "0.8mm micro-punch follicular unit extraction", "Chilled holding solution sorting & counting", "High-density sapphire blade slit implantation"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "recovery-after-hair-transplantation": {
    takeaway: "Gentle baby-shampoo cup washes in the first 10 days prevent graft dislodgement while donor punch sites heal completely.",
    statusMap: ["Days 1-3: Donor bandaging & saline spray on grafts", "Days 4-7: Gentle cup-rinsing wash without rubbing", "Days 8-10: Scabs soften and naturally wash away", "Day 14: Grafts fully secured; normal washing resumes"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "what-to-expect-after-a-hair-transplant": {
    takeaway: "Telogen effluvium shedding in week 3 is completely physiological; vigorous anagen growth reliably emerges by month 4 to achieve peak density at month 12.",
    statusMap: ["Weeks 2-4: Shock loss (shedding of transplanted hair shafts)", "Months 2-3: Dormant follicle phase below skin", "Months 4-6: Fine new hairs emerge through scalp", "Months 9-12: Full natural density, thickness, and coverage"],
    statusTypes: ["warning", "info", "info", "success"]
  },
  "gastric-sleeve-surgery-explained": {
    takeaway: "Vertical sleeve resection permanently restricts stomach volume to 100ml while removing the fundal ghrelin hunger hormone center.",
    statusMap: ["Laparoscopic access & greater curve mobilization", "36-Fr bougie calibrates lesser curvature channel", "Linear stapler transects lateral 80% stomach", "Intact 100ml tubular sleeve with appetite suppression"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "gastric-bypass-surgery-explained": {
    takeaway: "Roux-en-Y gastric bypass creates a 30ml proximal gastric pouch connected to the jejunum, producing powerful metabolic and malabsorptive weight loss.",
    statusMap: ["Small 30ml proximal gastric pouch created", "Roux jejunal limb measured and brought up", "Gastrojejunostomy anastomosis completed", "Biliopancreatic limb joined for digestive enzyme transit"],
    statusTypes: ["info", "warning", "warning", "success"]
  },
  "preparing-for-weight-loss-surgery": {
    takeaway: "A structured 2-week liver-shrinking low-carbohydrate diet reduces left hepatic lobe volume, making laparoscopic visualization safer.",
    statusMap: ["Multidisciplinary bariatric team clearance", "2-week very low-calorie liver shrinking diet", "Pre-admission cardiopulmonary testing", "Overnight fasting and morning surgical check-in"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "recovery-after-bariatric-surgery": {
    takeaway: "Early mobilization on the evening of surgery prevents deep vein thrombosis while strict fluid sips safeguard gastrointestinal staple lines.",
    statusMap: ["Day of surgery: Corridor walking & incentive spirometry", "Day 1: Clear liquids 30ml every 15 minutes", "Weeks 1-2: Protein shakes & hydration goal >1.5L", "Month 1 onwards: Transition to soft puréed nutrition"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "diet-after-bariatric-surgery": {
    takeaway: "Graduated post-bariatric dietary progression protects stomach healing before advancing to nutrient-dense whole foods.",
    statusMap: ["Weeks 1-2: Clear liquid and strained protein fluids", "Weeks 3-4: Smooth puréed high-protein foods", "Month 2: Soft solid foods, chewing thoroughly", "Month 3+: Balanced long-term high-protein solid diet"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "what-is-ivf-and-how-does-it-work": {
    takeaway: "In-vitro fertilization overcomes tubal, male, and ovulatory barriers through controlled laboratory fertilization and blastocyst selection.",
    statusMap: ["Daily gonadotropin ovarian stimulation", "Ultrasound-guided transvaginal oocyte retrieval", "ICSI micro-injection or standard IVF insemination", "Day 5 blastocyst ultrasound-guided embryo transfer"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "step-by-step-ivf-treatment-process": {
    takeaway: "Close ultrasound and hormonal monitoring synchronizes follicular maturity with the final hCG/GnRH trigger injection.",
    statusMap: ["Baseline hormonal profile & antral follicle count", "Controlled stimulation injections for 10-12 days", "36-hour timed trigger injection for final maturation", "Oocyte retrieval followed by embryo culture"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "ivf-versus-iui": {
    takeaway: "Intrauterine insemination concentrates motile sperm and delivers them directly into the uterine cavity during natural or mildly stimulated ovulation.",
    statusMap: ["Follicular development tracked by serial ultrasound", "Ovulation triggered when dominant follicle reaches 18mm", "Sperm sample density gradient washing & concentration", "Catheter placement of motile sperm into uterine fundus"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "understanding-egg-retrieval": {
    takeaway: "Transvaginal ultrasound-guided aspiration retrieves mature oocytes under light intravenous sedation in under 20 minutes.",
    statusMap: ["Fasting arrival 35 hours post trigger shot", "Intravenous conscious sedation administered", "Ultrasound-guided needle aspirates follicular fluid", "Embryology lab confirms mature oocytes retrieved"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "embryo-transfer-explained": {
    takeaway: "Catheter placement of a high-grade blastocyst into the vascular endometrial receptive zone is painless and requires no anesthesia.",
    statusMap: ["Embryologist verifies top-grade blastocyst", "Abdominal ultrasound ensures full bladder visualization", "Soft transfer catheter loaded and passed through cervix", "Blastocyst gently deposited 1.5cm from uterine fundus"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "autologous-versus-allogeneic-transplant": {
    takeaway: "Autologous transplantation uses the patient's own cryopreserved stem cells to rescue bone marrow following high-dose myeloablative chemotherapy.",
    statusMap: ["G-CSF mobilization & peripheral apheresis collection", "Cryopreservation at -196°C in liquid nitrogen", "High-dose conditioning chemotherapy clears tumor", "Thawed stem cell re-infusion rescues hematopoiesis"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "understanding-stem-cell-transplantation": {
    takeaway: "Continuous-flow apheresis centrifuges peripheral blood to harvest CD34+ hematopoietic stem cells while returning red cells and plasma to the patient.",
    statusMap: ["Daily G-CSF injections push stem cells into blood", "Bilateral antecubital vein apheresis machine circuit", "Laser optical sensor harvests buffy coat stem cells", "Laboratory validates CD34+ cell target count (>2x10^6/kg)"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "finding-a-suitable-bone-marrow-donor": {
    takeaway: "High-resolution 10/10 HLA matching across HLA-A, B, C, DRB1, and DQB1 minimizes graft rejection and graft-versus-host disease.",
    statusMap: ["Patient HLA molecular typing across 10 loci", "Sibling typing (25% chance of identical 10/10 match)", "Haploidentical 5/10 match testing (parent/child)", "International unrelated donor registry query (DKMS/BeTheMatch)"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "what-happens-during-transplantation": {
    takeaway: "Conditioning chemotherapy prepares the marrow niche, followed by stem cell infusion and critical supportive care until white counts engraft.",
    statusMap: ["Days -7 to -1: Conditioning chemo & protective isolation", "Day 0: Stem cell infusion through central venous line", "Days +1 to +14: Aplastic phase with broad-spectrum support", "Days +14 to +21: Absolute neutrophil count >500 confirms engraftment"],
    statusTypes: ["warning", "info", "alert", "success"]
  },
  "recovery-after-bone-marrow-transplantation": {
    takeaway: "Close outpatient monitoring in the first 100 days detects early infections or graft-versus-host disease while donor immunity matures.",
    statusMap: ["Days +14 to +30: Discharge home; twice-weekly lab checks", "Day +100: Bone marrow biopsy confirms donor chimerism", "Months 6-12: Immunosuppression taper & T-cell maturation", "Year 1+: Childhood immunization schedule re-administration"],
    statusTypes: ["info", "warning", "info", "success"]
  },
  "understanding-graft-versus-host-disease": {
    takeaway: "Prophylactic calcineurin inhibitors and early corticosteroid therapy control donor T-cell alloreactivity against recipient tissue.",
    statusMap: ["Donor T-cells recognize recipient minor histocompatibility antigens", "Cytokine cascade triggers inflammatory response", "Maculopapular rash, elevated bilirubin, or diarrhea appear", "Prompt systemic corticosteroid therapy restores tolerance"],
    statusTypes: ["info", "warning", "danger", "success"]
  },
  "how-is-kidney-donor-compatibility-assessed": {
    takeaway: "ABO blood typing, HLA crossmatching, and donor CT angiography guarantee immunological safety and excellent graft survival.",
    statusMap: ["ABO blood grouping & basic serology match", "HLA molecular typing & Luminex antibody screen", "Flow cytometry crossmatch confirms zero pre-formed antibodies", "3D renal CT angiogram assesses vascular anatomy"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "preparing-for-kidney-transplantation": {
    takeaway: "Rigorous clinical, cardiac, and state authorization committee clearance ensures safety for both recipient and living kidney donor.",
    statusMap: ["Cardiopulmonary stress testing & infection clearance", "Living donor voluntary counseling & kidney health check", "Statutory authorization committee legal clearance", "Pre-transplant admission & final crossmatch re-check"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "what-happens-during-kidney-transplant-surgery": {
    takeaway: "Laparoscopic donor nephrectomy followed by vascular anastomosis in the recipient extraperitoneal iliac fossa restores immediate urine output.",
    statusMap: ["Donor keyhole laparoscopic nephrectomy (3-4 hours)", "Cold preservation flush with Custodiol solution", "Recipient iliac artery & vein vascular anastomoses", "Immediate reperfusion with brisk intraoperative urine production"],
    statusTypes: ["info", "info", "warning", "success"]
  },
  "recovery-after-kidney-transplantation": {
    takeaway: "Strict compliance with immunosuppressive medications and hydration protects the new allograft and prevents rejection episodes.",
    statusMap: ["Days 1-3: Surgical ICU fluid balance & daily creatinine", "Days 4-7: Ward mobilization & immunosuppressive education", "Weeks 2-6: Outpatient labs twice weekly & stent removal", "Month 3+: Normal diet, work resumption & stable renal function"],
    statusTypes: ["info", "info", "warning", "success"]
  }
};

let updatedCount = 0;
for (const [slug, upd] of Object.entries(updates)) {
  if (data[slug]) {
    data[slug].takeaway = upd.takeaway;
    data[slug].steps.forEach((s, idx) => {
      s.status = upd.statusMap[idx] || s.status;
      s.statusType = upd.statusTypes[idx] || s.statusType;
    });
    updatedCount++;
  }
}

console.log(`Updated ${updatedCount} articles with authentic clinical status & takeaways!`);
fs.writeFileSync('scratch/master_155_flowcharts.json', JSON.stringify(data, null, 2), 'utf8');
