/**
 * src/data/treatmentCostCatalog.ts
 * Canonical specialty and individual treatment cost catalog for Nuhavi Health.
 *
 * STRICT DATA INTEGRITY:
 * - Every procedure name, USD range, USD average, and specialty note is taken
 *   directly from the Nuhavi Costs PDF without altering or inventing prices.
 * - All narrative descriptions use original, clear Nuhavi wording without
 *   invented statistics, outcome claims, or insurance promises.
 */

export interface TreatmentTypeItem {
  name: string;
  description: string;
}

export interface CostProcedure {
  slug: string;
  procedure: string;
  range: string;
  average: string;
  canonicalSpecialtyId: string;
  whatIs: string;
}

export interface CostSpecialtySection {
  id: string;
  label: string;
  note: string;
  overview: string;
  whatIsGeneral: string;
  treatmentTypes: TreatmentTypeItem[];
  defaultAssessment: string[];
  defaultDrivers: Array<{ title: string; detail: string }>;
  recoveryGuidance: string[];
  procedures: CostProcedure[];
  caseByCase?: boolean;
  defaultVisibleInAll: boolean;
}

export function slugifyProcedure(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const rawSections: Array<{
  id: string;
  label: string;
  note: string;
  overview: string;
  whatIsGeneral: string;
  treatmentTypes: TreatmentTypeItem[];
  defaultAssessment: string[];
  defaultDrivers: Array<{ title: string; detail: string }>;
  recoveryGuidance: string[];
  caseByCase?: boolean;
  defaultVisibleInAll: boolean;
  canonicalTargetId?: string;
  procedures: Array<{ procedure: string; range: string; average: string; whatIs: string }>;
}> = [
    {
      id: 'cancer-care',
      label: 'Cancer care',
      note: 'Surgery figures cover the operation and hospital stay. Chemotherapy, radiotherapy and immunotherapy are priced per plan, so we quote them case by case.',
      overview: 'Surgical oncology pricing in India covers the planned cancer operation, operating theatre, anaesthesia and planned inpatient ward stay. Medical oncology, targeted agents, immunotherapy and radiation courses are quoted individually per protocol.',
      whatIsGeneral: 'Cancer care combines surgical tumour removal, targeted radiation therapy and systemic medicines planned by a multidisciplinary oncology board based on biopsy and imaging findings.',
      treatmentTypes: [
        { name: 'Curative & reconstructive cancer surgery', description: 'Open, laparoscopic or robotic removal of primary tumours with lymph-node assessment and organ-sparing options where clinically feasible.' },
        { name: 'Precision radiosurgery (CyberKnife / IMRT)', description: 'Targeted high-dose radiation beams shaped to the tumour site to limit exposure to nearby healthy tissue.' },
        { name: 'Systemic therapy (chemotherapy, immunotherapy & targeted therapy)', description: 'Cycle-based intravenous or oral medicines selected according to pathology markers and disease stage, quoted per individual plan.' },
        { name: 'Blood cancer regimens', description: 'Combined inpatient systemic protocols for leukaemia, lymphoma and myeloma monitored under specialised haematology-oncology teams.' },
      ],
      defaultAssessment: [
        'Histopathology or biopsy report confirming diagnosis and tumour markers',
        'Recent cross-sectional imaging (CT, MRI or PET-CT scan)',
        'Blood counts, liver and kidney function tests, and cardiac fitness clearance where relevant',
        'Summary of prior surgery, chemotherapy cycles or radiotherapy completed at home',
      ],
      defaultDrivers: [
        { title: 'Tumour site and disease stage', detail: 'Localised tumours typically require shorter theatre and ward stays than multi-organ or reconstructive resections.' },
        { title: 'Surgical technique', detail: 'Open, laparoscopic and robotic-assisted oncology operations carry different theatre and consumable charges.' },
        { title: 'Systemic or radiation cycles', detail: 'Chemotherapy, targeted therapy, immunotherapy and radiotherapy protocols are priced per plan separately from surgical stays.' },
        { title: 'ICU monitoring & room category', detail: 'Post-operative intensive care days and chosen room tier adjust final hospital billing.' },
      ],
      recoveryGuidance: [
        'Post-operative surgical ward and ICU monitoring until vitals, drains and oral intake stabilise.',
        'Final histopathology review in India to confirm whether follow-up chemotherapy or radiation is advised.',
        'Local stay near the hospital for wound inspection and stitch removal before medical fit-to-fly clearance.',
        'Complete discharge summary, pathology slides/reports and follow-up schedule shared in English with your doctor at home.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Breast cancer surgery', range: '2,500–6,500', average: '4,500', whatIs: 'Breast cancer surgery removes cancerous breast tissue through breast-conserving lumpectomy or mastectomy, often alongside sentinel lymph node biopsy or axillary clearance to guide further care.' },
        { procedure: 'Cervical cancer surgery', range: '2,500–6,500', average: '4,500', whatIs: 'Cervical cancer surgery involves removing the cervix and uterus (simple or radical hysterectomy) with pelvic lymph nodes in selected early-stage cases.' },
        { procedure: 'Stomach cancer surgery', range: '2,500–6,500', average: '4,500', whatIs: 'Stomach (gastric) cancer surgery removes part or all of the stomach along with surrounding lymph nodes and reconstructs digestive continuity.' },
        { procedure: 'Head and neck (oral) cancer surgery', range: '3,500–6,500', average: '5,000', whatIs: 'Head and neck cancer surgery removes tumours of the oral cavity, jaw or throat alongside neck lymph nodes, with reconstructive tissue flaps when needed to preserve speech and swallowing.' },
        { procedure: 'Prostate cancer surgery', range: '4,500–6,500', average: '5,500', whatIs: 'Radical prostatectomy removes the prostate gland and nearby tissue using open, laparoscopic or robotic techniques for localised prostate cancer.' },
        { procedure: 'Colon cancer surgery', range: '4,500–8,500', average: '6,500', whatIs: 'Colectomy removes the tumour-bearing segment of the colon and nearby lymph nodes, reconnecting the healthy bowel via laparoscopic or open surgery.' },
        { procedure: 'Rectal cancer surgery', range: '4,500–8,500', average: '6,500', whatIs: 'Rectal cancer surgery resects the diseased portion of the rectum using precise pelvic dissection aimed at disease control and sphincter preservation wherever clinically possible.' },
        { procedure: 'Kidney cancer surgery', range: '5,500–8,500', average: '7,000', whatIs: 'Partial or radical nephrectomy removes either the kidney tumour alone or the entire kidney through minimally invasive or open surgery.' },
        { procedure: 'Oesophageal cancer surgery', range: '6,500–10,500', average: '8,500', whatIs: 'Oesophagectomy removes the affected segment of the food pipe and nearby lymph nodes, rebuilding the swallowing pathway through combined chest and abdominal surgery.' },
        { procedure: 'Gallbladder cancer surgery', range: '6,500–10,500', average: '8,500', whatIs: 'Extended cholecystectomy removes the gallbladder together with an adjacent wedge of liver tissue and regional lymph nodes.' },
        { procedure: 'Lung cancer surgery', range: '9,500–10,500', average: '10,000', whatIs: 'Lobectomy or lung resection removes the tumour-containing lobe or segment of the lung along with chest lymph nodes via thoracoscopic or open surgery.' },
        { procedure: 'Liver cancer surgery', range: '9,500–10,500', average: '10,000', whatIs: 'Hepatectomy surgically removes primary liver tumours or isolated metastases while preserving sufficient healthy functioning liver volume.' },
        { procedure: 'Pancreatic cancer surgery', range: '10,500–14,500', average: '12,500', whatIs: 'Pancreatic resection (such as a Whipple procedure or distal pancreatectomy) removes tumours in the head, body or tail of the pancreas.' },
        { procedure: 'CyberKnife radiosurgery', range: '5,500–7,500', average: '6,500', whatIs: 'CyberKnife radiosurgery is a non-invasive image-guided robotic radiation technique delivering focused high-dose beams across one to a few outpatient sessions.' },
        { procedure: 'Blood cancer treatment (leukaemia, lymphoma, myeloma)', range: '14,500–29,500', average: '22,000', whatIs: 'Inpatient haematology-oncology care for leukaemia, lymphoma or multiple myeloma delivers targeted induction, consolidation or immunotherapy regimens under infection-controlled monitoring.' },
      ],
    },
    {
      id: 'heart-care',
      label: 'Heart care',
      note: 'Device and valve brand make the biggest difference in this group.',
      overview: 'Heart care costs in India cover diagnostics in the cardiac catheterisation lab, angioplasty, open heart surgery, implanted rhythm devices and transplantation, with hardware and valve choices driving pricing differences.',
      whatIsGeneral: 'Cardiac procedures restore blood flow to blocked coronary arteries, repair or replace damaged heart valves, stabilise dangerous heart rhythms or replace failing heart muscle.',
      treatmentTypes: [
        { name: 'Catheter-based diagnostic & coronary care', description: 'Coronary angiography, balloon angioplasty and drug-eluting stenting performed through a thin tube inserted at the wrist or groin.' },
        { name: 'Open heart bypass & structural surgery', description: 'Coronary artery bypass grafting (CABG), congenital ASD closure and single or double heart valve replacement.' },
        { name: 'Electrophysiology & implanted cardiac devices', description: 'Radiofrequency ablation for arrhythmias and implantation of dual-chamber pacemakers, AICDs or CRT-D devices.' },
        { name: 'Advanced heart failure & transplantation', description: 'Orthotopic heart transplantation in designated transplant centres for end-stage cardiac failure.' },
      ],
      defaultAssessment: [
        'Recent 2D Echocardiogram and 12-lead ECG reports',
        'Coronary angiogram images or report (essential for CABG and angioplasty)',
        'Kidney function, HbA1c, blood counts and lung status for anaesthetic fitness',
        'Current list of cardiac medicines and blood thinners',
      ],
      defaultDrivers: [
        { title: 'Device, stent or valve brand', detail: 'Manufacturer, drug-eluting stent grade, tissue vs. mechanical valve type and dual-chamber vs. CRT-D devices create the widest cost variation.' },
        { title: 'Catheter lab vs. open surgery', detail: 'Percutaneous procedures require shorter stays than open-chest heart surgery and cardiopulmonary bypass.' },
        { title: 'Cardiac ICU duration', detail: 'Left ventricular function, diabetes or kidney impairment can extend ICU observation.' },
        { title: 'Number of grafts or valves', detail: 'Single versus double valve replacement or multi-vessel bypass affects operating room time and consumables.' },
      ],
      recoveryGuidance: [
        'Initial cardiac ICU monitoring followed by step-down ward ambulation and breathing exercises.',
        'Device interrogation, INR blood-thinning checks (for mechanical valves) or wound checks before hospital discharge.',
        'Local stay near the hospital for follow-up echocardiogram and clearance to travel home.',
        'Medication schedule, cardiac rehabilitation advice and device ID card documented in English for your local physician.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Coronary angiography', range: '200–700', average: '350', whatIs: 'Coronary angiography uses a thin catheter and X-ray contrast dye to map narrowing or blockages inside the heart arteries before deciding on medicines, stents or bypass surgery.' },
        { procedure: 'Angioplasty with stent', range: '4,000–5,000', average: '4,500', whatIs: 'Coronary angioplasty opens a narrowed heart artery using a small balloon and places a permanent mesh stent to restore steady blood flow.' },
        { procedure: 'Heart bypass surgery (CABG)', range: '3,500–5,500', average: '4,500', whatIs: 'Coronary artery bypass grafting (CABG) takes healthy blood vessels from the chest, leg or arm to route blood around blocked coronary arteries.' },
        { procedure: 'ASD closure (hole in the heart)', range: '3,500–5,500', average: '4,500', whatIs: 'Atrial septal defect (ASD) closure seals an opening between the heart upper chambers using either a catheter device or surgical repair.' },
        { procedure: 'Radiofrequency ablation', range: '3,000–7,000', average: '4,500', whatIs: 'Catheter ablation maps abnormal electrical pathways causing fast arrhythmias and uses targeted radiofrequency energy to restore regular rhythm.' },
        { procedure: 'Permanent pacemaker (dual chamber)', range: '5,500–7,000', average: '6,000', whatIs: 'A dual-chamber pacemaker senses slow or blocked heartbeats across upper and lower chambers and delivers gentle electrical pulses to maintain normal heart rate.' },
        { procedure: 'Mitral valve replacement', range: '4,500–9,500', average: '6,500', whatIs: 'Mitral valve replacement substitutes a severely narrowed or leaking mitral valve with a mechanical or biological tissue valve.' },
        { procedure: 'Double valve replacement', range: '4,500–9,500', average: '6,500', whatIs: 'Double valve replacement replaces both the aortic and mitral heart valves during a single open-heart operation when both valves are severely damaged.' },
        { procedure: 'Aortic valve replacement', range: '7,500–10,500', average: '9,000', whatIs: 'Aortic valve replacement replaces a stiff or leaky aortic valve to relieve strain on the heart pumping chamber.' },
        { procedure: 'AICD implant', range: '7,500–17,500', average: '11,500', whatIs: 'An Automatic Implantable Cardioverter Defibrillator (AICD) monitors heart rhythm continuously and delivers pacing or a shock if a life-threatening fast rhythm occurs.' },
        { procedure: 'CRT-D implant', range: '7,500–17,500', average: '11,500', whatIs: 'Cardiac Resynchronisation Therapy with Defibrillator (CRT-D) coordinates contractions in weakened heart chambers while protecting against dangerous ventricular arrhythmias.' },
        { procedure: 'Heart transplant', range: '14,500–24,500', average: '19,500', whatIs: 'Heart transplantation replaces an irreversibly failing heart with a matched donor heart under strict ICU immunosuppression and transplant board protocols.' },
      ],
    },
    {
      id: 'brain-and-nerves',
      label: 'Brain and nerves',
      note: 'Stimulator devices form most of the cost for nerve and deep brain stimulation.',
      overview: 'Neurosurgery and functional neurology costs in India cover emergency and planned brain surgery, endovascular aneurysm coiling and implanted neuromodulation systems.',
      whatIsGeneral: 'Neurosurgical procedures relieve pressure on the brain or cranial nerves, excise brain tumours, seal vascular aneurysms and implant programmable stimulators for movement or seizure disorders.',
      treatmentTypes: [
        { name: 'Microsurgical & tumour craniotomy', description: 'Targeted opening of the skull using neuronavigation to remove tumours, relieve bleeding or decompress cranial nerves.' },
        { name: 'Endovascular neuro-intervention', description: 'Minimally invasive catheter-guided coiling through a groin artery to seal brain aneurysms without open skull surgery.' },
        { name: 'Skull base & microvascular surgery', description: 'High-magnification procedures for deep skull-base lesions or nerve compression syndromes such as trigeminal neuralgia.' },
        { name: 'Functional neuromodulation (DBS & VNS)', description: 'Implanted battery-powered stimulation systems programmed to reduce tremors in Parkinson disease or seizures in drug-resistant epilepsy.' },
      ],
      defaultAssessment: [
        'Brain MRI or CT scans with contrast or angiography sequences (DICOM images where available)',
        'Neurology or neurosurgery consultation notes and current medication summary',
        'Movement-disorder scoring or video-EEG records when evaluating DBS or VNS',
        'Routine blood work and medical clearance for anaesthesia',
      ],
      defaultDrivers: [
        { title: 'Implanted stimulator systems', detail: 'In DBS and VNS, rechargeable vs. non-rechargeable batteries and bilateral leads form the majority of package cost.' },
        { title: 'Lesion depth and surgical duration', detail: 'Skull base and eloquent-cortex operations require longer microsurgical theatre time and neuromonitoring.' },
        { title: 'Endovascular coils & stents', detail: 'Aneurysm size determines the number of platinum coils or flow diverters needed.' },
        { title: 'Neuro-ICU & neuro-rehabilitation', detail: 'Post-operative neuro-intensive care and physiotherapy vary by neurological status.' },
      ],
      recoveryGuidance: [
        'Close monitoring in a specialised neuro-ICU before transfer to a ward and early mobilisation.',
        'Post-operative imaging and wound assessment prior to hospital discharge.',
        'Initial device programming checks in India for DBS or VNS patients prior to flying home.',
        'Detailed English discharge notes, scan copies and medication tapering instructions for your local neurologist.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Brain haemorrhage treatment', range: '4,450–5,550', average: '5,000', whatIs: 'Brain haemorrhage management relieves intracranial pressure, drains blood clots when indicated and stabilises bleeding vessels in neuro-intensive care.' },
        { procedure: 'Craniotomy', range: '5,500–8,500', average: '6,500', whatIs: 'A craniotomy temporarily lifts a window of skull bone so neurosurgeons can safely reach and treat intracranial lesions, clots or vascular abnormalities.' },
        { procedure: 'Brain tumour surgery', range: '5,500–8,500', average: '7,000', whatIs: 'Brain tumour resection removes benign or malignant brain growths using neuronavigation and intraoperative monitoring to protect surrounding brain function.' },
        { procedure: 'Endovascular coiling (aneurysm)', range: '5,500–11,500', average: '8,000', whatIs: 'Endovascular coiling guides tiny micro-catheters from a leg artery into a weakened brain aneurysm to fill it with soft platinum coils and prevent rupture.' },
        { procedure: 'Skull base surgery', range: '5,500–13,500', average: '8,500', whatIs: 'Skull base surgery removes deep-seated tumours under the brain near cranial nerves and major vessels via microsurgical or endoscopic approaches.' },
        { procedure: 'Microvascular decompression', range: '5,500–13,500', average: '8,500', whatIs: 'Microvascular decompression places a tiny protective cushion between a blood vessel and compressed cranial nerve to relieve severe facial pain or spasm.' },
        { procedure: 'Vagus nerve stimulation', range: '11,500–31,500', average: '19,500', whatIs: 'Vagus nerve stimulation implants a chest pulse generator connected to the vagus nerve in the neck to reduce seizure frequency in drug-resistant epilepsy.' },
        { procedure: 'Deep brain stimulation', range: '21,500–27,500', average: '24,500', whatIs: 'Deep brain stimulation places fine electrodes in targeted deep brain nuclei connected to a chest neurostimulator to control tremor, rigidity or dystonia.' },
      ],
    },
    {
      id: 'spine-surgery',
      label: 'Spine surgery',
      note: 'The number of levels treated and the implants used drive the final figure.',
      overview: 'Spine surgery costs in India reflect whether nerve decompression alone is required or whether spinal cages, pedicle screws, artificial discs or multi-level deformity rods are implanted.',
      whatIsGeneral: 'Spine procedures relieve pinched spinal nerves, remove herniated disc fragments, stabilise unstable vertebrae and correct spinal curvature using minimally invasive or instrumented techniques.',
      treatmentTypes: [
        { name: 'Minimally invasive decompression & microdiscectomy', description: 'Microscopic or tubular procedures removing herniated disc material or thickened bone pressing on spinal nerves.' },
        { name: 'Spinal fusion (ACDF & TLIF)', description: 'Removal of degenerated discs with insertion of bone-graft cages and screws/plates to fuse adjacent cervical or lumbar vertebrae.' },
        { name: 'Motion preservation (artificial disc & laminoplasty)', description: 'Replacing a worn cervical or lumbar disc with a mobile prosthesis or widening the spinal canal without rigid fusion.' },
        { name: 'Vertebral augmentation & deformity correction', description: 'Kyphoplasty cement stabilisation for osteoporotic fractures and instrumented multi-level scoliosis correction.' },
      ],
      defaultAssessment: [
        'Recent MRI of the cervical, thoracic or lumbar spine',
        'Dynamic flexion-extension X-rays or standing whole-spine films for scoliosis',
        'Summary of leg/arm pain, numbness, weakness or walking limits',
        'Medical and anaesthetic fitness reports',
      ],
      defaultDrivers: [
        { title: 'Number of spinal levels treated', detail: 'Single-level procedures cost less than multi-level decompression, multi-level fusion or full scoliosis correction.' },
        { title: 'Implant and cage choice', detail: 'Titanium pedicle screws, interbody cages, artificial discs and kyphoplasty kits add direct hardware cost.' },
        { title: 'Intraoperative neuromonitoring', detail: 'Real-time spinal-cord monitoring adds safety and modest equipment cost for complex cervical or deformity surgery.' },
        { title: 'Room category & inpatient physiotherapy', detail: 'Hospital ward category and supervised walking rehabilitation influence final billing.' },
      ],
      recoveryGuidance: [
        'Guided standing and short walks usually begin under physiotherapy supervision in the hospital ward.',
        'Wound check, bracing guidance (if advised) and posture training before discharge.',
        'Short local hotel recovery for follow-up evaluation before clearance for air travel.',
        'Structured home physiotherapy and spine-ergonomics guidance provided in English for your home doctor.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Minimally invasive spine surgery', range: '6,500–13,000', average: '9,500', whatIs: 'Minimally invasive spine surgery uses small tubular ports, surgical microscopes and specialised instruments to decompress nerves or place screws with reduced muscle disruption.' },
        { procedure: 'Microdiscectomy', range: '6,500–13,000', average: '9,500', whatIs: 'Microdiscectomy removes the herniated portion of a spinal disc pressing on a nerve root, relieving radiating sciatica or arm pain.' },
        { procedure: 'Spinal decompression', range: '6,500–13,000', average: '9,500', whatIs: 'Spinal decompression (such as laminectomy or foraminotomy) trims thickened bone or ligaments to create space inside a narrowed spinal canal.' },
        { procedure: 'Cervical discectomy and fusion (ACDF)', range: '6,500–13,000', average: '9,500', whatIs: 'Anterior cervical discectomy and fusion removes a damaged neck disc from the front of the throat and inserts a spacer cage and plate to stabilise the neck.' },
        { procedure: 'Lumbar fusion (TLIF)', range: '6,500–13,000', average: '9,500', whatIs: 'Transforaminal lumbar interbody fusion removes a degenerated lower-back disc and connects adjacent vertebrae with an interbody cage and screws.' },
        { procedure: 'Artificial disc replacement', range: '6,500–13,000', average: '9,500', whatIs: 'Artificial disc replacement removes a worn spinal disc and inserts a mechanical prosthesis designed to maintain natural neck or back movement.' },
        { procedure: 'Laminoplasty', range: '6,500–13,000', average: '9,500', whatIs: 'Laminoplasty hinges open the bony roof of the cervical spinal canal to relieve pressure on the spinal cord while preserving neck motion.' },
        { procedure: 'Kyphoplasty', range: '6,500–13,000', average: '9,500', whatIs: 'Kyphoplasty inflates a small balloon inside a collapsed vertebral body and fills the space with medical bone cement to stabilise compression fractures.' },
        { procedure: 'Scoliosis correction', range: '16,500–24,500', average: '20,500', whatIs: 'Scoliosis correction realigns severe sideways and rotational curvature of the spine using multi-level rods, screws and intraoperative spinal cord monitoring.' },
      ],
    },
    {
      id: 'orthopaedics',
      label: 'Orthopaedics and joint replacement',
      note: "Implant prices for knees are capped by India's drug price regulator, which keeps them predictable.",
      overview: 'Joint replacement costs in India cover orthopaedic surgeon fees, regulated or specialist joint prostheses, inpatient stay and initial post-surgical hospital physiotherapy.',
      whatIsGeneral: 'Joint replacement removes arthritic cartilage and damaged bone surfaces from the knee or hip and resurfaces them with smooth metal and polyethylene implants to restore mobility.',
      treatmentTypes: [
        { name: 'Primary & partial knee replacement', description: 'Resurfacing either the single worn compartment (unicondylar) or all joint surfaces of one or both knees.' },
        { name: 'Primary & bilateral total hip replacement', description: 'Replacing the worn femoral head and hip socket with cemented or uncemented prostheses.' },
        { name: 'Revision joint replacement', description: 'Removing loosened or worn prior implants and rebuilding bone stock with specialised revision components.' },
      ],
      defaultAssessment: [
        'Recent weight-bearing X-rays of both knees or pelvis with both hips',
        'Notes on previous joint surgeries (critical for revision hip cases)',
        'Blood tests, ECG and physician clearance for patients with heart disease or diabetes',
        'Current pain-medicine use and walking ability',
      ],
      defaultDrivers: [
        { title: 'Single vs. bilateral surgery', detail: 'Replacing one joint versus both knees or hips affects implant counts, operating time and inpatient recovery.' },
        { title: 'Primary vs. revision implants', detail: 'Primary knee implant pricing is regulated in India, while revision hip prostheses cost more due to specialised stems or augments.' },
        { title: 'Robotic or navigation assistance', detail: 'Optional robotic alignment suites carry hospital-specific theatre charges where chosen.' },
        { title: 'Room tier & rehabilitation stay', detail: 'Selected ward category and inpatient physiotherapy sessions affect final billing.' },
      ],
      recoveryGuidance: [
        'Supervised standing and assisted walking begins early in the orthopaedic ward alongside blood-clot prevention.',
        'X-ray check and wound inspection prior to discharge into local accommodation.',
        'Outpatient physiotherapy sessions and stitch/staple removal before receiving fit-to-fly clearance.',
        'Ongoing physiotherapy exercises and implant details recorded in English for your local clinician.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Total knee replacement (one knee)', range: '3,000–6,500', average: '4,500', whatIs: 'Total knee replacement resurfaces worn cartilage and bone on the thigh, shin and kneecap sides of one knee using an artificial knee joint.' },
        { procedure: 'Partial (unicondylar) knee replacement', range: '3,000–6,500', average: '4,500', whatIs: 'Partial knee replacement replaces only the single damaged compartment of the knee while leaving healthy compartments and ligaments intact.' },
        { procedure: 'Both knees replaced', range: '3,000–6,500', average: '4,500', whatIs: 'Bilateral knee replacement replaces both knee joints either in one staged admission or two closely planned procedures based on cardiac fitness.' },
        { procedure: 'Total hip replacement', range: '5,500–8,500', average: '7,500', whatIs: 'Total hip replacement substitutes a damaged ball-and-socket hip joint with a durable prosthetic stem, head and acetabular cup.' },
        { procedure: 'Both hips replaced', range: '3,500–7,000', average: '5,000', whatIs: 'Bilateral hip replacement treats severe arthritis affecting both hip joints to restore painless walking and hip range.' },
        { procedure: 'Revision hip replacement', range: '3,500–7,000', average: '5,000', whatIs: 'Revision hip replacement replaces a loosened, infected or worn-out artificial hip joint using specialised revision components.' },
      ],
    },
    {
      id: 'fertility-ivf',
      label: 'Fertility and IVF',
      note: 'Figures are for one cycle. Medicines, donor programmes and embryo freezing are quoted separately.',
      overview: 'Fertility pricing in India covers one clinical stimulation-and-embryology cycle, while stimulation injections, donor programmes and embryo cryopreservation are itemised separately.',
      whatIsGeneral: 'Assisted reproductive treatments bring eggs and sperm together in controlled embryology laboratories to create and transfer embryos for couples experiencing infertility.',
      treatmentTypes: [
        { name: 'Conventional IVF cycle', description: 'Ovarian stimulation monitoring, ultrasound-guided egg retrieval, standard insemination in the laboratory and embryo transfer.' },
        { name: 'ICSI (Intracytoplasmic Sperm Injection)', description: 'Microinjection of a single selected sperm directly into each mature egg under high-power microscopy.' },
        { name: 'Frozen embryo transfer & cryopreservation', description: 'Vitrification storage of surplus embryos and subsequent endometrial preparation cycles, quoted separately.' },
      ],
      defaultAssessment: [
        'Hormone profile (AMH, FSH, LH, TSH, prolactin) for the female partner',
        'Pelvic ultrasound / antral follicle count and uterine cavity evaluation',
        'Semen analysis report for the male partner',
        'Summaries of any previous IUI or IVF stimulation cycles',
      ],
      defaultDrivers: [
        { title: 'Hormone stimulation dose', detail: 'Gonadotropin medication dosage varies by ovarian reserve and is billed separately from base cycle charges.' },
        { title: 'Laboratory techniques', detail: 'ICSI microinjection, blastocyst culture or pre-implantation genetic testing change embryology lab charges.' },
        { title: 'Freezing and donor services', detail: 'Embryo vitrification, storage fees and donor programmes are quoted outside the single-cycle base figure.' },
      ],
      recoveryGuidance: [
        'Egg retrieval is a brief day-care sedation procedure with mild cramping monitored for a few hours before discharge.',
        'Embryo transfer requires no anaesthesia; clinics outline progesterone support and beta-hCG blood testing timelines.',
        'Couples typically plan stays around cycle stimulation monitoring through transfer and early follow-up advice.',
        'Full stimulation, embryology grading and cryopreservation records provided in English.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'ICSI', range: '1,000–2,700', average: '1,800', whatIs: 'ICSI fertilises mature eggs by injecting one carefully selected sperm directly into each egg in the embryology laboratory, commonly used for male-factor infertility.' },
        { procedure: 'IVF (one cycle)', range: '3,700–6,000', average: '4,850', whatIs: 'One IVF cycle encompasses fertility monitoring, egg collection, laboratory fertilisation and embryo transfer into the uterus.' },
      ],
    },
    {
      id: 'general-surgery',
      label: 'General and laparoscopic surgery',
      note: 'Keyhole surgery often means a shorter stay, which can offset a higher theatre cost.',
      overview: 'General and laparoscopic surgery costs in India cover routine and benign abdominal, pelvic and anorectal operations, with keyhole approaches frequently shortening hospital ward stays.',
      whatIsGeneral: 'Minimally invasive and open abdominal operations treat symptomatic gallstones, uterine pathology, gastroesophageal reflux, splenic disorders and anorectal piles.',
      treatmentTypes: [
        { name: 'Laparoscopic keyhole surgery', description: 'Camera-guided small-incision procedures for gallbladder removal, hysterectomy, fundoplication or splenectomy.' },
        { name: 'Open surgical procedures', description: 'Traditional abdominal or pelvic access chosen when large organ size, adhesions or anatomy make open repair safer.' },
        { name: 'Stapled & benign anorectal surgery', description: 'Circular-stapler procedures for internal prolapsing haemorrhoids designed for quicker return to daily comfort.' },
      ],
      defaultAssessment: [
        'Abdominal or pelvic ultrasound or CT scan confirming the condition',
        'Upper GI endoscopy reports for anti-reflux surgery',
        'Routine blood counts, coagulation tests and anaesthetic fitness summary',
        'History of previous abdominal operations',
      ],
      defaultDrivers: [
        { title: 'Laparoscopic vs. open access', detail: 'Keyhole trocars, harmonic scalpels and specialised staplers raise theatre cost while shortening inpatient stay.' },
        { title: 'Organ inflammation & adhesions', detail: 'Prior surgeries or acute gallbladder infection can extend operative duration.' },
        { title: 'Single-use staplers', detail: 'Procedures like stapled haemorrhoidopexy depend directly on disposable stapler cost.' },
      ],
      recoveryGuidance: [
        'Early oral fluids and short walks on the same day or next morning after uncomplicated laparoscopy.',
        'Discharge within a short ward stay with dietary progression and wound-care instructions.',
        'Post-operative follow-up visit and pathology review before return flight.',
        'Discharge summary and operative notes provided in English for your home clinician.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Laparoscopic hysterectomy', range: '700–3,730', average: '2,200', whatIs: 'Laparoscopic hysterectomy removes the uterus using tiny keyhole abdominal incisions for benign conditions such as fibroids or persistent abnormal bleeding.' },
        { procedure: 'Hysterectomy', range: '700–3,730', average: '2,200', whatIs: 'Hysterectomy surgically removes the uterus via abdominal, vaginal or minimally invasive routes depending on uterine size and clinical findings.' },
        { procedure: 'Gallbladder removal (cholecystectomy)', range: '1,000–4,500', average: '2,300', whatIs: 'Laparoscopic cholecystectomy removes a diseased or stone-filled gallbladder through small abdominal ports to prevent recurrent biliary pain.' },
        { procedure: 'Stapled surgery for piles', range: '1,000–4,500', average: '2,300', whatIs: 'Stapled haemorrhoidopexy uses a specialised circular stapler to lift prolapsed haemorrhoidal cushions back into position and reduce their blood supply.' },
        { procedure: 'Fundoplication for reflux', range: '1,000–4,500', average: '2,300', whatIs: 'Laparoscopic fundoplication wraps the upper stomach around the lower oesophagus to strengthen the anti-reflux barrier in severe GERD or hiatal hernia.' },
        { procedure: 'Spleen removal (splenectomy)', range: '1,000–4,500', average: '2,300', whatIs: 'Splenectomy removes the spleen for haematological disorders, cysts or enlargement, using laparoscopic or open surgery.' },
      ],
    },
    {
      id: 'weight-loss-surgery',
      label: 'Weight-loss surgery',
      note: 'Sleeve, bypass and other techniques are quoted for your case after assessment.',
      overview: 'Bariatric pricing in India covers laparoscopic surgery, specialist anaesthesia, planned ward stay and initial nutritional guidance tailored to individual BMI and metabolic conditions.',
      whatIsGeneral: 'Bariatric and metabolic operations restrict stomach capacity and alter gut hormone signalling to help patients with severe obesity and type 2 diabetes achieve lasting weight reduction.',
      treatmentTypes: [
        { name: 'Sleeve gastrectomy', description: 'Laparoscopic removal of the outer curved portion of the stomach, creating a narrow tubular sleeve without rerouting the intestine.' },
        { name: 'Roux-en-Y gastric bypass', description: 'Creation of a small stomach pouch connected directly to the small intestine to limit intake and absorption.' },
        { name: 'Mini gastric bypass', description: 'Single-anastomosis gastric bypass option suited to selected metabolic profiles.' },
      ],
      defaultAssessment: [
        'Height, weight, BMI history and obesity-related conditions (diabetes, sleep apnoea, hypertension)',
        'Upper GI endoscopy and abdominal ultrasound',
        'Thyroid, HbA1c, lipid profile and cardiopulmonary fitness clearance',
      ],
      defaultDrivers: [
        { title: 'Surgical procedure chosen', detail: 'Sleeve gastrectomy and bypass surgeries differ in operating time and stapler cartridge numbers.' },
        { title: 'Endoscopic stapler cartridges', detail: 'Specialised linear staplers and tissue reinforcement form a major theatre cost component.' },
        { title: 'ICU/HDU monitoring for comorbidities', detail: 'Severe sleep apnoea or heart disease may warrant extra monitored recovery nights.' },
      ],
      recoveryGuidance: [
        'Clear-liquid hydration starts soon after surgery under bariatric dietitian supervision.',
        'Staged progression from liquids to pureed and soft protein-rich meals over recovery weeks.',
        'Post-operative leak/wound check and lifelong vitamin supplementation plan before flying home.',
        'Structured dietary guidelines and surgical summary prepared in English for ongoing home monitoring.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Bariatric (weight-loss) surgery', range: '3,500–6,500', average: '4,500', whatIs: 'Bariatric weight-loss surgery includes laparoscopic sleeve gastrectomy and gastric bypass procedures aimed at sustainable weight loss and improvement of metabolic conditions.' },
      ],
    },
    {
      id: 'hair-transplantation',
      label: 'Hair transplantation',
      note: 'The number of grafts needed is the main factor.',
      overview: 'Hair restoration pricing in India is determined primarily by the total graft count extracted and implanted during the FUE session.',
      whatIsGeneral: 'Follicular Unit Extraction (FUE) gently harvests healthy hair roots from permanent donor areas and implants them into thinning scalp or facial zones under local anaesthesia.',
      treatmentTypes: [
        { name: 'FUE scalp hair transplant', description: 'Individual follicular units extracted from the back/sides of the scalp and placed along a natural hairline and crown.' },
        { name: 'Beard & facial hair restoration', description: 'Targeted implantation of scalp donor follicles to build even facial hair density along the jawline and cheeks.' },
      ],
      defaultAssessment: [
        'Clear photographs of hairline, top/crown and donor back/sides (or beard)',
        'Age, progression timeline and previous restoration history',
        'Baseline blood tests prior to local anaesthesia',
      ],
      defaultDrivers: [
        { title: 'Required graft count', detail: 'Larger bald areas requiring higher graft numbers take longer surgical sessions and adjust package pricing.' },
        { title: 'Recipient site technique', detail: 'Standard slit creation vs. sapphire micro-blades and multi-day sessions shape clinic charges.' },
        { title: 'Supportive PRP & aftercare kits', detail: 'Adjunctive platelet-rich plasma sessions or post-procedure wash kits may be priced separately.' },
      ],
      recoveryGuidance: [
        'Outpatient walk-in/walk-out procedure under local anaesthesia with no inpatient overnight stay required.',
        'Guided first scalp wash and donor inspection over the following days before flying home.',
        'Clear instructions on sleeping posture, avoiding sun/friction and normal shedding phases.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Hair transplant (FUE)', range: '700–3,000', average: '1,700', whatIs: 'FUE hair transplantation transfers individual hair follicle grafts from dense donor zones to balding scalp areas without leaving a linear donor scar.' },
        { procedure: 'Beard transplant', range: '700–3,000', average: '1,700', whatIs: 'Beard transplantation harvests fine donor hair follicles and places them at precise natural angles across patchy or sparse facial hair areas.' },
      ],
    },
    {
      id: 'maxillofacial-dental',
      label: 'Maxillofacial and dental',
      note: 'Jaw, facial reconstruction and full-mouth work are planned from your scans, so we quote them case by case.',
      overview: 'Dental implant costs in India reflect single-tooth titanium fixture placement, while multi-tooth bridges, jaw reconstruction and bone grafts are quoted per 3D CBCT scan.',
      whatIsGeneral: 'Dental and maxillofacial treatments restore missing tooth roots, bite function and facial bone structure using biocompatible implants and custom prosthetics.',
      treatmentTypes: [
        { name: 'Single-tooth dental implant', description: 'Placement of a titanium fixture into the jawbone topped with an abutment and natural-looking ceramic or zirconia crown.' },
        { name: 'Full-mouth & All-on-4/6 rehabilitation', description: 'Staged implant-supported fixed bridges planned from 3D jaw scans and quoted per case.' },
        { name: 'Maxillofacial & reconstructive jaw surgery', description: 'Corrective orthognathic jaw procedures and trauma/tumour facial reconstruction planned individually.' },
      ],
      defaultAssessment: [
        'Panoramic dental X-ray (OPG) or 3D CBCT jaw scan',
        'Clinical intraoral photos and dental treatment history',
        'Blood sugar and medical fitness notes before implant surgery',
      ],
      defaultDrivers: [
        { title: 'Implant system & crown material', detail: 'Different international implant brands and porcelain-fused vs. all-zirconia crowns vary in cost.' },
        { title: 'Bone grafting or sinus lift', detail: 'Augmentation when jawbone height or width is low is quoted separately from a straightforward single implant.' },
        { title: 'Number of teeth restored', detail: 'Single implants differ substantially from multi-unit bridges or full-arch prostheses.' },
      ],
      recoveryGuidance: [
        'Single implant fixture placement is an outpatient dental visit under local anaesthesia.',
        'Soft-diet precautions and suture check in the days following placement.',
        'Final permanent crown fitting takes place either after osseointegration healing or via immediate-loading protocols when bone stability allows.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Dental implant (single tooth)', range: '250–700', average: '400', whatIs: 'A single-tooth dental implant anchors a biocompatible titanium post inside the jawbone to support a custom artificial tooth without grinding neighbouring healthy teeth.' },
      ],
    },
    {
      id: 'bone-marrow-transplant',
      label: 'Bone marrow transplant',
      note: 'Includes the transplant admission. Donor search and testing, if needed, are quoted separately.',
      overview: 'Bone marrow transplant pricing in India covers the specialised HEPA-filtered transplant admission, conditioning regimen, stem-cell infusion and early engraftment care; HLA testing and donor registry searches are quoted separately.',
      whatIsGeneral: 'Bone marrow (stem cell) transplantation replaces diseased or marrow-depleted blood-forming cells with healthy autologous or matched donor stem cells.',
      treatmentTypes: [
        { name: 'Autologous stem cell transplant', description: 'Patient stem cells are collected, stored safely, high-dose conditioning is given and the stored stem cells are reinfused (commonly in lymphoma and myeloma).' },
        { name: 'Allogeneic matched-donor transplant', description: 'Stem cells from a fully HLA-matched sibling or unrelated registry donor rebuild the recipient immune and blood system.' },
        { name: 'Haploidentical (half-matched) transplant', description: 'Stem cells from a half-matched parent, child or sibling are used under specialised immune-modulation protocols.' },
      ],
      defaultAssessment: [
        'Haematology summary, bone marrow biopsy and molecular/cytogenetic reports',
        'Disease remission status and list of prior chemotherapy cycles',
        'HLA typing reports for patient and family members (for donor transplants)',
      ],
      defaultDrivers: [
        { title: 'Autologous vs. donor transplant', detail: 'Donor transplants carry higher infection-control, transfusion and graft-versus-host prevention requirements.' },
        { title: 'Registry donor search & HLA testing', detail: 'Matched unrelated donor searches and confirmatory HLA lab charges are billed outside the transplant admission.' },
        { title: 'Isolation days & transfusion volume', detail: 'Length of neutropenia, antimicrobial therapy and blood product requirements vary per patient recovery.' },
      ],
      recoveryGuidance: [
        'Stay inside positive-pressure HEPA-filtered transplant isolation until blood counts engraft safely.',
        'Transition to nearby sterile accommodation with frequent outpatient blood count and drug-level checks.',
        'Clear infection-prevention guidance, graft-versus-host monitoring and English haematology handover before return travel.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Autologous bone marrow transplant', range: '24,500–34,500', average: '29,500', whatIs: 'An autologous bone marrow transplant collects the patient own healthy stem cells before high-dose therapy and reinfuses them afterwards to rescue marrow function.' },
        { procedure: 'Autologous stem cell transplant for lymphoma', range: '24,500–34,500', average: '29,500', whatIs: 'Autologous stem cell transplantation for lymphoma combines intensive conditioning treatment with reinfusion of the patient preserved stem cells to support durable remission.' },
        { procedure: 'Allogeneic (donor) bone marrow transplant', range: '24,500–34,500', average: '29,500', whatIs: 'An allogeneic bone marrow transplant infuses healthy stem cells from a matched donor to restore normal blood cell formation and immune surveillance.' },
        { procedure: 'Haploidentical (half-matched) transplant', range: '24,500–34,500', average: '29,500', whatIs: 'A haploidentical transplant uses stem cells from a half-matched family donor (parent, sibling or child) when a 10/10 fully matched donor is not available.' },
      ],
    },
    {
      id: 'kidney-liver-transplant',
      label: 'Kidney and liver transplant',
      note: 'Donor evaluation and the approvals required by Indian transplant law are part of the planning.',
      overview: 'Kidney and liver transplant pricing in India reflects paired donor-recipient surgeries, transplant ICU care, initial immunosuppression and legal authorisation compliance under Indian transplant law.',
      whatIsGeneral: 'Living-donor organ transplantation replaces a permanently failed kidney or liver using a compatible partial liver graft or one healthy kidney from an approved family donor.',
      treatmentTypes: [
        { name: 'Living-donor kidney transplant', description: 'Minimally invasive donor kidney harvest paired with recipient transplant surgery and tailored immunosuppression.' },
        { name: 'Adult living-donor liver transplant', description: 'Resection of an appropriately sized partial liver lobe from a healthy related donor to replace a cirrhotic adult liver.' },
        { name: 'Paediatric liver transplant', description: 'Highly specialised left-lateral graft transplantation for children with biliary atresia or metabolic liver failure.' },
      ],
      defaultAssessment: [
        'Recipient disease summary (creatinine/eGFR & dialysis log for kidney; MELD score, FibroScan & CT abdomen for liver)',
        'Blood group compatibility and family relationship details for the proposed living donor',
        'Cardiopulmonary clearance, viral serology and cross-match testing',
      ],
      defaultDrivers: [
        { title: 'Donor evaluation & statutory approvals', detail: 'Pre-transplant compatibility tests for donor and recipient plus Indian transplant authorisation committee documentation are integral steps.' },
        { title: 'Adult vs. paediatric care', detail: 'Paediatric liver transplantation involves specialised paediatric ICU support and longer inpatient stays.' },
        { title: 'ABO-incompatible desensitisation', detail: 'Cross-blood-group transplants require plasmapheresis or antibody-depleting drugs prior to surgery.' },
      ],
      recoveryGuidance: [
        'Dedicated transplant ICU isolation followed by ward step-down as organ function and immunosuppressant levels stabilise.',
        'Separate donor monitoring and early safe discharge.',
        'Close outpatient monitoring near the hospital in India before medical clearance to fly home with a complete English transplant handover.',
      ],
      defaultVisibleInAll: true,
      procedures: [
        { procedure: 'Kidney transplant', range: '10,500–14,500', average: '12,500', whatIs: 'Kidney transplantation places a healthy living-donor kidney into a recipient with end-stage kidney failure so they can discontinue routine dialysis.' },
        { procedure: 'Liver transplant (adult)', range: '24,500–31,500', average: '28,500', whatIs: 'Adult living-donor liver transplantation removes a diseased liver and connects a matched healthy portion of a donor liver that regenerates in both individuals.' },
        { procedure: 'Liver transplant (child)', range: '34,500–49,500', average: '42,000', whatIs: 'Paediatric liver transplantation implants a carefully sized left-lateral donor liver segment for infants and children with irreversible liver failure.' },
      ],
    },
    {
      id: 'kidney-transplant',
      label: 'Kidney transplant',
      note: 'Donor evaluation and the approvals required by Indian transplant law are part of the planning.',
      overview: 'Kidney transplant figures in India cover the recipient transplant surgery and planned admission, alongside paired donor evaluation and statutory approvals required under Indian transplant law.',
      whatIsGeneral: 'Living-donor kidney transplantation provides a healthy donor kidney to restore natural filtration and fluid balance in end-stage renal disease.',
      treatmentTypes: [
        { name: 'ABO-compatible living-donor transplant', description: 'Standard blood-group compatible transplant from an approved immediate family donor.' },
        { name: 'ABO-incompatible kidney transplant', description: 'Pre-transplant desensitisation protocol enabling transplantation across incompatible blood groups when clinically suitable.' },
      ],
      defaultAssessment: [
        'Recipient kidney function labs, dialysis history and heart fitness evaluation',
        'Living donor blood group, tissue cross-match and family relationship documentation',
      ],
      defaultDrivers: [
        { title: 'Donor evaluation & approvals', detail: 'Comprehensive donor medical screening and statutory committee approvals form part of planning.' },
        { title: 'Immunological sensitisation', detail: 'Incompatible blood groups or positive cross-matches require additional desensitisation sessions.' },
      ],
      recoveryGuidance: [
        'Initial sterile transplant ICU recovery while creatinine normalises and immunosuppression doses are balanced.',
        'Regular outpatient creatinine and drug-level blood checks in India before fit-to-fly clearance.',
      ],
      defaultVisibleInAll: false,
      canonicalTargetId: 'kidney-liver-transplant',
      procedures: [
        { procedure: 'Kidney transplant', range: '10,500–14,500', average: '12,500', whatIs: 'Kidney transplantation places a healthy living-donor kidney into a recipient with end-stage kidney failure so they can discontinue routine dialysis.' },
      ],
    },
    {
      id: 'liver-transplant',
      label: 'Liver transplant',
      note: 'Donor evaluation and the approvals required by Indian transplant law are part of the planning.',
      overview: 'Liver transplant figures in India differentiate adult and paediatric living-donor transplantation, including paired donor workup and approvals required by Indian transplant law.',
      whatIsGeneral: 'Living-donor liver transplantation replaces a severely cirrhotic or acutely failing liver with a healthy regenerating segment from an approved compatible donor.',
      treatmentTypes: [
        { name: 'Adult right/left-lobe living-donor transplant', description: 'Paired donor hepatectomy and adult recipient transplantation.' },
        { name: 'Paediatric left-lateral segment transplant', description: 'Specialised infant and child transplantation in dedicated paediatric liver ICUs.' },
      ],
      defaultAssessment: [
        'Triphasic CT abdomen, MELD/PELD scores and hepatology notes',
        'Donor CT liver volumetry, blood group and legal relationship proof',
      ],
      defaultDrivers: [
        { title: 'Adult vs. child patient', detail: 'Paediatric cases carry higher specialised ICU, microsurgical and nursing demands.' },
        { title: 'Pre-transplant liver stability', detail: 'Infections, kidney dysfunction or ICU need before surgery affect overall hospital costs.' },
      ],
      recoveryGuidance: [
        'Close hepatobiliary ICU care monitoring liver enzyme normalisation and vascular flow scans.',
        'Donor recovery is usually shorter than recipient hospitalisation; both receive English discharge handovers prior to return travel.',
      ],
      defaultVisibleInAll: false,
      canonicalTargetId: 'kidney-liver-transplant',
      procedures: [
        { procedure: 'Liver transplant (adult)', range: '24,500–31,500', average: '28,500', whatIs: 'Adult living-donor liver transplantation removes a diseased liver and connects a matched healthy portion of a donor liver that regenerates in both individuals.' },
        { procedure: 'Liver transplant (child)', range: '34,500–49,500', average: '42,000', whatIs: 'Paediatric liver transplantation implants a carefully sized left-lateral donor liver segment for infants and children with irreversible liver failure.' },
      ],
    },
    {
      id: 'urology',
      label: 'Urology',
      note: 'Prostate, stone and kidney procedures vary widely with technique and equipment, so we quote them case by case.',
      overview: 'Urology treatments in India cover laser prostate procedures, endoscopic kidney stone clearance and reconstructive urology, quoted individually from your imaging.',
      whatIsGeneral: 'Urological surgery treats benign prostate enlargement, urinary stones, strictures and uro-oncology problems using minimally invasive endoscopes, lasers or robotic surgery.',
      treatmentTypes: [
        { name: 'Endoscopic stone surgery (RIRS & PCNL)', description: 'Flexible ureteroscopy with holmium/thulium laser dusting or mini-keyhole percutaneous stone removal.' },
        { name: 'Laser & bipolar prostate surgery (HoLEP / TURP)', description: 'Relieving urinary obstruction from benign prostatic enlargement without external incisions.' },
      ],
      defaultAssessment: [
        'CT KUB or pelvic ultrasound measuring stone size or prostate volume',
        'PSA, urine culture and renal function reports',
      ],
      defaultDrivers: [
        { title: 'Technique & laser hardware', detail: 'RIRS, PCNL, laser enucleation or robotic reconstruction carry distinct equipment costs.' },
        { title: 'Stent removal visits', detail: 'Temporary ureteric stent follow-up adjusts outpatient visit timelines.' },
      ],
      recoveryGuidance: [
        'Most endoscopic urology procedures involve a brief hospital stay and catheter removal before discharge.',
        'Clear hydration instructions and stent-removal scheduling provided in English.',
      ],
      caseByCase: true,
      defaultVisibleInAll: true,
      procedures: [],
    },
    {
      id: 'ayush-wellness',
      label: 'AYUSH wellness',
      note: 'We accept enquiries for every speciality, including treatments with no published figure. Send your reports and we will come back with written estimates.',
      overview: 'Integrative Ayurveda, Panchakarma and yoga rehabilitation programmes are quoted individually after physician assessment of clinical goals and planned residential duration.',
      whatIsGeneral: 'Physician-supervised AYUSH wellness programmes support chronic pain management, neuro-rehabilitation and lifestyle recovery at accredited centres.',
      treatmentTypes: [
        { name: 'Panchakarma & classical Ayurveda programmes', description: 'Personalised herbal oil therapies and physician-guided detoxification protocols.' },
        { name: 'Integrative rehabilitation', description: 'Gentle yoga, physiotherapy and dietary guidance following major illness or surgery.' },
      ],
      defaultAssessment: [
        'Medical diagnosis summary and current prescription list',
        'Preferred residential stay duration and mobility status',
      ],
      defaultDrivers: [
        { title: 'Programme length & room type', detail: 'Duration of residential stay, daily therapy intensity and room category set the centre estimate.' },
      ],
      recoveryGuidance: [
        'Daily clinical check-ins adjust herbal and physical therapies to patient tolerance.',
        'Take-home diet and wellness guidance supplied in English.',
      ],
      caseByCase: true,
      defaultVisibleInAll: false,
      procedures: [],
    },
    {
      id: 'cosmetic-surgery',
      label: 'Cosmetic and plastic surgery',
      note: 'We accept enquiries for every speciality, including treatments with no published figure. Send your reports and we will come back with written estimates.',
      overview: 'Reconstructive and aesthetic plastic surgery in India is quoted per individual case based on surgical scope, anaesthesia duration and inpatient stay.',
      whatIsGeneral: 'Plastic and reconstructive surgery repairs congenital differences, post-cancer defects, trauma or burn scars and performs aesthetic body/facial contouring.',
      treatmentTypes: [
        { name: 'Microvascular & post-cancer reconstruction', description: 'Tissue flaps, scar revision and functional restoration after trauma or oncology resection.' },
        { name: 'Aesthetic & post-bariatric contouring', description: 'Rhinoplasty, body contouring and reconstructive aesthetic surgery quoted individually.' },
      ],
      defaultAssessment: [
        'Clinical photographs and summary of functional or aesthetic goals',
        'Prior surgery notes and routine anaesthetic clearance',
      ],
      defaultDrivers: [
        { title: 'Operative scope & combined areas', detail: 'Reconstructive microsurgery and multi-area contouring involve longer operating time and garment/dressing care.' },
      ],
      recoveryGuidance: [
        'Compression garments, drain checks and suture inspection before flying home.',
        'Scar-care schedule documented clearly in English.',
      ],
      caseByCase: true,
      defaultVisibleInAll: false,
      procedures: [],
    },
  ];

export const costSpecialties: CostSpecialtySection[] = rawSections.map((s) => ({
  id: s.id,
  label: s.label,
  note: s.note,
  overview: s.overview,
  whatIsGeneral: s.whatIsGeneral,
  treatmentTypes: s.treatmentTypes,
  defaultAssessment: s.defaultAssessment,
  defaultDrivers: s.defaultDrivers,
  recoveryGuidance: s.recoveryGuidance,
  caseByCase: s.caseByCase,
  defaultVisibleInAll: s.defaultVisibleInAll,
  procedures: s.procedures.map((p) => ({
    slug: slugifyProcedure(p.procedure),
    procedure: p.procedure,
    range: p.range,
    average: p.average,
    whatIs: p.whatIs,
    canonicalSpecialtyId: s.canonicalTargetId || s.id,
  })),
}));

export interface TreatmentDetailPageData {
  specialty: CostSpecialtySection;
  procedure: CostProcedure;
  relatedProcedures: CostProcedure[];
}

export function getAllTreatmentDetailPaths(): TreatmentDetailPageData[] {
  const seen = new Set<string>();
  const out: TreatmentDetailPageData[] = [];

  for (const spec of costSpecialties) {
    for (const proc of spec.procedures) {
      if (proc.canonicalSpecialtyId !== spec.id) continue;
      const key = `${spec.id}/${proc.slug}`;
      if (seen.has(key)) continue;
      seen.add(key);

      out.push({
        specialty: spec,
        procedure: proc,
        relatedProcedures: spec.procedures.filter((r) => r.slug !== proc.slug).slice(0, 4),
      });
    }
  }

  return out;
}
