const fs = require('fs');

const origHead = JSON.parse(fs.readFileSync('scratch/original_head_diagrams.json', 'utf8'));
const origMap = new Map();
origHead.forEach(d => origMap.set(d.slug, d));

const manifest = JSON.parse(fs.readFileSync('scratch/all_articles_manifest.json', 'utf8'));

// Bespoke diagrams dictionary for the 96 articles without original diagrams
const bespokeDictionary = {
  // === CARDIOLOGY (1) ===
  'symptoms-of-heart-valve-disease': {
    title: 'Heart Valve Disease Progression & Detection',
    takeaway: 'Early echocardiographic identification of valvular dysfunction prevents irreversible ventricular remodelling and heart failure.',
    steps: [
      {
        number: '1',
        title: 'Valve Leaflet Dysfunction',
        description: 'Leaflets stiffen (stenosis) or fail to close tightly (regurgitation)',
        status: 'Structural leaflet pathology',
        statusType: 'warning',
        illustrationKey: 'valve-leaflet-dysfunction'
      },
      {
        number: '2',
        title: 'Turbulent Blood Flow',
        description: 'Blood flow turbulence generates an audible cardiac murmur',
        status: 'Auscultatory sign',
        statusType: 'alert',
        illustrationKey: 'valve-turbulent-flow'
      },
      {
        number: '3',
        title: 'Cardiac Remodelling',
        description: 'Heart muscle hypertrophies or dilates to compensate for pressure',
        status: 'Compensatory myocardial stress',
        statusType: 'danger',
        illustrationKey: 'valve-cardiac-remodelling'
      },
      {
        number: '4',
        title: 'Doppler Echocardiography',
        description: 'Ultrasound confirms transvalvular gradient and valve area',
        status: 'Definitive imaging diagnosis',
        statusType: 'success',
        illustrationKey: 'valve-doppler-echo'
      }
    ]
  },

  // === ONCOLOGY (7) ===
  'early-warning-signs-of-cancer': {
    title: 'Cancer Early Warning Sign Investigation Pathway',
    takeaway: 'Prompt clinical evaluation of persistent red-flag symptoms enables curative-stage early cancer detection.',
    steps: [
      {
        number: '1',
        title: 'Red-Flag Symptom Recognition',
        description: 'Unexplained weight loss, persistent lump, hoarseness or bleeding',
        status: 'Clinical warning signal',
        statusType: 'alert',
        illustrationKey: 'cancer-early-warning-symptoms'
      },
      {
        number: '2',
        title: 'Primary Clinical Triaging',
        description: 'Physical examination, blood counts and targeted clinical review',
        status: 'Specialist physical assessment',
        statusType: 'info',
        illustrationKey: 'cancer-primary-triaging'
      },
      {
        number: '3',
        title: 'High-Resolution Diagnostic Imaging',
        description: 'Contrast-enhanced CT, MRI or ultrasound scans of target tissues',
        status: 'Anatomical lesion localisation',
        statusType: 'warning',
        illustrationKey: 'cancer-diagnostic-imaging'
      },
      {
        number: '4',
        title: 'Definitive Histopathology',
        description: 'Image-guided biopsy confirms cellular malignancy and sub-type',
        status: 'Confirmed tissue diagnosis',
        statusType: 'success',
        illustrationKey: 'cancer-histopathology-biopsy'
      }
    ]
  },
  'understanding-brain-tumours-and-their-treatment': {
    title: 'Brain Tumour Resection & Neuronavigation Protocol',
    takeaway: 'Real-time frameless stereotaxy and intraoperative neuromonitoring maximise tumor clearance while sparing eloquent brain function.',
    steps: [
      {
        number: '1',
        title: 'Stereotactic MRI Mapping',
        description: 'Sub-millimetre 3D MRI contours the tumor boundary and cranial nerves',
        status: 'Pre-operative structural mapping',
        statusType: 'info',
        illustrationKey: 'brain-tumour-mri-mapping'
      },
      {
        number: '2',
        title: 'Precision Craniotomy Access',
        description: 'Small bone window created directly over the lesion trajectory',
        status: 'Microsurgical cranial access',
        statusType: 'warning',
        illustrationKey: 'brain-tumour-craniotomy-access'
      },
      {
        number: '3',
        title: 'Ultrasonic Micro-Resection',
        description: 'Cavitron ultrasonic aspirator cavitates tumor under microscope',
        status: 'Intraoperative resection',
        statusType: 'alert',
        illustrationKey: 'brain-tumour-ultrasonic-resection'
      },
      {
        number: '4',
        title: 'Cortical Preservation & Closure',
        description: 'Electrophysiological testing confirms intact speech and motor pathways',
        status: 'Functional neurological preservation',
        statusType: 'success',
        illustrationKey: 'brain-tumour-cortical-preservation'
      }
    ]
  },
  'leukaemia-symptoms-diagnosis-and-treatment': {
    title: 'Leukaemia Pathophysiology & Induction Protocol',
    takeaway: 'Rapid bone marrow aspiration and cytogenetic risk-stratification guide targeted induction chemotherapy to eradicate leukemic blasts.',
    steps: [
      {
        number: '1',
        title: 'Abnormal Blast Proliferation',
        description: 'Immature white blood cells multiply rapidly in bone marrow cavities',
        status: 'Primary hematologic disruption',
        statusType: 'danger',
        illustrationKey: 'leukaemia-blast-proliferation'
      },
      {
        number: '2',
        title: 'Bone Marrow Crowding',
        description: 'Healthy RBCs, normal WBCs and platelets are severely suppressed',
        status: 'Peripheral cytopenia',
        statusType: 'alert',
        illustrationKey: 'leukaemia-marrow-crowding'
      },
      {
        number: '3',
        title: 'Iliac Crest Marrow Biopsy',
        description: 'Aspiration and flow cytometry reveal exact leukaemia phenotype',
        status: 'Diagnostic flow cytometry',
        statusType: 'info',
        illustrationKey: 'leukaemia-iliac-crest-biopsy'
      },
      {
        number: '4',
        title: 'Targeted Induction Chemotherapy',
        description: 'Intensive systemic chemotherapy clears marrow blasts to achieve remission',
        status: 'Remission induction',
        statusType: 'success',
        illustrationKey: 'leukaemia-induction-chemo'
      }
    ]
  },
  'car-t-cell-therapy-a-new-approach-to-treating-certain-blood-cancers': {
    title: 'The CAR-T Cell Engineering and Treatment Cycle',
    takeaway: 'Reprogramming patient T-cells with chimeric antigen receptors creates a living therapeutic weapon against relapsed hematological malignancies.',
    steps: [
      {
        number: '1',
        title: 'Patient T-Cell Apheresis',
        description: 'Peripheral blood mononuclear cells are collected via apheresis',
        status: 'Cellular harvesting',
        statusType: 'info',
        illustrationKey: 'car-t-cell-apheresis'
      },
      {
        number: '2',
        title: 'Viral Vector Transduction',
        description: 'Disarmed viral vector inserts chimeric antigen receptor (CAR) gene',
        status: 'Laboratory genetic engineering',
        statusType: 'warning',
        illustrationKey: 'car-t-viral-transduction'
      },
      {
        number: '3',
        title: 'Ex-Vivo Cell Multiplication',
        description: 'Millions of reprogrammed CAR-T cells are grown in sterile bioreactors',
        status: 'Cellular expansion',
        statusType: 'alert',
        illustrationKey: 'car-t-ex-vivo-expansion'
      },
      {
        number: '4',
        title: 'Infusion & Target Cytotoxicity',
        description: 'Engineered CAR-T cells bind CD19 on cancer cells and destroy them',
        status: 'Targeted in-vivo cytotoxicity',
        statusType: 'success',
        illustrationKey: 'car-t-target-cytotoxicity'
      }
    ]
  },
  'who-may-be-eligible-for-car-t-therapy': {
    title: 'CAR-T Patient Eligibility & Multidisciplinary Evaluation',
    takeaway: 'Rigorous organ reserve assessment and disease-burden staging ensure optimal clinical response with manageable toxicity.',
    steps: [
      {
        number: '1',
        title: 'Relapsed / Refractory Staging',
        description: 'Confirmation that lymphoma or leukaemia has not responded to prior lines',
        status: 'Disease profile confirmation',
        statusType: 'warning',
        illustrationKey: 'car-t-relapsed-staging'
      },
      {
        number: '2',
        title: 'Cardiac & Pulmonary Reserve',
        description: 'Echocardiogram and pulmonary function tests verify adequate organ reserve',
        status: 'Organ fitness clearance',
        statusType: 'info',
        illustrationKey: 'car-t-cardiac-pulmonary-reserve'
      },
      {
        number: '3',
        title: 'Target CD19 Antigen Testing',
        description: 'Biopsy or flow cytometry verifies expression of the target receptor',
        status: 'Biomarker verification',
        statusType: 'alert',
        illustrationKey: 'car-t-antigen-testing'
      },
      {
        number: '4',
        title: 'Multidisciplinary Board Sign-Off',
        description: 'Hematology transplant team and ICU intensivists approve scheduling',
        status: 'Consensus clinical approval',
        statusType: 'success',
        illustrationKey: 'car-t-board-approval'
      }
    ]
  },
  'possible-side-effects-and-monitoring-after-car-t-therapy': {
    title: 'Post-CAR-T Monitoring & CRS Protocol',
    takeaway: 'Structured 24/7 ICU surveillance enables prompt intervention for cytokine release syndrome with tocilizumab and corticosteroids.',
    steps: [
      {
        number: '1',
        title: 'Inpatient ICU Surveillance',
        description: 'Continuous continuous monitoring of temperature, blood pressure and oxygen',
        status: 'Immediate post-infusion monitoring',
        statusType: 'info',
        illustrationKey: 'car-t-icu-surveillance'
      },
      {
        number: '2',
        title: 'Cytokine Storm (CRS) Detection',
        description: 'Surging IL-6 cytokines cause high fever and vascular instability',
        status: 'Systemic inflammatory response',
        statusType: 'warning',
        illustrationKey: 'car-t-crs-detection'
      },
      {
        number: '3',
        title: 'Neurological (ICANS) Checks',
        description: 'Handwriting tests and cognitive scoring identify neurotoxicity early',
        status: 'Neurological safety scoring',
        statusType: 'alert',
        illustrationKey: 'car-t-icans-scoring'
      },
      {
        number: '4',
        title: 'Targeted Tocilizumab Therapy',
        description: 'IL-6 receptor antagonist therapy promptly resolves inflammation',
        status: 'Targeted immune reversal',
        statusType: 'success',
        illustrationKey: 'car-t-tocilizumab-therapy'
      }
    ]
  },
  'bone-marrow-transplantation-versus-car-t-therapy': {
    title: 'Comparative Treatment Decision: BMT vs CAR-T',
    takeaway: 'Personalised genomic profiling and donor availability determine whether cellular immunotherapy or stem cell transplantation offers superior cure rates.',
    steps: [
      {
        number: '1',
        title: 'Disease & Genetic Profiling',
        description: 'Cytogenetics, remission depth and previous therapy lines evaluated',
        status: 'Oncological baseline stratification',
        statusType: 'info',
        illustrationKey: 'bmt-vs-cart-profiling'
      },
      {
        number: '2',
        title: 'Donor Availability Check',
        description: 'Full HLA-matched sibling or registry donor search performed for BMT',
        status: 'Transplant feasibility check',
        statusType: 'warning',
        illustrationKey: 'bmt-vs-cart-donor-search'
      },
      {
        number: '3',
        title: 'T-Cell Viability Evaluation',
        description: 'Assessment of patient autologous lymphocytes for CAR-T manufacture',
        status: 'Cellular fitness testing',
        statusType: 'alert',
        illustrationKey: 'bmt-vs-cart-tcell-viability'
      },
      {
        number: '4',
        title: 'Personalised Pathway Selection',
        description: 'Multidisciplinary consensus directs patient to optimal curative modality',
        status: 'Targeted therapy initiation',
        statusType: 'success',
        illustrationKey: 'bmt-vs-cart-pathway-selection'
      }
    ]
  },

  // === NEUROLOGY (5) ===
  'understanding-parkinsons-disease': {
    title: 'Parkinson\'s Neurodegenerative Pathophysiology & Management',
    takeaway: 'Restoring dopamine transmission through levodopa and targeted Deep Brain Stimulation restores motor fluency and tremor control.',
    steps: [
      {
        number: '1',
        title: 'Substantia Nigra Degeneration',
        description: 'Progressive loss of dopamine-producing neurons in the midbrain',
        status: 'Neurochemical dopaminergic deficit',
        statusType: 'warning',
        illustrationKey: 'parkinsons-substantia-nigra'
      },
      {
        number: '2',
        title: 'Basal Ganglia Circuit Imbalance',
        description: 'Motor regulatory pathways misfire, causing resting tremor and rigidity',
        status: 'Neural circuit dysregulation',
        statusType: 'alert',
        illustrationKey: 'parkinsons-basal-ganglia'
      },
      {
        number: '3',
        title: 'Dopaminergic Pharmacotherapy',
        description: 'Levodopa and dopamine agonists compensate for neurotransmitter deficit',
        status: 'Medical symptom stabilization',
        statusType: 'info',
        illustrationKey: 'parkinsons-dopamine-therapy'
      },
      {
        number: '4',
        title: 'Deep Brain Stimulation (DBS)',
        description: 'Subthalamic nucleus electrodes deliver micro-pulses to normalize motor loops',
        status: 'Surgical neuromodulation control',
        statusType: 'success',
        illustrationKey: 'parkinsons-dbs-modulation'
      }
    ]
  },
  'brain-haemorrhage-warning-signs-and-emergency-treatment': {
    title: 'Acute Brain Haemorrhage Emergency Pathway',
    takeaway: 'Hyperacute CT neuroimaging and prompt blood pressure reduction or hematoma evacuation minimise secondary intracranial injury.',
    steps: [
      {
        number: '1',
        title: 'Sudden Vascular Rupture',
        description: 'Weakened cerebral vessel ruptures, leaking blood into brain parenchyma',
        status: 'Acute hemorrhagic event',
        statusType: 'danger',
        illustrationKey: 'haemorrhage-vascular-rupture'
      },
      {
        number: '2',
        title: 'Mass Effect & Intracranial Pressure',
        description: 'Expanding hematoma compresses surrounding brain structures',
        status: 'Intracranial hypertension',
        statusType: 'alert',
        illustrationKey: 'haemorrhage-mass-effect'
      },
      {
        number: '3',
        title: 'Emergency Non-Contrast Head CT',
        description: 'Rapid scan differentiates hemorrhagic from ischemic stroke instantly',
        status: 'Urgent diagnostic imaging',
        statusType: 'info',
        illustrationKey: 'haemorrhage-urgent-head-ct'
      },
      {
        number: '4',
        title: 'Surgical Evacuation / Coiling',
        description: 'Minimally invasive hematoma drainage or endovascular aneurysm repair',
        status: 'Decompression & hemostasis',
        statusType: 'success',
        illustrationKey: 'haemorrhage-surgical-evacuation'
      }
    ]
  },
  'brain-tumours-symptoms-and-treatment-options': {
    title: 'Brain Tumour Diagnostic & Therapeutic Modalities',
    takeaway: 'Combining awake craniotomy with stereotactic radiotherapy delivers comprehensive tumor control while safeguarding speech and motor skills.',
    steps: [
      {
        number: '1',
        title: 'Mass Effect & Peritumoral Edema',
        description: 'Tumour growth displaces brain tissue, causing headaches and seizures',
        status: 'Localized cerebral compression',
        statusType: 'warning',
        illustrationKey: 'tumour-mass-effect-edema'
      },
      {
        number: '2',
        title: 'Functional MRI & Tractography',
        description: 'Diffusion tensor imaging reveals crucial motor and language white matter tracts',
        status: 'Advanced functional tractography',
        statusType: 'info',
        illustrationKey: 'tumour-functional-mri'
      },
      {
        number: '3',
        title: 'Microsurgical Maximum Resection',
        description: 'Fluorescence-guided surgery removes the contrast-enhancing lesion',
        status: 'Microscopic oncological excision',
        statusType: 'alert',
        illustrationKey: 'tumour-microsurgical-resection'
      },
      {
        number: '4',
        title: 'Targeted Stereotactic Radiotherapy',
        description: 'CyberKnife or Gamma Knife delivers lethal radiation to residual margins',
        status: 'Adjuvant focal irradiation',
        statusType: 'success',
        illustrationKey: 'tumour-stereotactic-radiation'
      }
    ]
  },
  'alzheimers-disease-and-dementia-explained': {
    title: 'Alzheimer\'s Neuropathology & Cognitive Support Continuum',
    takeaway: 'Early biomarker detection and multi-modal cognitive therapy preserve daily living independence and delay memory loss.',
    steps: [
      {
        number: '1',
        title: 'Amyloid Beta Plaque Accumulation',
        description: 'Misfolded proteins form dense toxic plaques between brain neurons',
        status: 'Initial extracellular pathology',
        statusType: 'warning',
        illustrationKey: 'alzheimers-amyloid-plaques'
      },
      {
        number: '2',
        title: 'Tau Neurofibrillary Tangles',
        description: 'Hyperphosphorylated tau collapses internal cellular transport within axons',
        status: 'Intracellular structural failure',
        statusType: 'alert',
        illustrationKey: 'alzheimers-tau-tangles'
      },
      {
        number: '3',
        title: 'Synaptic Loss & Hippocampal Atrophy',
        description: 'Neurodegeneration shrinks memory centers in temporal lobes',
        status: 'Progressive memory compromise',
        statusType: 'danger',
        illustrationKey: 'alzheimers-hippocampal-atrophy'
      },
      {
        number: '4',
        title: 'Integrated Cognitive Rehabilitation',
        description: 'Cholinesterase inhibitors, NMDA regulators and neurocognitive therapies',
        status: 'Functional support & neuroprotection',
        statusType: 'success',
        illustrationKey: 'alzheimers-cognitive-rehab'
      }
    ]
  },
  'understanding-migraine-and-chronic-headaches': {
    title: 'Migraine Neurovascular Cascade & Targeted Abortive Therapy',
    takeaway: 'Blocking CGRP receptors and neurogenic inflammation halts migraine progression before central sensitization takes hold.',
    steps: [
      {
        number: '1',
        title: 'Cortical Spreading Depression',
        description: 'Slow wave of depolarizing electrical activity propagates across the brain',
        status: 'Neuro-electrical aura trigger',
        statusType: 'info',
        illustrationKey: 'migraine-cortical-depression'
      },
      {
        number: '2',
        title: 'Trigeminal Sensory Activation',
        description: 'Trigeminovascular neurons release inflammatory neuropeptides (CGRP, SP)',
        status: 'Neurogenic vascular inflammation',
        statusType: 'warning',
        illustrationKey: 'migraine-trigeminal-activation'
      },
      {
        number: '3',
        title: 'Meningeal Vessel Dilation',
        description: 'Severe throbbing pain develops as dural blood vessels painfully dilate',
        status: 'Acute pulsatile cephalea',
        statusType: 'alert',
        illustrationKey: 'migraine-vessel-dilation'
      },
      {
        number: '4',
        title: 'Targeted CGRP Receptor Blockade',
        description: 'Gepants and monoclonal antibodies block CGRP binding to abort attacks',
        status: 'Therapeutic pain termination',
        statusType: 'success',
        illustrationKey: 'migraine-cgrp-blockade'
      }
    ]
  },

  // === ORTHOPEDICS (3) ===
  'minimally-invasive-hip-replacement': {
    title: 'Minimally Invasive Direct Anterior Hip Replacement',
    takeaway: 'Preserving muscular attachments through the direct anterior approach enables immediate post-operative weight-bearing and faster recovery.',
    steps: [
      {
        number: '1',
        title: 'Intermuscular Interval Access',
        description: '7-10cm incision between tensor fasciae latae and sartorius muscles',
        status: 'Muscle-sparing surgical plane',
        statusType: 'info',
        illustrationKey: 'mi-hip-intermuscular-access'
      },
      {
        number: '2',
        title: 'Arthritic Joint Capsule Exposure',
        description: 'Damaged femoral head is osteotomised without cutting abductor tendons',
        status: 'Anatomical exposure without detachment',
        statusType: 'warning',
        illustrationKey: 'mi-hip-capsule-exposure'
      },
      {
        number: '3',
        title: 'Precision Component Placement',
        description: 'Titanium cup and ceramic liner positioned with fluoroscopic guidance',
        status: 'Rigid press-fit fixation',
        statusType: 'alert',
        illustrationKey: 'mi-hip-component-placement'
      },
      {
        number: '4',
        title: 'Same-Day Mobilisation',
        description: 'Intact muscles allow patient to stand and walk within 4 hours of surgery',
        status: 'Rapid recovery & stability',
        statusType: 'success',
        illustrationKey: 'mi-hip-same-day-mobilisation'
      }
    ]
  },
  'shoulder-replacement-who-needs-it': {
    title: 'Anatomic vs Reverse Shoulder Arthroplasty',
    takeaway: 'Reverse shoulder replacement uses the deltoid muscle to power arm elevation when rotator cuff tendons are irremediably torn.',
    steps: [
      {
        number: '1',
        title: 'Glenohumeral Cartilage Loss',
        description: 'Severe bone-on-bone arthritis with severe loss of overhead range of motion',
        status: 'End-stage joint degeneration',
        statusType: 'warning',
        illustrationKey: 'shoulder-cartilage-loss'
      },
      {
        number: '2',
        title: 'Rotator Cuff Assessment',
        description: 'MRI confirms whether supraspinatus and infraspinatus tendons are functional',
        status: 'Cuff integrity evaluation',
        statusType: 'info',
        illustrationKey: 'shoulder-cuff-assessment'
      },
      {
        number: '3',
        title: 'Reverse Ball & Socket Inversion',
        description: 'Glenosphere attached to glenoid socket; cup fitted to humeral shaft',
        status: 'Biomechanic center-of-rotation shift',
        statusType: 'alert',
        illustrationKey: 'shoulder-reverse-inversion'
      },
      {
        number: '4',
        title: 'Deltoid-Powered Elevation',
        description: 'Deltoid muscle effortlessly raises the arm without requiring rotator cuff',
        status: 'Functional range restoration',
        statusType: 'success',
        illustrationKey: 'shoulder-deltoid-elevation'
      }
    ]
  },
  'sports-injuries-and-their-treatment': {
    title: 'Athletic Sports Injury Management & Arthroscopic Repair',
    takeaway: 'Early clinical imaging and minimally invasive arthroscopy restore structural joint stability and prevent chronic post-traumatic osteoarthritis.',
    steps: [
      {
        number: '1',
        title: 'Acute Ligament / Meniscal Strain',
        description: 'Sudden pivot-twist deceleration tears joint cartilage or stabilizing bands',
        status: 'Acute mechanical injury',
        statusType: 'danger',
        illustrationKey: 'sports-acute-strain'
      },
      {
        number: '2',
        title: 'High-Resolution 3T MRI Scan',
        description: 'Detailed MRI defines tear grade, chondral lesions and bone bruising',
        status: 'Precision soft-tissue imaging',
        statusType: 'info',
        illustrationKey: 'sports-3t-mri-scan'
      },
      {
        number: '3',
        title: 'Keyhole Arthroscopic Repair',
        description: '4mm camera and shaver re-anchor torn labrum or reconstruct ligament',
        status: 'Minimally invasive repair',
        statusType: 'alert',
        illustrationKey: 'sports-arthroscopic-repair'
      },
      {
        number: '4',
        title: 'Targeted Sports Biomechanics Rehab',
        description: 'Kinetic chain strengthening and neuromuscular proprioception training',
        status: 'Full athletic return',
        statusType: 'success',
        illustrationKey: 'sports-biomechanics-rehab'
      }
    ]
  },

  // === SPINE SURGERY (6) ===
  'when-is-spine-surgery-necessary': {
    title: 'Spine Surgical Decision Algorithm: Conservative to Operative',
    takeaway: 'Progressive neurological deficits or intractable radiculopathy indicate prompt surgical decompression before nerve root damage becomes permanent.',
    steps: [
      {
        number: '1',
        title: 'Conservative Physical Therapy',
        description: '6-8 weeks of core stabilization, NSAIDs and posture modification',
        status: 'Non-surgical initial care',
        statusType: 'info',
        illustrationKey: 'spine-conservative-therapy'
      },
      {
        number: '2',
        title: 'Diagnostic Dynamic MRI & X-Ray',
        description: 'Flexion-extension views assess structural instability and canal narrowing',
        status: 'Dynamic structural evaluation',
        statusType: 'warning',
        illustrationKey: 'spine-dynamic-mri'
      },
      {
        number: '3',
        title: 'Neurological Deficit Evaluation',
        description: 'Foot drop, loss of reflexes, or bowel/bladder red flags (cauda equina)',
        status: 'Urgent operative trigger',
        statusType: 'danger',
        illustrationKey: 'spine-neuro-deficit-eval'
      },
      {
        number: '4',
        title: 'Minimally Invasive Intervention',
        description: 'Tubular microdiscectomy or motion-preserving dynamic stabilization',
        status: 'Targeted surgical relief',
        statusType: 'success',
        illustrationKey: 'spine-mi-intervention'
      }
    ]
  },
  'total-disc-replacement-how-does-it-work': {
    title: 'Artificial Total Disc Replacement (TDR) Mechanism',
    takeaway: 'Artificial disc replacement relieves nerve impingement while preserving natural spinal motion, avoiding adjacent segment degeneration.',
    steps: [
      {
        number: '1',
        title: 'Degenerated Disc Decompression',
        description: 'Collapsed, dehydrated disc material is completely excised through anterior access',
        status: 'Total anterior discectomy',
        statusType: 'warning',
        illustrationKey: 'tdr-disc-decompression'
      },
      {
        number: '2',
        title: 'Vertebral Endplate Preparation',
        description: 'Endplates are precision-milled down to vascular subchondral bone',
        status: 'Endplate seating preparation',
        statusType: 'info',
        illustrationKey: 'tdr-endplate-prep'
      },
      {
        number: '3',
        title: 'Prosthetic Disc Implantation',
        description: 'Cobalt-chromium plates with ultra-high molecular weight core are seated',
        status: 'Motion-preserving implant seated',
        statusType: 'alert',
        illustrationKey: 'tdr-prosthetic-implantation'
      },
      {
        number: '4',
        title: 'Multi-Axis Spinal Mobility',
        description: 'Artificial ball-and-socket allows normal flexion, extension and axial rotation',
        status: 'Full segmental motion restored',
        statusType: 'success',
        illustrationKey: 'tdr-multi-axis-mobility'
      }
    ]
  },
  'understanding-scoliosis': {
    title: 'Scoliosis Deformity Assessment & Dual-Rod Correction',
    takeaway: 'Early scoliosis detection allows bracing for moderate curves and 3D derotation correction with titanium rods for severe curvatures.',
    steps: [
      {
        number: '1',
        title: 'Asymmetrical Lateral Curvature',
        description: 'Spine curves sideways with rotational twisting of ribs and shoulders',
        status: 'Truncal asymmetry detection',
        statusType: 'warning',
        illustrationKey: 'scoliosis-lateral-curvature'
      },
      {
        number: '2',
        title: 'Full-Spine EOS & Cobb Angle',
        description: 'Low-dose EOS radiography measures the exact coronal Cobb angle',
        status: 'Precision 3D angle calculation',
        statusType: 'info',
        illustrationKey: 'scoliosis-eos-cobb-angle'
      },
      {
        number: '3',
        title: 'Segmental Pedicle Screw Fixation',
        description: 'Titanium screws placed bilaterally across each deformed vertebra',
        status: 'Multi-level segmental anchor',
        statusType: 'alert',
        illustrationKey: 'scoliosis-pedicle-screw-fixation'
      },
      {
        number: '4',
        title: 'Derotation & Coronal Alignment',
        description: 'Contoured rods derotate spine back into neutral anatomical balance',
        status: 'Truncal symmetry restoration',
        statusType: 'success',
        illustrationKey: 'scoliosis-derotation-alignment'
      }
    ]
  },
  'sciatica-causes-symptoms-and-treatment': {
    title: 'Sciatic Nerve Compression & Microdiscectomy Pathway',
    takeaway: 'Relieving herniated disc pressure on the L4-S1 nerve roots stops shooting leg pain and restores normal motor power.',
    steps: [
      {
        number: '1',
        title: 'Nucleus Pulposus Extrusion',
        description: 'Disc jelly breaks through the outer annulus into the spinal canal',
        status: 'Mechanical disc herniation',
        statusType: 'warning',
        illustrationKey: 'sciatica-nucleus-extrusion'
      },
      {
        number: '2',
        title: 'Nerve Root Chemical Irritation',
        description: 'Disc enzymes inflame passing nerve root, sending pain down the leg',
        status: 'Radicular inflammation',
        statusType: 'danger',
        illustrationKey: 'sciatica-nerve-irritation'
      },
      {
        number: '3',
        title: 'Tubular Keyhole Access',
        description: '16mm dilating tube guided under fluoroscopy directly over nerve',
        status: 'Targeted micro-corridor',
        statusType: 'info',
        illustrationKey: 'sciatica-tubular-access'
      },
      {
        number: '4',
        title: 'Fragment Excision & Decompression',
        description: 'Herniated disc fragment removed; nerve root is visibly relaxed',
        status: 'Full neural decompression',
        statusType: 'success',
        illustrationKey: 'sciatica-fragment-excision'
      }
    ]
  },
  'cervical-spondylosis-and-neck-pain': {
    title: 'Cervical Spondylosis Progression & ACDF Treatment',
    takeaway: 'Anterior cervical discectomy and fusion (ACDF) stabilizes cervical spine segments and frees pinched spinal cord and nerve roots.',
    steps: [
      {
        number: '1',
        title: 'Disc Dehydration & Height Loss',
        description: 'Cervical intervertebral discs dry out, bringing vertebrae closer together',
        status: 'Degenerative disc thinning',
        statusType: 'warning',
        illustrationKey: 'cervical-disc-dehydration'
      },
      {
        number: '2',
        title: 'Uncovertebral Osteophyte Spurs',
        description: 'Bone spurs grow into neural foramina, pinching passing arm nerves',
        status: 'Foraminal stenosis & radiculopathy',
        statusType: 'alert',
        illustrationKey: 'cervical-osteophyte-spurs'
      },
      {
        number: '3',
        title: 'Anterior Discectomy & Bone Spur Removal',
        description: 'Microscope-assisted removal of offending disc and calcified spurs',
        status: 'Complete spinal cord decompression',
        statusType: 'info',
        illustrationKey: 'cervical-anterior-discectomy'
      },
      {
        number: '4',
        title: 'Interbody PEEK Cage & Plate Fusion',
        description: 'Titanium or PEEK cage filled with bone graft locks vertebrae solidly',
        status: 'Rigid cervical fusion',
        statusType: 'success',
        illustrationKey: 'cervical-peek-cage-fusion'
      }
    ]
  },
  'spinal-stenosis-symptoms-and-treatment': {
    title: 'Lumbar Spinal Stenosis & Tubular Decompression',
    takeaway: 'Minimally invasive over-the-top bilateral decompression frees compressed cauda equina nerves through a single unilateral portal.',
    steps: [
      {
        number: '1',
        title: 'Hypertrophic Ligamentum Flavum',
        description: 'Thickened yellow ligament and facet arthrosis squeeze spinal canal',
        status: 'Central canal constriction',
        statusType: 'warning',
        illustrationKey: 'stenosis-ligamentum-hypertrophy'
      },
      {
        number: '2',
        title: 'Neurogenic Claudication',
        description: 'Walking produces progressive numbness, cramping and heaviness in both legs',
        status: 'Exercise-induced nerve ischemia',
        statusType: 'danger',
        illustrationKey: 'stenosis-neurogenic-claudication'
      },
      {
        number: '3',
        title: 'Over-the-Top Unilateral Corridor',
        description: 'Tubular retractor placed on one side; microscope tilted across midline',
        status: 'Bilateral decompression access',
        statusType: 'info',
        illustrationKey: 'stenosis-over-the-top-access'
      },
      {
        number: '4',
        title: 'Thecal Sac Pulsatility Restoration',
        description: 'Thickened ligament shaved away; dural sac expands and pulsates freely',
        status: 'Restored spinal canal diameter',
        statusType: 'success',
        illustrationKey: 'stenosis-thecal-sac-pulsatility'
      }
    ]
  },

  // === HAIR TRANSPLANTATION (6) ===
  'what-causes-hair-loss': {
    title: 'Androgenetic Alopecia Mechanism & DHT Miniaturization',
    takeaway: 'Targeted anti-androgen therapy blocks 5-alpha reductase, preventing dihydrotestosterone from choking genetically sensitive hair follicles.',
    steps: [
      {
        number: '1',
        title: '5-Alpha Reductase Conversion',
        description: 'Enzyme converts circulating testosterone into dihydrotestosterone (DHT)',
        status: 'Hormonal mediator synthesis',
        statusType: 'info',
        illustrationKey: 'hair-5ar-conversion'
      },
      {
        number: '2',
        title: 'Follicular Receptor Binding',
        description: 'DHT binds androgen receptors on dermal papillae of sensitive follicles',
        status: 'Receptor complex activation',
        statusType: 'warning',
        illustrationKey: 'hair-receptor-binding'
      },
      {
        number: '3',
        title: 'Progressive Miniaturization',
        description: 'Anagen growth cycle shortens; hair strands become progressively thinner',
        status: 'Follicular diameter reduction',
        statusType: 'alert',
        illustrationKey: 'hair-miniaturization'
      },
      {
        number: '4',
        title: 'Vellus Hair & Latency',
        description: 'Thick terminal hairs convert to microscopic vellus hairs before dormancy',
        status: 'Terminal-to-vellus transition',
        statusType: 'danger',
        illustrationKey: 'hair-vellus-latency'
      }
    ]
  },
  'who-is-a-suitable-candidate-for-hair-transplant': {
    title: 'Donor Area Evaluation & Transplant Suitability Matrix',
    takeaway: 'High occipital hair density and a stabilized hair loss pattern ensure lifelong, natural-looking coverage.',
    steps: [
      {
        number: '1',
        title: 'Trichoscopic Donor Density Scan',
        description: 'Digital dermatoscope measures follicular units per cm² in safe donor zone',
        status: 'Donor reserve quantification',
        statusType: 'info',
        illustrationKey: 'hair-trichoscopy-density'
      },
      {
        number: '2',
        title: 'Hair Calibre & Texture Assessment',
        description: 'Coarse, wavy hair provides significantly greater optical coverage than fine hair',
        status: 'Shaft diameter measurement',
        statusType: 'warning',
        illustrationKey: 'hair-calibre-texture'
      },
      {
        number: '3',
        title: 'Norwood Pattern Stabilization',
        description: 'Medical stabilization ensures future recession does not isolate transplanted zones',
        status: 'Long-term pattern stability',
        statusType: 'alert',
        illustrationKey: 'hair-norwood-stabilization'
      },
      {
        number: '4',
        title: 'Realistic Coverage Blue-Printing',
        description: 'Conservative, age-appropriate hairline design agreed with patient',
        status: 'Surgical design approval',
        statusType: 'success',
        illustrationKey: 'hair-coverage-blueprinting'
      }
    ]
  },
  'understanding-hair-transplant-grafts': {
    title: 'Follicular Unit Graft Architecture & Anatomical Grading',
    takeaway: 'Meticulous graft segregation into 1-hair, 2-hair, and 3-hair units ensures seamless soft transitional hairlines and dense crown volume.',
    steps: [
      {
        number: '1',
        title: 'Natural Follicular Unit Grouping',
        description: 'Hair naturally emerges from scalp in clusters of 1, 2, 3 or 4 hairs',
        status: 'Anatomical unit structure',
        statusType: 'info',
        illustrationKey: 'hair-graft-grouping'
      },
      {
        number: '2',
        title: 'Stereo-Microscopic Dissection',
        description: 'Chilled Petri dishes and 20x magnification ensure zero transection',
        status: 'Microscopic graft refinement',
        statusType: 'warning',
        illustrationKey: 'hair-stereo-dissection'
      },
      {
        number: '3',
        title: 'Single-Hair Frontal Units',
        description: 'Finest 1-hair grafts reserved for soft, feathered irregular hairline border',
        status: 'Aesthetic zone distribution',
        statusType: 'alert',
        illustrationKey: 'hair-single-hair-units'
      },
      {
        number: '4',
        title: 'Multi-Hair High-Density Units',
        description: 'Robust 3-to-4 hair units strategically packed behind hairline and crown',
        status: 'Optical density core',
        statusType: 'success',
        illustrationKey: 'hair-multi-hair-units'
      }
    ]
  },
  'common-myths-about-hair-transplantation': {
    title: 'Evidence-Based Facts vs Common Hair Transplant Myths',
    takeaway: 'Transplanted occipital follicles retain their lifelong genetic immunity to DHT, ensuring permanent, natural hair growth.',
    steps: [
      {
        number: '1',
        title: 'Myth: Hair Loss Comes from Washing',
        description: 'Fact: Shed hairs in the shower are already in the telogen resting phase',
        status: 'Physiological shedding clarification',
        statusType: 'info',
        illustrationKey: 'hair-myth-washing'
      },
      {
        number: '2',
        title: 'Myth: Transplanted Hair Falls Out',
        description: 'Fact: Occipital donor follicles retain lifelong genetic DHT resistance',
        status: 'Donor dominance permanence',
        statusType: 'success',
        illustrationKey: 'hair-myth-permanence'
      },
      {
        number: '3',
        title: 'Myth: Surgery is Unbearably Painful',
        description: 'Fact: Tumescent local anaesthesia with needle-free jet numbing is painless',
        status: 'Anesthetic comfort reality',
        statusType: 'warning',
        illustrationKey: 'hair-myth-anesthesia'
      },
      {
        number: '4',
        title: 'Myth: Results are Instantly Visible',
        description: 'Fact: Shock loss occurs at month 1; dense natural growth begins at month 4-6',
        status: 'Regrowth timeline expectation',
        statusType: 'alert',
        illustrationKey: 'hair-myth-regrowth'
      }
    ]
  },
  'hair-loss-in-men-and-women': {
    title: 'Norwood (Male) vs Ludwig (Female) Hair Loss Patterns',
    takeaway: 'Recognizing diffuse central thinning versus frontal bitemporal recession directs gender-tailored hormonal and surgical interventions.',
    steps: [
      {
        number: '1',
        title: 'Male Pattern: Bitemporal Recession',
        description: 'Hairline recedes in M-shape with thinning over vertex crown',
        status: 'Androgenetic male pattern',
        statusType: 'warning',
        illustrationKey: 'hair-male-norwood-pattern'
      },
      {
        number: '2',
        title: 'Female Pattern: Diffuse Central Parting',
        description: 'Frontal hairline preserved while central parting line widens (Ludwig)',
        status: 'Diffuse female pattern',
        statusType: 'alert',
        illustrationKey: 'hair-female-ludwig-pattern'
      },
      {
        number: '3',
        title: 'Hormonal & Ferritin Diagnostic Workup',
        description: 'Thyroid, iron panel, DHEA-S and PCOS profiling for female loss',
        status: 'Endocrine panel assessment',
        statusType: 'info',
        illustrationKey: 'hair-hormonal-ferritin-workup'
      },
      {
        number: '4',
        title: 'Targeted Gender-Specific Care',
        description: 'Oral finasteride/dutasteride for men; spironolactone/PRP/minoxidil for women',
        status: 'Tailored therapeutic response',
        statusType: 'success',
        illustrationKey: 'hair-gender-specific-care'
      }
    ]
  },
  'hair-transplant-aftercare': {
    title: 'Post-Operative Graft Care & Regrowth Cycle',
    takeaway: 'Meticulous saline spraying in the first 72 hours and gentle washing ensure 98%+ graft survival through the permanent regrowth cycle.',
    steps: [
      {
        number: '1',
        title: 'Days 1-3: Sterile Saline Hydration',
        description: 'Frequent saline misting keeps delicate graft crusts soft and hydrated',
        status: 'Critical graft survival window',
        statusType: 'info',
        illustrationKey: 'hair-aftercare-saline-spray'
      },
      {
        number: '2',
        title: 'Days 4-10: Gentle Cup Washing',
        description: 'Foam baby shampoo applied without rubbing to gently rinse crusts away',
        status: 'Gentle scabbing clearance',
        statusType: 'warning',
        illustrationKey: 'hair-aftercare-gentle-wash'
      },
      {
        number: '3',
        title: 'Weeks 2-6: Expected Shock Loss',
        description: 'Hair shafts shed as follicles enter temporary resting phase (normal)',
        status: 'Catagen shedding phase',
        statusType: 'alert',
        illustrationKey: 'hair-aftercare-shock-loss'
      },
      {
        number: '4',
        title: 'Months 4-12: Permanent Anagen Growth',
        description: 'Thick, permanent hair shafts emerge and mature into lifelong coverage',
        status: 'Lifelong terminal growth',
        statusType: 'success',
        illustrationKey: 'hair-aftercare-permanent-growth'
      }
    ]
  },

  // === WEIGHT LOSS SURGERY (5) ===
  'understanding-obesity-and-its-health-risks': {
    title: 'Visceral Adiposity & Metabolic Cascade Pathophysiology',
    takeaway: 'Excess visceral fat triggers chronic low-grade vascular inflammation and insulin resistance, driving cardiometabolic complications.',
    steps: [
      {
        number: '1',
        title: 'Visceral Fat Accumulation',
        description: 'Deep abdominal adipocytes expand around liver, pancreas and mesentery',
        status: 'Visceral adipocyte hypertrophy',
        statusType: 'warning',
        illustrationKey: 'obesity-visceral-fat'
      },
      {
        number: '2',
        title: 'Adipokine & Cytokine Release',
        description: 'Fat cells secrete inflammatory TNF-alpha, IL-6 and free fatty acids',
        status: 'Systemic low-grade inflammation',
        statusType: 'alert',
        illustrationKey: 'obesity-adipokine-release'
      },
      {
        number: '3',
        title: 'Receptor Insulin Resistance',
        description: 'Muscles and liver fail to take up glucose, raising insulin and blood sugar',
        status: 'Metabolic syndrome onset',
        statusType: 'danger',
        illustrationKey: 'obesity-insulin-resistance'
      },
      {
        number: '4',
        title: 'Multi-Organ End-Stage Risks',
        description: 'Accelerated coronary atherosclerosis, NASH cirrhosis and sleep apnea',
        status: 'Cardiometabolic disease burden',
        statusType: 'danger',
        illustrationKey: 'obesity-multiorgan-risks'
      }
    ]
  },
  'who-may-benefit-from-bariatric-surgery': {
    title: 'Bariatric Candidate Clinical Triaging & Metabolic Clearance',
    takeaway: 'Patients with BMI ≥35 with comorbidities (or BMI ≥40) achieve sustained diabetes remission and dramatic risk reduction through metabolic surgery.',
    steps: [
      {
        number: '1',
        title: 'BMI & Comorbidity Stratification',
        description: 'Verification of BMI ≥35 with type 2 diabetes, sleep apnea or hypertension',
        status: 'Clinical eligibility confirmation',
        statusType: 'info',
        illustrationKey: 'bariatric-bmi-stratification'
      },
      {
        number: '2',
        title: 'Upper GI Endoscopy & Ultrasound',
        description: 'Exclusion of hiatal hernia, H. pylori infection and fatty liver grading',
        status: 'Gastrointestinal anatomy baseline',
        statusType: 'warning',
        illustrationKey: 'bariatric-endoscopy-ultrasound'
      },
      {
        number: '3',
        title: 'Psychological & Nutritional Readiness',
        description: 'Dietitian counselling confirms patient readiness for lifelong eating changes',
        status: 'Behavioural readiness assessment',
        statusType: 'alert',
        illustrationKey: 'bariatric-psycho-nutritional'
      },
      {
        number: '4',
        title: 'Targeted Metabolic Procedure Match',
        description: 'Matching patient profile to Sleeve Gastrectomy, Gastric Bypass or MGB',
        status: 'Tailored surgery selection',
        statusType: 'success',
        illustrationKey: 'bariatric-procedure-match'
      }
    ]
  },
  'bariatric-surgery-versus-lifestyle-management': {
    title: 'Hormonal Reset: Metabolic Surgery vs Calorie Restriction',
    takeaway: 'Bariatric surgery permanently resets hypothalamic hunger signaling by suppressing ghrelin and elevating GLP-1 and PYY satiety peptides.',
    steps: [
      {
        number: '1',
        title: 'Dieting: The Starvation Response',
        description: 'Calorie restriction triggers rising ghrelin and a plummeting metabolic rate',
        status: 'Diet-induced metabolic slowdown',
        statusType: 'warning',
        illustrationKey: 'bariatric-starvation-response'
      },
      {
        number: '2',
        title: 'Fundus Resection / Ghrelin Drop',
        description: 'Excision of the stomach fundus slashes ghrelin levels by over 80%',
        status: 'Hunger hormone suppression',
        statusType: 'alert',
        illustrationKey: 'bariatric-ghrelin-drop'
      },
      {
        number: '3',
        title: 'Incretin (GLP-1 / PYY) Surges',
        description: 'Rapid food transit to distal bowel stimulates profound natural satiety peptides',
        status: 'Incretin metabolic boost',
        statusType: 'info',
        illustrationKey: 'bariatric-incretin-surges'
      },
      {
        number: '4',
        title: 'Long-Term Set-Point Reset',
        description: 'Brain body-weight set point lowers, enabling sustained 70%+ excess weight loss',
        status: 'Permanent metabolic reset',
        statusType: 'success',
        illustrationKey: 'bariatric-setpoint-reset'
      }
    ]
  },
  'possible-complications-and-precautions-after-bariatric-surgery': {
    title: 'Bariatric Safety Protocols & Staple-Line Protection',
    takeaway: 'Intraoperative leak testing and strict adherence to the staged liquid-to-solid progression protect surgical staple lines and prevent dumping syndrome.',
    steps: [
      {
        number: '1',
        title: 'Intraoperative Methylene Blue Leak Test',
        description: 'High-pressure dye testing under laparoscopy ensures staple line is 100% airtight',
        status: 'Immediate surgical seal verification',
        statusType: 'info',
        illustrationKey: 'bariatric-leak-test'
      },
      {
        number: '2',
        title: 'Early Mobilisation & DVT Prophylaxis',
        description: 'Walking within 3 hours and pneumatic compression calves prevent blood clots',
        status: 'Venous thromboembolism protection',
        statusType: 'warning',
        illustrationKey: 'bariatric-dvt-prophylaxis'
      },
      {
        number: '3',
        title: 'Avoiding Simple Sugars (Anti-Dumping)',
        description: 'Slow eating and zero high-sugar fluids prevent hyperosmolar reactive dumping',
        status: 'Nutritional tolerance control',
        statusType: 'alert',
        illustrationKey: 'bariatric-anti-dumping'
      },
      {
        number: '4',
        title: 'Prophylactic Gallstone Ultrasound',
        description: 'Ursodeoxycholic acid therapy prevents gallstones during rapid weight drop',
        status: 'Biliary protection regimen',
        statusType: 'success',
        illustrationKey: 'bariatric-gallstone-prevention'
      }
    ]
  },
  'long-term-lifestyle-changes-after-bariatric-surgery': {
    title: 'Long-Term Bariatric Nutrition & Fitness Continuum',
    takeaway: 'Daily chewable bariatric multivitamins and 60-80g of high-biological-value protein protect muscle mass while body fat rapidly melts away.',
    steps: [
      {
        number: '1',
        title: 'Protein-First Meal Strategy',
        description: 'Consuming 60-80 grams of high-protein foods first at every small meal',
        status: 'Lean muscle mass preservation',
        statusType: 'info',
        illustrationKey: 'bariatric-protein-first'
      },
      {
        number: '2',
        title: 'Daily Micronutrient Supplementation',
        description: 'Lifelong bariatric vitamins: iron, calcium citrate, vitamin D and B12',
        status: 'Deficiency prevention protocol',
        statusType: 'warning',
        illustrationKey: 'bariatric-micronutrient-supp'
      },
      {
        number: '3',
        title: 'Structured Hydration Timing',
        description: 'Drinking 2 liters of water daily between meals (never during food)',
        status: 'Pouch volume preservation',
        statusType: 'alert',
        illustrationKey: 'bariatric-hydration-timing'
      },
      {
        number: '4',
        title: 'Progressive Resistance Training',
        description: '150 minutes weekly of strength workouts to elevate basal metabolic rate',
        status: 'Lifelong fitness maintenance',
        statusType: 'success',
        illustrationKey: 'bariatric-resistance-training'
      }
    ]
  },

  // === IVF & REPRODUCTIVE MEDICINE (5) ===
  'understanding-infertility': {
    title: 'Dual-Partner Fertility Diagnostic Workup',
    takeaway: 'Simultaneous evaluation of ovarian reserve, tubal patency and semen parameters identifies treatable causes of subfertility.',
    steps: [
      {
        number: '1',
        title: 'Advanced Semen Analysis',
        description: 'Assessing sperm count, progressive motility, vitality and strict morphology',
        status: 'Male reproductive parameter check',
        statusType: 'info',
        illustrationKey: 'fertility-semen-analysis'
      },
      {
        number: '2',
        title: 'Ovarian Reserve (AMH & AFC)',
        description: 'Blood Anti-Müllerian Hormone and transvaginal Antral Follicle Count',
        status: 'Egg reserve quantification',
        statusType: 'warning',
        illustrationKey: 'fertility-ovarian-reserve'
      },
      {
        number: '3',
        title: 'Tubal Patency Testing (HSG / HyCoSy)',
        description: 'Contrast dye ultrasound confirms open, healthy fallopian tubes',
        status: 'Tubal transit verification',
        statusType: 'alert',
        illustrationKey: 'fertility-tubal-patency'
      },
      {
        number: '4',
        title: 'Targeted Conception Roadmap',
        description: 'Ovulation induction, IUI, or advanced IVF based on specific clinical findings',
        status: 'Personalised treatment plan',
        statusType: 'success',
        illustrationKey: 'fertility-treatment-roadmap'
      }
    ]
  },
  'understanding-embryo-freezing': {
    title: 'Ultra-Rapid Vitrification & Cryo-Storage Protocol',
    takeaway: 'Liquid nitrogen vitrification avoids ice crystal formation, achieving >95% embryo survival for future frozen embryo transfer (FET).',
    steps: [
      {
        number: '1',
        title: 'Blastocyst Quality Grading',
        description: 'Day 5-6 blastocysts evaluated under microscope for inner cell mass & trophectoderm',
        status: 'Embryological grading',
        statusType: 'info',
        illustrationKey: 'embryo-blastocyst-grading'
      },
      {
        number: '2',
        title: 'Cryoprotectant Dehydration',
        description: 'Embryo cells dehydrated in sucrose-cryoprotectant solution to extract water',
        status: 'Cellular cryoprotection',
        statusType: 'warning',
        illustrationKey: 'embryo-cryoprotectant-prep'
      },
      {
        number: '3',
        title: 'Flash-Freezing in Liquid Nitrogen',
        description: 'Instant immersion at -196°C transforms liquid into glass without ice crystals',
        status: 'Ultra-rapid vitrification',
        statusType: 'alert',
        illustrationKey: 'embryo-flash-freezing'
      },
      {
        number: '4',
        title: 'Secure Liquid Nitrogen Dewars',
        description: 'Stored in monitored cryogenic tanks ready for future thaw and transfer',
        status: 'Indefinite viable preservation',
        statusType: 'success',
        illustrationKey: 'embryo-cryo-dewars'
      }
    ]
  },
  'common-reasons-for-ivf-treatment': {
    title: 'Clinical Indications for In Vitro Fertilization (IVF)',
    takeaway: 'IVF directly overcomes mechanical, genetic and severe male-factor barriers to achieve healthy singleton pregnancies.',
    steps: [
      {
        number: '1',
        title: 'Tubal Factor Infertility',
        description: 'Blocked or damaged fallopian tubes prevent sperm from reaching egg naturally',
        status: 'Mechanical transit barrier',
        statusType: 'warning',
        illustrationKey: 'ivf-reason-tubal-factor'
      },
      {
        number: '2',
        title: 'Severe Male Factor (Oligozoospermia)',
        description: 'Low sperm count or poor motility overcome by ICSI micro-injection',
        status: 'Direct micromanipulation',
        statusType: 'alert',
        illustrationKey: 'ivf-reason-male-factor'
      },
      {
        number: '3',
        title: 'Endometriosis & Ovarian Scarring',
        description: 'Pelvic adhesions and inflammatory fluid toxic to natural fertilization bypassed',
        status: 'Inflammatory environment bypass',
        statusType: 'danger',
        illustrationKey: 'ivf-reason-endometriosis'
      },
      {
        number: '4',
        title: 'PGT-A Genetic Screening Need',
        description: 'Preventing chromosomal aneuploidies and inherited genetic disorders',
        status: 'Genetic embryo selection',
        statusType: 'success',
        illustrationKey: 'ivf-reason-pgta-genetics'
      }
    ]
  },
  'what-to-expect-during-ivf-treatment': {
    title: 'The Complete Step-by-Step IVF Treatment Timeline',
    takeaway: 'From daily hormone injections to ultrasound egg pickup and blastocyst transfer, each stage is monitored with precision.',
    steps: [
      {
        number: '1',
        title: 'Controlled Ovarian Stimulation',
        description: 'Daily FSH/LH injections stimulate multiple follicles to mature simultaneously',
        status: 'Follicular recruitment phase',
        statusType: 'info',
        illustrationKey: 'ivf-timeline-stimulation'
      },
      {
        number: '2',
        title: 'Ultrasound-Guided Oocyte Pickup',
        description: 'Gentle aspiration needle collects follicular fluid under short sedation',
        status: 'Egg retrieval procedure',
        statusType: 'warning',
        illustrationKey: 'ivf-timeline-oocyte-pickup'
      },
      {
        number: '3',
        title: 'Laboratory Fertilization & Culture',
        description: 'ICSI or standard insemination followed by 5 days in tri-gas incubators',
        status: 'Blastocyst development',
        statusType: 'alert',
        illustrationKey: 'ivf-timeline-lab-culture'
      },
      {
        number: '4',
        title: 'Soft-Catheter Embryo Transfer',
        description: 'Top-grade blastocyst placed gently into the uterine cavity under ultrasound',
        status: 'Uterine embryo transfer',
        statusType: 'success',
        illustrationKey: 'ivf-timeline-embryo-transfer'
      }
    ]
  },
  'emotional-and-physical-preparation-for-ivf': {
    title: 'Holistic IVF Preparation & Endometrial Priming',
    takeaway: 'Optimizing body composition, thyroid function, and uterine blood flow prepares the endometrium for successful embryo implantation.',
    steps: [
      {
        number: '1',
        title: 'Nutritional Pre-Conception Priming',
        description: 'CoQ10, methylfolate, vitamin D and Mediterranean anti-inflammatory diet',
        status: 'Oocyte quality enhancement',
        statusType: 'info',
        illustrationKey: 'ivf-prep-nutritional-priming'
      },
      {
        number: '2',
        title: 'Endocrine & Thyroid Tuning',
        description: 'Ensuring TSH <2.5 mIU/L, HbA1c normal and prolactin tightly balanced',
        status: 'Hormonal micro-environment optimization',
        statusType: 'warning',
        illustrationKey: 'ivf-prep-endocrine-tuning'
      },
      {
        number: '3',
        title: 'Uterine Lining Doppler Scan',
        description: 'Verifying trilaminar endometrial pattern and thickness ≥8mm before transfer',
        status: 'Endometrial receptivity check',
        statusType: 'alert',
        illustrationKey: 'ivf-prep-uterine-doppler'
      },
      {
        number: '4',
        title: 'Psychological Support & Mindfulness',
        description: 'Counselling and stress-reduction protocols to lower cortisol spikes',
        status: 'Emotional resilience & support',
        statusType: 'success',
        illustrationKey: 'ivf-prep-psychological-support'
      }
    ]
  },

  // === BONE MARROW TRANSPLANT (3) ===
  'who-may-need-a-bone-marrow-transplant': {
    title: 'BMT Clinical Indications: Autologous vs Allogeneic',
    takeaway: 'Stem cell transplantation replaces diseased or eradicated bone marrow with healthy, blood-producing hematopoietic stem cells.',
    steps: [
      {
        number: '1',
        title: 'Hematological Malignancy (Leukaemia / Lymphoma)',
        description: 'Bone marrow produces cancerous blast cells refractory to standard chemotherapy',
        status: 'Primary hematologic failure',
        statusType: 'danger',
        illustrationKey: 'bmt-need-hematologic-malignancy'
      },
      {
        number: '2',
        title: 'Severe Aplastic Anemia / Marrow Failure',
        description: 'Marrow stops making blood cells; life-threatening infections and bleeding',
        status: 'Complete bone marrow aplasia',
        statusType: 'alert',
        illustrationKey: 'bmt-need-aplastic-anemia'
      },
      {
        number: '3',
        title: 'Inherited Disorders (Thalassemia / Sickle Cell)',
        description: 'Genetic hemoglobin defects cured permanently by healthy donor marrow',
        status: 'Genetic red cell defect',
        statusType: 'warning',
        illustrationKey: 'bmt-need-inherited-disorders'
      },
      {
        number: '4',
        title: 'Stem Cell Reconstitution',
        description: 'Donor hematopoietic stem cells establish lifetime healthy blood factory',
        status: 'Curative hematopoiesis',
        statusType: 'success',
        illustrationKey: 'bmt-need-stem-reconstitution'
      }
    ]
  },
  'possible-complications-and-infections-after-bone-marrow-transplant': {
    title: 'Post-BMT HEPA Isolation & Neutropenic Care Protocol',
    takeaway: 'Strict positive-pressure HEPA isolation and prophylactic antimicrobials protect vulnerable patients until engraftment occurs.',
    steps: [
      {
        number: '1',
        title: 'Absolute Neutropenia Window',
        description: 'Conditioning wipes out WBC count to zero (ANC <500/µL) for 10-14 days',
        status: 'Extreme infection vulnerability',
        statusType: 'danger',
        illustrationKey: 'bmt-comp-neutropenia-window'
      },
      {
        number: '2',
        title: 'Positive-Pressure HEPA Isolation',
        description: 'Patient resides in laminar-airflow sterile room preventing fungal spore inhalation',
        status: 'Environmental pathogen barrier',
        statusType: 'info',
        illustrationKey: 'bmt-comp-hepa-isolation'
      },
      {
        number: '3',
        title: 'Prophylactic Antimicrobial Triad',
        description: 'Continuous antifungal (posaconazole), antiviral (acyclovir) and antibacterial coverage',
        status: 'Broad-spectrum infection shield',
        statusType: 'warning',
        illustrationKey: 'bmt-comp-antimicrobial-triad'
      },
      {
        number: '4',
        title: 'WBC Engraftment & Marrow Recovery',
        description: 'Donor cells take root; absolute neutrophil count climbs steadily above 1,000',
        status: 'Immune system re-emergence',
        statusType: 'success',
        illustrationKey: 'bmt-comp-engraftment-recovery'
      }
    ]
  },
  'life-after-bone-marrow-transplantation': {
    title: 'Long-Term BMT Chimerism & Immune Re-Vaccination Timeline',
    takeaway: 'Serial donor chimerism testing and full re-vaccination restore normal active life and lifelong disease remission.',
    steps: [
      {
        number: '1',
        title: 'Day 30-100: Donor Chimerism Testing',
        description: 'PCR tests confirm 100% of circulating blood cells belong to the healthy donor',
        status: 'Complete donor engraftment',
        statusType: 'info',
        illustrationKey: 'bmt-life-donor-chimerism'
      },
      {
        number: '2',
        title: 'GVHD Surveillance & Steroid Taper',
        description: 'Monitoring skin, liver and gut; tapering cyclosporine/tacrolimus safely',
        status: 'Immune tolerance induction',
        statusType: 'warning',
        illustrationKey: 'bmt-life-gvhd-surveillance'
      },
      {
        number: '3',
        title: 'Year 1: Comprehensive Re-Vaccination',
        description: 'Re-administering childhood vaccines as the newly built immune system matures',
        status: 'Immunological memory reconstruction',
        statusType: 'alert',
        illustrationKey: 'bmt-life-revaccination'
      },
      {
        number: '4',
        title: 'Full Unrestricted Living',
        description: 'Return to school, professional career, exercise and international travel',
        status: 'Complete quality of life restoration',
        statusType: 'success',
        illustrationKey: 'bmt-life-unrestricted-living'
      }
    ]
  },

  // === KIDNEY TRANSPLANT (5) ===
  'understanding-chronic-kidney-disease': {
    title: 'CKD Nephron Loss Stages & Glomerular Filtration Decline',
    takeaway: 'Controlling blood pressure and proteinuria in early CKD stages slows eGFR decline and postpones dialysis.',
    steps: [
      {
        number: '1',
        title: 'Glomerular Hyperfiltration',
        description: 'Surviving nephrons work under high pressure, leaking microalbumin in urine',
        status: 'Early structural kidney damage',
        statusType: 'warning',
        illustrationKey: 'ckd-glomerular-hyperfiltration'
      },
      {
        number: '2',
        title: 'Fibrotic Nephron Scarring',
        description: 'Chronic hypertension and hyperglycemia cause glomerulosclerosis and tubular atrophy',
        status: 'Progressive renal scarring',
        statusType: 'alert',
        illustrationKey: 'ckd-fibrotic-scarring'
      },
      {
        number: '3',
        title: 'eGFR Decline <15 mL/min (Stage 5)',
        description: 'Kidneys can no longer clear urea and creatinine; fluid and toxins build up',
        status: 'End-stage renal disease (ESRD)',
        statusType: 'danger',
        illustrationKey: 'ckd-egfr-decline-stage5'
      },
      {
        number: '4',
        title: 'Renal Replacement Therapy',
        description: 'Initiation of maintenance hemodialysis, peritoneal dialysis or pre-emptive transplant',
        status: 'Life-sustaining renal replacement',
        statusType: 'success',
        illustrationKey: 'ckd-renal-replacement'
      }
    ]
  },
  'when-does-a-patient-need-a-kidney-transplant': {
    title: 'Pre-Emptive Kidney Transplant Evaluation Timeline',
    takeaway: 'Receiving a kidney transplant before starting dialysis (pre-emptive) delivers superior long-term graft survival and patient longevity.',
    steps: [
      {
        number: '1',
        title: 'eGFR Reaches 20 mL/min Threshold',
        description: 'Nephrologist initiates workup before uremic symptoms require emergency dialysis',
        status: 'Timely transplant referral',
        statusType: 'info',
        illustrationKey: 'kt-need-egfr-threshold'
      },
      {
        number: '2',
        title: 'Cardiovascular Risk Stratification',
        description: 'Coronary angiogram or stress echocardiogram confirms heart is fit for surgery',
        status: 'Cardiac surgical clearance',
        statusType: 'warning',
        illustrationKey: 'kt-need-cardiovascular-clearance'
      },
      {
        number: '3',
        title: 'Bladder & Vascular Iliac Anatomy',
        description: 'Ultrasound and CT confirm healthy iliac arteries and unobstructed bladder',
        status: 'Anatomical recipient site check',
        statusType: 'alert',
        illustrationKey: 'kt-need-iliac-anatomy'
      },
      {
        number: '4',
        title: 'Pre-Emptive Living Donor Surgery',
        description: 'Transplant performed prior to dialysis initiation for optimal lifetime outcomes',
        status: 'Curative pre-emptive grafting',
        statusType: 'success',
        illustrationKey: 'kt-need-preemptive-surgery'
      }
    ]
  },
  'living-donor-versus-deceased-donor-transplantation': {
    title: 'Living vs Deceased Donor Kidney: Ischemia & Outcomes',
    takeaway: 'Living donor kidneys have minimal cold ischemia time, functioning instantly on the operating table with double the graft lifespan.',
    steps: [
      {
        number: '1',
        title: 'Living Donor: Laparoscopic Harvest',
        description: 'Donor kidney removed via keyhole laparoscopy with zero damage to vascular pedicle',
        status: 'Minimally invasive donor nephrectomy',
        statusType: 'info',
        illustrationKey: 'kt-donor-laparoscopic-harvest'
      },
      {
        number: '2',
        title: 'Cold Ischemia Time Under 1 Hour',
        description: 'Living graft transferred directly between adjoining OR suites with minimal chill time',
        status: 'Ultra-low ischemic injury',
        statusType: 'success',
        illustrationKey: 'kt-donor-low-ischemia'
      },
      {
        number: '3',
        title: 'Deceased Donor: Extended Transit',
        description: 'Deceased organ transported in ice-box (12-24 hrs), risking delayed graft function',
        status: 'Extended cold preservation',
        statusType: 'warning',
        illustrationKey: 'kt-donor-deceased-transit'
      },
      {
        number: '4',
        title: 'Immediate On-Table Urine Output',
        description: 'Living kidney pinks up and produces golden urine immediately upon vascular unclamping',
        status: 'Instant graft function',
        statusType: 'success',
        illustrationKey: 'kt-donor-instant-urine'
      }
    ]
  },
  'understanding-immunosuppressant-medicines': {
    title: 'Triple-Drug Immunosuppression Mechanism & Target Levels',
    takeaway: 'Combining calcineurin inhibitors, antimetabolites, and steroids prevents T-cell mediated and antibody-mediated allograft rejection.',
    steps: [
      {
        number: '1',
        title: 'Tacrolimus Calcineurin Blockade',
        description: 'Inhibits calcineurin phosphatase, preventing IL-2 transcription and T-cell cloning',
        status: 'Primary T-cell suppression',
        statusType: 'info',
        illustrationKey: 'kt-immuno-tacrolimus-block'
      },
      {
        number: '2',
        title: 'Mycophenolate (MMF) DNA Inhibition',
        description: 'Blocks inosine monophosphate dehydrogenase, arresting lymphocyte proliferation',
        status: 'Antimetabolite cell division arrest',
        statusType: 'warning',
        illustrationKey: 'kt-immuno-mmf-inhibition'
      },
      {
        number: '3',
        title: 'Low-Dose Prednisolone Anti-Inflammation',
        description: 'Suppresses inflammatory cytokines and cell-mediated immune attacks',
        status: 'Steroid baseline coverage',
        statusType: 'alert',
        illustrationKey: 'kt-immuno-prednisolone-cover'
      },
      {
        number: '4',
        title: 'Therapeutic Drug Monitoring (Trough Levels)',
        description: 'Precise blood testing prevents toxicity while guaranteeing rejection protection',
        status: 'Optimal therapeutic window',
        statusType: 'success',
        illustrationKey: 'kt-immuno-drug-monitoring'
      }
    ]
  },
  'life-after-kidney-transplantation': {
    title: 'Post-Transplant Recovery, Hydration & Serum Creatinine Tracking',
    takeaway: 'Maintaining 3 liters of daily hydration and strictly monitoring morning trough levels protect allograft longevity for decades.',
    steps: [
      {
        number: '1',
        title: 'Daily Serum Creatinine Baseline',
        description: 'Morning blood tests confirm stable creatinine between 0.9 and 1.3 mg/dL',
        status: 'Graft clearance stability',
        statusType: 'info',
        illustrationKey: 'kt-life-creatinine-baseline'
      },
      {
        number: '2',
        title: 'Strict 3-Litre Daily Hydration',
        description: 'High fluid intake keeps donor kidney well-perfused and prevents crystallization',
        status: 'Renal perfusion optimization',
        statusType: 'success',
        illustrationKey: 'kt-life-hydration-target'
      },
      {
        number: '3',
        title: 'Infection Vigilance & BK Virus Screen',
        description: 'Regular PCR checks screen for cytomegalovirus (CMV) and BK nephropathy',
        status: 'Viral nephropathy screening',
        statusType: 'warning',
        illustrationKey: 'kt-life-bk-virus-screen'
      },
      {
        number: '4',
        title: 'Active Professional Life Resumption',
        description: 'Patients return to full-time career, sports and family life free from dialysis',
        status: 'Complete life revitalisation',
        statusType: 'success',
        illustrationKey: 'kt-life-active-resumption'
      }
    ]
  },

  // === LIVER TRANSPLANT (10) ===
  'living-donor-versus-deceased-donor-liver-transplantation': {
    title: 'Living vs Deceased Donor Liver Grafting & Regeneration',
    takeaway: 'Living donor liver transplantation (LDLT) utilizes a healthy right hepatic lobe that regenerates to full functional volume within 6-8 weeks.',
    steps: [
      {
        number: '1',
        title: '3D CT Hepatic Volumetry',
        description: 'Precise volumetric analysis ensures remaining donor liver remnant is >30-35%',
        status: 'Donor safety volumetry',
        statusType: 'info',
        illustrationKey: 'liver-volumetry-analysis'
      },
      {
        number: '2',
        title: 'Right Lobe Hepatectomy (Couinaud V-VIII)',
        description: 'Meticulous anatomical parenchymal transection with CUSA ultrasonic aspirator',
        status: 'Donor partial resection',
        statusType: 'warning',
        illustrationKey: 'liver-right-lobe-resection'
      },
      {
        number: '3',
        title: 'Microvascular Anastomoses',
        description: 'Hepatic vein, portal vein and hepatic artery microsurgically reconnected in recipient',
        status: 'Vascular revascularization',
        statusType: 'alert',
        illustrationKey: 'liver-microvascular-anastomosis'
      },
      {
        number: '4',
        title: 'Rapid 6-Week Hypertrophic Regeneration',
        description: 'Both donor and recipient liver lobes double in size, restoring complete normal volume',
        status: 'Complete functional regeneration',
        statusType: 'success',
        illustrationKey: 'liver-hypertrophic-regeneration'
      }
    ]
  },
  'who-needs-a-liver-transplant': {
    title: 'End-Stage Liver Disease (ESLD) & MELD Score Prioritization',
    takeaway: 'The MELD score calculates 90-day mortality risk based on bilirubin, INR, and creatinine, directing donor liver allocation to those in greatest need.',
    steps: [
      {
        number: '1',
        title: 'Decompensated Cirrhosis Onset',
        description: 'Ascites, jaundice, coagulopathy and hepatic encephalopathy develop',
        status: 'Hepatic functional failure',
        statusType: 'warning',
        illustrationKey: 'liver-decompensated-cirrhosis'
      },
      {
        number: '2',
        title: 'MELD-Na Score Calculation',
        description: 'Formula incorporates bilirubin, creatinine, INR and serum sodium',
        status: 'Objective mortality risk scoring',
        statusType: 'alert',
        illustrationKey: 'liver-meld-calculation'
      },
      {
        number: '3',
        title: 'Hepatocellular Carcinoma (HCC) Milan Criteria',
        description: 'Single tumour ≤5cm or up to 3 tumours ≤3cm qualify for curative transplant',
        status: 'Oncological eligibility staging',
        statusType: 'info',
        illustrationKey: 'liver-hcc-milan-criteria'
      },
      {
        number: '4',
        title: 'Active Transplant Waitlisting / LDLT',
        description: 'Priority placement on national organ registry or scheduled living donor transplant',
        status: 'Approved surgical candidate',
        statusType: 'success',
        illustrationKey: 'liver-waitlist-ldlt'
      }
    ]
  },
  'liver-donor-evaluation': {
    title: 'Living Liver Donor Safety & Three-Phase Evaluation Protocol',
    takeaway: 'Rigorous multi-phase donor screening prioritizes donor safety above all else, ensuring zero long-term impact on donor health.',
    steps: [
      {
        number: '1',
        title: 'Phase 1: Blood & Tissue Compatibility',
        description: 'ABO blood grouping, liver function tests, viral hepatitis panel and cardiac clearance',
        status: 'Initial biological compatibility',
        statusType: 'info',
        illustrationKey: 'donor-phase1-testing'
      },
      {
        number: '2',
        title: 'Phase 2: High-Resolution CT & MRCP Angiography',
        description: 'Detailed mapping of hepatic artery branches, portal veins and biliary tree anatomy',
        status: 'Vascular & biliary roadmapping',
        statusType: 'warning',
        illustrationKey: 'donor-phase2-mrcp'
      },
      {
        number: '3',
        title: 'Phase 3: Liver Biopsy & Independent Committee',
        description: 'Confirming <5% steatosis (fat) and independent legal authorization clearance',
        status: 'Histological & ethical authorization',
        statusType: 'alert',
        illustrationKey: 'donor-phase3-biopsy'
      },
      {
        number: '4',
        title: 'Surgery Scheduling & Post-Op Recovery',
        description: 'Smooth partial hepatectomy with expected return to normal work within 4-6 weeks',
        status: 'Approved living liver donor',
        statusType: 'success',
        illustrationKey: 'donor-approved-scheduling'
      }
    ]
  },
  'what-happens-during-liver-transplant-surgery': {
    title: 'Liver Transplant Intraoperative Stages: Explant to Reperfusion',
    takeaway: 'Total diseased hepatectomy followed by piggyback IVC preservation and precise vascular anastomoses ensures immediate organ viability.',
    steps: [
      {
        number: '1',
        title: 'Diseased Liver Explant (Total Hepatectomy)',
        description: 'Cirrhotic liver dissected and mobilized off inferior vena cava and diaphragm',
        status: 'Diseased organ excision',
        statusType: 'danger',
        illustrationKey: 'liver-op-diseased-explant'
      },
      {
        number: '2',
        title: 'Anhepatic Phase & Piggyback IVC Clamp',
        description: 'Recipient inferior vena cava is clamped while maintaining hemodynamic venous return',
        status: 'Hemodynamic stability maintenance',
        statusType: 'warning',
        illustrationKey: 'liver-op-anhepatic-piggyback'
      },
      {
        number: '3',
        title: 'Portal Vein & Hepatic Artery Reconnection',
        description: 'Microvascular suturing restores arterial and venous inflow; liver turns bright pink',
        status: 'Allograft vascular reperfusion',
        statusType: 'alert',
        illustrationKey: 'liver-op-reperfusion-vascular'
      },
      {
        number: '4',
        title: 'Duct-to-Duct Biliary Reconstruction',
        description: 'Donor bile duct meticulously sutured to recipient common bile duct over stent',
        status: 'Biliary drainage restoration',
        statusType: 'success',
        illustrationKey: 'liver-op-biliary-reconstruction'
      }
    ]
  },
  'pediatric-liver-transplantation': {
    title: 'Pediatric Liver Transplant: Biliary Atresia & Reduced Grafts',
    takeaway: 'Reduced-size or split left-lateral segment grafts from parent donors restore life and normal physical development in infants with biliary atresia.',
    steps: [
      {
        number: '1',
        title: 'Biliary Atresia & Kasai Failure',
        description: 'Obliterated bile ducts cause progressive neonatal biliary cirrhosis',
        status: 'Pediatric cholestatic failure',
        statusType: 'warning',
        illustrationKey: 'peds-biliary-atresia'
      },
      {
        number: '2',
        title: 'Left Lateral Segment (Couinaud II & III) Graft',
        description: 'Small, tailored liver segment harvested from adult parent donor',
        status: 'Size-matched segmental graft',
        statusType: 'info',
        illustrationKey: 'peds-left-lateral-graft'
      },
      {
        number: '3',
        title: 'Microvascular Anastomosis Under Loupes',
        description: 'Reconnecting delicate 2mm infant hepatic arteries using 9-0 micro-sutures',
        status: 'Microsurgical arterial anastomosis',
        statusType: 'alert',
        illustrationKey: 'peds-microvascular-anastomosis'
      },
      {
        number: '4',
        title: 'Roux-en-Y Hepaticojejunostomy',
        description: 'Donor bile duct connected directly to a loop of small intestine',
        status: 'Intestinal biliary drainage',
        statusType: 'success',
        illustrationKey: 'peds-roux-en-y-drainage'
      }
    ]
  },
  'life-after-liver-transplantation': {
    title: 'Liver Transplant Recovery Milestones: ICU to Long-Term Health',
    takeaway: 'Monitoring liver enzymes and compliance with immunosuppression allows liver transplant recipients to lead fully active, unrestricted lives.',
    steps: [
      {
        number: '1',
        title: 'ICU Extubation & Biliary Drain Monitoring',
        description: 'Breathing tube removed on Day 1; golden-brown bile output confirms graft function',
        status: 'Immediate post-operative stability',
        statusType: 'info',
        illustrationKey: 'liver-rec-icu-extubation'
      },
      {
        number: '2',
        title: 'Step-Down Ward & Oral Nutrition',
        description: 'Transitioning to solid food, walking the corridors and oral medication education',
        status: 'Ward mobilization & education',
        statusType: 'warning',
        illustrationKey: 'liver-rec-ward-nutrition'
      },
      {
        number: '3',
        title: 'Trough Tacrolimus & LFT Stabilization',
        description: 'Serial monitoring of AST, ALT, Bilirubin and therapeutic immunosuppressant levels',
        status: 'Targeted biochemical stability',
        statusType: 'alert',
        illustrationKey: 'liver-rec-lft-stabilization'
      },
      {
        number: '4',
        title: 'Return to Sports & Professional Career',
        description: 'At month 3-6, patients return to full athletic activities and normal employment',
        status: 'Long-term vibrant health',
        statusType: 'success',
        illustrationKey: 'liver-rec-career-return'
      }
    ]
  },
  'immunosuppressive-therapy-after-liver-transplant': {
    title: 'Post-Liver Transplant Immunosuppression & Rejection Prevention',
    takeaway: 'The liver is the most immunotolerant solid organ, allowing gradual tapering of immunosuppressants to low maintenance levels.',
    steps: [
      {
        number: '1',
        title: 'Calcineurin Inhibitors (Tacrolimus Base)',
        description: 'Tacrolimus inhibits T-cell interleukin-2 production to prevent acute rejection',
        status: 'Primary anti-rejection mainstay',
        statusType: 'info',
        illustrationKey: 'liver-immuno-tacrolimus-base'
      },
      {
        number: '2',
        title: 'Adjuvant Mycophenolate Mofetil (MMF)',
        description: 'Blocks purine synthesis, allowing lower tacrolimus doses to protect kidneys',
        status: 'Renal-sparing adjuvant',
        statusType: 'warning',
        illustrationKey: 'liver-immuno-mmf-adjuvant'
      },
      {
        number: '3',
        title: 'Steroid Weaning at 3 Months',
        description: 'Prednisolone tapered off completely within 90 days to avoid long-term side effects',
        status: 'Steroid-free protocol transition',
        statusType: 'alert',
        illustrationKey: 'liver-immuno-steroid-wean'
      },
      {
        number: '4',
        title: 'Low-Dose Lifetime Monotherapy',
        description: 'Patients maintain stable graft function on minimal single-agent immunosuppression',
        status: 'Long-term allograft tolerance',
        statusType: 'success',
        illustrationKey: 'liver-immuno-lifetime-mono'
      }
    ]
  },
  'managing-liver-cirrhosis': {
    title: 'Liver Cirrhosis Medical Stabilization & Complication Prevention',
    takeaway: 'Aggressive medical management of portal hypertension and ascites stabilizes liver cirrhosis and delays disease progression.',
    steps: [
      {
        number: '1',
        title: 'Portal Pressure Reduction (Beta-Blockers)',
        description: 'Carvedilol or propranolol lowers portal venous pressure to prevent variceal bleeding',
        status: 'Variceal hemorrhage prevention',
        statusType: 'info',
        illustrationKey: 'cirrhosis-beta-blockers'
      },
      {
        number: '2',
        title: 'Ascites Control (Spironolactone & Furosemide)',
        description: 'Dual diuretic therapy and salt restriction prevent abdominal fluid buildup',
        status: 'Fluid balance management',
        statusType: 'warning',
        illustrationKey: 'cirrhosis-diuretic-ascites'
      },
      {
        number: '3',
        title: 'Encephalopathy Prevention (Lactulose / Rifaximin)',
        description: 'Trapping ammonia in the colon protects cognitive clarity and brain function',
        status: 'Neuro-toxin clearance',
        statusType: 'alert',
        illustrationKey: 'cirrhosis-lactulose-ammonia'
      },
      {
        number: '4',
        title: 'Biannual Ultrasound & AFP HCC Surveillance',
        description: 'Every 6 months to detect any early liver nodule at a curable microscopic stage',
        status: 'Malignancy surveillance protocol',
        statusType: 'success',
        illustrationKey: 'cirrhosis-afp-surveillance'
      }
    ]
  },
  'nutrition-diet-liver-surgery': {
    title: 'Pre- & Post-Operative Nutritional Protocol for Liver Disease',
    takeaway: 'High-protein, branched-chain amino acid (BCAA) nutrition reverses muscle wasting and accelerates liver regeneration after surgery.',
    steps: [
      {
        number: '1',
        title: 'Sarcopenia & Muscle Wasting Assessment',
        description: 'Bioimpedance and handgrip dynamometry quantify protein-calorie malnutrition',
        status: 'Nutritional status staging',
        statusType: 'warning',
        illustrationKey: 'liver-nutr-sarcopenia-eval'
      },
      {
        number: '2',
        title: 'High-Protein Late Evening Snack (LES)',
        description: 'A 200-calorie complex carb & protein bedtime snack prevents overnight muscle breakdown',
        status: 'Nocturnal catabolism prevention',
        statusType: 'info',
        illustrationKey: 'liver-nutr-late-evening-snack'
      },
      {
        number: '3',
        title: 'BCAA Supplementation (Leucine / Isoleucine)',
        description: 'Branched-chain amino acids support hepatic protein synthesis without raising ammonia',
        status: 'Targeted metabolic fuel',
        statusType: 'alert',
        illustrationKey: 'liver-nutr-bcaa-supplements'
      },
      {
        number: '4',
        title: 'Post-Surgery Anabolic Recovery Diet',
        description: '1.2-1.5g protein/kg body weight powers rapid hepatic cellular regeneration',
        status: 'Accelerated tissue regeneration',
        statusType: 'success',
        illustrationKey: 'liver-nutr-anabolic-recovery'
      }
    ]
  },
  'returning-home-after-liver-transplantation': {
    title: 'Returning Home: Precautions, Hygiene & Infection Shield',
    takeaway: 'Structured home hygiene, sun protection, and prompt reporting of fever ensure smooth, worry-free long-term transplant success.',
    steps: [
      {
        number: '1',
        title: 'Safe Home Environment Setup',
        description: 'Clean living quarters, avoidance of indoor molds, dust and unpasteurized foods',
        status: 'Sterile recovery perimeter',
        statusType: 'info',
        illustrationKey: 'home-safe-environment'
      },
      {
        number: '2',
        title: 'Strict Medication Timing & Pillboxes',
        description: 'Taking immunosuppressants exactly 12 hours apart without missed doses',
        status: 'Medication adherence discipline',
        statusType: 'warning',
        illustrationKey: 'home-medication-timing'
      },
      {
        number: '3',
        title: 'Daily Vital Signs & Temperature Log',
        description: 'Recording temperature, blood pressure and weight every morning and evening',
        status: 'Early warning surveillance',
        statusType: 'alert',
        illustrationKey: 'home-daily-vital-logs'
      },
      {
        number: '4',
        title: 'Tele-Consultation & Local Lab Link',
        description: 'Periodic blood reports reviewed by transplant hepatologist via telemedicine',
        status: 'Seamless continuity of care',
        statusType: 'success',
        illustrationKey: 'home-teleconsult-monitoring'
      }
    ]
  },

  // === DENTAL CARE (10) ===
  'all-on-4-and-all-on-6-dental-implants-explained': {
    title: 'All-on-4 / All-on-6 Immediate Loading Implant Protocol',
    takeaway: 'Tilting posterior implants at 45° engages dense cortical bone, avoiding sinus grafts and enabling immediate same-day fixed teeth.',
    steps: [
      {
        number: '1',
        title: '3D CBCT Virtual Implant Planning',
        description: 'Cone-beam CT maps alveolar bone density and pinpoints inferior alveolar nerve',
        status: 'Virtual surgical simulation',
        statusType: 'info',
        illustrationKey: 'allon4-cbct-planning'
      },
      {
        number: '2',
        title: 'Strategic Angled Posterior Implants',
        description: 'Two posterior implants tilted at 45° bypass maxillary sinuses and mental nerve',
        status: 'Maximal cortical bone anchorage',
        statusType: 'warning',
        illustrationKey: 'allon4-angled-implants'
      },
      {
        number: '3',
        title: 'Multi-Unit Abutment Connection',
        description: 'Angled abutments correct divergence to create a parallel prosthetic path',
        status: 'Prosthetic alignment achieved',
        statusType: 'alert',
        illustrationKey: 'allon4-multi-unit-abutments'
      },
      {
        number: '4',
        title: 'Immediate Fixed Acrylic/Zirconia Bridge',
        description: 'Screw-retained complete arch bridge attached within 24 hours of surgery',
        status: 'Immediate smile & function',
        statusType: 'success',
        illustrationKey: 'allon4-fixed-bridge-loading'
      }
    ]
  },
  'full-mouth-dental-rehabilitation': {
    title: 'Full Mouth Dental Rehabilitation: Wax-Up to Zirconia Arch',
    takeaway: 'Rebuilding lost vertical dimension of occlusion restores balanced chewing mechanics and youthful facial aesthetics.',
    steps: [
      {
        number: '1',
        title: 'Facebow & Centric Occlusion Analysis',
        description: 'Diagnostic models mounted on semi-adjustable articulator map bite collapse',
        status: 'Biomechanic occlusal mapping',
        statusType: 'info',
        illustrationKey: 'full-mouth-facebow-analysis'
      },
      {
        number: '2',
        title: 'Diagnostic Wax-Up & Mock-Up Trial',
        description: 'Previewing new tooth shape, length and vertical dimension directly in the mouth',
        status: 'Aesthetic & phonetic verification',
        statusType: 'warning',
        illustrationKey: 'full-mouth-waxup-mockup'
      },
      {
        number: '3',
        title: 'Full Arch Implant & Core Preparations',
        description: 'Precision root canal therapies, crown preparations and implant fixtures placed',
        status: 'Comprehensive foundational prep',
        statusType: 'alert',
        illustrationKey: 'full-mouth-core-preparations'
      },
      {
        number: '4',
        title: 'Final Monolithic Zirconia Delivery',
        description: 'CAD/CAM milled multilayer zirconia arches cemented with perfect occlusion',
        status: 'Lifetime aesthetic mastication',
        statusType: 'success',
        illustrationKey: 'full-mouth-zirconia-delivery'
      }
    ]
  },
  'zygomatic-implants-explained': {
    title: 'Zygomatic Implants for Severe Maxillary Bone Loss',
    takeaway: 'Anchoring long implants directly into dense cheekbones (zygoma) provides solid fixed teeth without needing massive bone grafts.',
    steps: [
      {
        number: '1',
        title: 'Severe Maxillary Alveolar Atrophy',
        description: 'Extensive upper jaw bone loss leaves zero ridge for conventional implants',
        status: 'Extreme maxillary resorption',
        statusType: 'danger',
        illustrationKey: 'zygoma-alveolar-atrophy'
      },
      {
        number: '2',
        title: 'Extra-Maxillary Surgical Trajectory',
        description: '45-55mm titanium implant guided safely along lateral sinus wall to cheekbone',
        status: 'Trans-sinus trajectory guidance',
        statusType: 'warning',
        illustrationKey: 'zygoma-surgical-trajectory'
      },
      {
        number: '3',
        title: 'Rigid Zygomatic Bone Tri-Cortical Anchorage',
        description: 'Dense cortical cheekbone provides immediate high primary torque (>45 Ncm)',
        status: 'Dense cortical osseointegration',
        statusType: 'alert',
        illustrationKey: 'zygoma-cortical-anchorage'
      },
      {
        number: '4',
        title: 'Immediate Fixed Upper Arch Prosthesis',
        description: 'Rigid fixed full-arch prosthesis loaded immediately, eliminating loose dentures',
        status: 'Immediate masticatory stability',
        statusType: 'success',
        illustrationKey: 'zygoma-fixed-prosthesis'
      }
    ]
  },
  'single-vs-multiple-tooth-implants': {
    title: 'Single Tooth vs Multiple Implant Bridge Biomechanics',
    takeaway: 'Independent single-tooth implants preserve adjacent healthy enamel without requiring invasive shaving for conventional bridges.',
    steps: [
      {
        number: '1',
        title: 'Single Tooth: Preserving Adjacent Enamel',
        description: 'Titanium screw replaces root without grinding down adjacent healthy teeth',
        status: 'Enamel-sparing single restoration',
        statusType: 'info',
        illustrationKey: 'implants-single-enamel-sparing'
      },
      {
        number: '2',
        title: 'Multiple Missing: 2-Implant 3-Unit Bridge',
        description: 'Two implants support three crowns, bridging gap without an implant for each',
        status: 'Cost-effective multi-unit bridge',
        statusType: 'warning',
        illustrationKey: 'implants-multiple-bridge'
      },
      {
        number: '3',
        title: 'Alveolar Bone Preservation',
        description: 'Masticatory forces stimulate bone receptors, preventing facial bone shrinkage',
        status: 'Bone resorption prevention',
        statusType: 'alert',
        illustrationKey: 'implants-bone-preservation'
      },
      {
        number: '4',
        title: 'Custom Zirconia Emergence Profile',
        description: 'Custom screw-retained crown matches natural gum contour and shade flawlessly',
        status: 'Natural gingival aesthetics',
        statusType: 'success',
        illustrationKey: 'implants-zirconia-emergence'
      }
    ]
  },
  'bone-grafting-sinus-lifts': {
    title: 'Sinus Lift & Lateral Window Bone Augmentation Protocol',
    takeaway: 'Elevating the delicate Schneiderian sinus membrane and placing bio-compatible bone graft creates adequate vertical bone height for implants.',
    steps: [
      {
        number: '1',
        title: 'Maxillary Sinus Pneumatization',
        description: 'Sinus expands downward as alveolar ridge shrinks after tooth extraction',
        status: 'Inadequate vertical bone height',
        statusType: 'warning',
        illustrationKey: 'sinus-pneumatization'
      },
      {
        number: '2',
        title: 'Lateral Bony Window Creation',
        description: 'Piezosurgery creates a microscopic oval window in lateral maxillary wall',
        status: 'Ultra-gentle piezoelectric cut',
        statusType: 'info',
        illustrationKey: 'sinus-lateral-window'
      },
      {
        number: '3',
        title: 'Schneiderian Membrane Elevation',
        description: 'Intact sinus lining gently elevated upward without any tear or perforation',
        status: 'Sub-antral cavity creation',
        statusType: 'alert',
        illustrationKey: 'sinus-membrane-elevation'
      },
      {
        number: '4',
        title: 'Bone Particulate Packing & Healing',
        description: 'Mineralized bone matrix packed and covered with resorbable collagen membrane',
        status: 'Consolidated new osteoid bone',
        statusType: 'success',
        illustrationKey: 'sinus-bone-packing'
      }
    ]
  },
  'caring-for-your-teeth-and-dental-work': {
    title: 'Comprehensive Oral Hygiene & Implant Maintenance Protocol',
    takeaway: 'Water flossing and non-abrasive maintenance prevent peri-implant mucositis and protect expensive crown and bridge restorations.',
    steps: [
      {
        number: '1',
        title: 'Water Flosser / Interdental Brushing',
        description: 'Pressurized water pulsates beneath bridges and around implant emergence profiles',
        status: 'Subgingival plaque disruption',
        statusType: 'info',
        illustrationKey: 'dental-water-flossing'
      },
      {
        number: '2',
        title: 'Sonic Toothbrushing Technique',
        description: '2 minutes twice daily with soft-bristled non-abrasive paste along gumlines',
        status: 'Enamel & margin polishing',
        statusType: 'success',
        illustrationKey: 'dental-sonic-brushing'
      },
      {
        number: '3',
        title: 'Nightguard for Bruxism & Grinding',
        description: 'Custom hard-soft occlusal guard prevents ceramic chipping during sleep',
        status: 'Prosthetic fracture protection',
        statusType: 'warning',
        illustrationKey: 'dental-nightguard-protection'
      },
      {
        number: '4',
        title: 'Biannual Prophylaxis & Peri-Implant Check',
        description: 'Carbon-fiber scaling and probing confirm zero pocket depth and stable bone',
        status: 'Lifelong implant stability',
        statusType: 'success',
        illustrationKey: 'dental-biannual-prophylaxis'
      }
    ]
  },
  'dental-implants-india-treatment-journey': {
    title: 'Dental Tourism Travel Timeline: Scan, Surgery & Smile',
    takeaway: 'Combining digital planning with world-class clinics allows international patients to complete full-mouth restorations in 7-10 days.',
    steps: [
      {
        number: '1',
        title: 'Day 1: Arrival & 3D CBCT Smile Design',
        description: 'Airport pickup, clinical checkup, digital impression and 3D imaging',
        status: 'Digital treatment roadmap',
        statusType: 'info',
        illustrationKey: 'travel-day1-cbct-planning'
      },
      {
        number: '2',
        title: 'Day 2-3: Guided Implant Placement',
        description: 'Minimally invasive computer-guided keyhole surgery under local anesthesia',
        status: 'Precision surgical placement',
        statusType: 'warning',
        illustrationKey: 'travel-day2-guided-surgery'
      },
      {
        number: '3',
        title: 'Day 4-6: CAD/CAM Prosthetic Fabrication',
        description: 'In-house dental lab mills high-strength temporary or permanent zirconia arches',
        status: 'Digital robotic milling',
        statusType: 'alert',
        illustrationKey: 'travel-day4-cadcam-milling'
      },
      {
        number: '4',
        title: 'Day 7-8: Final Try-In & Occlusal Delivery',
        description: 'Bite adjustment, permanent torquing and departure with a dazzling smile',
        status: 'Completed clinical delivery',
        statusType: 'success',
        illustrationKey: 'travel-day7-final-delivery'
      }
    ]
  },
  'orthognathic-jaw-surgery': {
    title: 'Orthognathic Double Jaw Surgery: Le Fort I & BSSO',
    takeaway: 'Correcting jaw disharmony aligns bite, resolves obstructive sleep apnea, and creates symmetrical facial harmony.',
    steps: [
      {
        number: '1',
        title: 'Pre-Surgical Orthodontic Decompensation',
        description: 'Braces align teeth within each individual jaw prior to surgical repositioning',
        status: 'Dental arch preparation',
        statusType: 'info',
        illustrationKey: 'jaw-pre-surgical-braces'
      },
      {
        number: '2',
        title: 'Le Fort I Maxillary Osteotomy',
        description: 'Upper jaw mobilized, repositioned 3-dimensionally and secured with titanium plates',
        status: 'Maxillary skeletal repositioning',
        statusType: 'warning',
        illustrationKey: 'jaw-lefort1-osteotomy'
      },
      {
        number: '3',
        title: 'Bilateral Sagittal Split Osteotomy (BSSO)',
        description: 'Lower jaw split along sagittal plane to advance or set back mandible',
        status: 'Mandibular alignment & fixation',
        statusType: 'alert',
        illustrationKey: 'jaw-bsso-mandibular'
      },
      {
        number: '4',
        title: 'Class I Occlusion & Airway Expansion',
        description: 'Perfect intercuspation of teeth with significantly expanded pharyngeal airway',
        status: 'Ideal functional bite & airway',
        statusType: 'success',
        illustrationKey: 'jaw-class1-airway-expansion'
      }
    ]
  },
  'cosmetic-dentistry-veneers-crowns': {
    title: 'Porcelain Laminate Veneers: Smile Design & Bonding',
    takeaway: 'Ultra-thin 0.3mm ceramic veneers bond to outer enamel, permanently transforming tooth shape, color, and smile radiance.',
    steps: [
      {
        number: '1',
        title: 'Digital Smile Design (DSD) Simulation',
        description: 'Facial photography and 3D simulation preview ideal tooth proportion and lip symmetry',
        status: 'Facial aesthetics simulation',
        statusType: 'info',
        illustrationKey: 'veneers-dsd-simulation'
      },
      {
        number: '2',
        title: 'Conservative Micro-Enamel Preparation',
        description: 'Ultra-thin 0.3-0.5mm tooth preparation entirely confined to outer enamel layer',
        status: 'Enamel-preserving prep',
        statusType: 'warning',
        illustrationKey: 'veneers-micro-preparation'
      },
      {
        number: '3',
        title: 'Master Ceramist Feldspathic Layering',
        description: 'Handcrafted layering of translucent porcelain mimics natural light reflection',
        status: 'Artisanal ceramic artistry',
        statusType: 'alert',
        illustrationKey: 'veneers-feldspathic-layering'
      },
      {
        number: '4',
        title: 'Resin Cement Light-Curing Fusion',
        description: 'Silane primer and dual-cure resin permanently fuse veneer to tooth structure',
        status: 'Indestructible chemical bond',
        statusType: 'success',
        illustrationKey: 'veneers-light-cure-bonding'
      }
    ]
  },
  'post-operative-care-after-dental-surgery': {
    title: 'Post-Op Care After Advanced Oral Surgery & Extraction',
    takeaway: 'Preserving the initial blood clot prevents painful dry socket (alveolar osteitis) and ensures rapid bone and soft-tissue healing.',
    steps: [
      {
        number: '1',
        title: 'Hour 1-2: Firm Gauze Compression',
        description: 'Biting firmly on sterile gauze packs establishes stable initial hemostatic clot',
        status: 'Hemostatic clot stabilization',
        statusType: 'info',
        illustrationKey: 'postop-gauze-compression'
      },
      {
        number: '2',
        title: 'Days 1-2: Zero Straws, Spitting or Smoking',
        description: 'Avoiding negative oral pressure prevents dislodgement of the blood clot (dry socket)',
        status: 'Dry socket prevention rule',
        statusType: 'warning',
        illustrationKey: 'postop-no-straws-spitting'
      },
      {
        number: '3',
        title: 'Intermittent Ice Packs & Soft Cold Diet',
        description: 'Ice applied to cheek 20 mins on / 20 mins off minimizes facial swelling',
        status: 'Edema & inflammation control',
        statusType: 'alert',
        illustrationKey: 'postop-ice-packs-diet'
      },
      {
        number: '4',
        title: 'Warm Salt Water Rinses from Day 3',
        description: 'Gentle rinsing after meals promotes epithelialization and tissue healing',
        status: 'Healthy mucosal closure',
        statusType: 'success',
        illustrationKey: 'postop-salt-water-rinse'
      }
    ]
  },

  // === AYUSH WELLNESS (10) ===
  'travelling-to-india-for-ayush-treatment-the-ayush-visa': {
    title: 'AYUSH Visa Application & NABH Hospital Admission Process',
    takeaway: 'India\'s dedicated Ayush (AY) Visa enables seamless international travel for authentic Ayurveda, Yoga, and Naturopathy therapies.',
    steps: [
      {
        number: '1',
        title: 'Medical Visa Invitation Letter',
        description: 'Accredited NABH AYUSH hospital reviews medical records and issues invitation',
        status: 'Official hospital endorsement',
        statusType: 'info',
        illustrationKey: 'ayush-visa-invitation'
      },
      {
        number: '2',
        title: 'Online e-Ayush Visa Portal Submission',
        description: 'Submission of passport, hospital letter and medical records for swift grant',
        status: 'Government visa processing',
        statusType: 'warning',
        illustrationKey: 'ayush-visa-online-submission'
      },
      {
        number: '3',
        title: 'Arrival & Comprehensive Vaidya Assessment',
        description: 'In-depth consultation: Nadi Pariksha (pulse), Prakriti and Vikriti diagnosis',
        status: 'Classical Ayurvedic diagnosis',
        statusType: 'alert',
        illustrationKey: 'ayush-visa-vaidya-assessment'
      },
      {
        number: '4',
        title: 'Residential Cleansing & Wellness Initiation',
        description: 'Commencement of customized daily herbal treatments, yoga and organic diet',
        status: 'Inpatient treatment active',
        statusType: 'success',
        illustrationKey: 'ayush-visa-residential-cleansing'
      }
    ]
  },
  'understanding-panchakarma': {
    title: 'The Classical 5-Action Panchakarma Cleansing Sequence',
    takeaway: 'The sequential stages of Purva Karma, Pradhana Karma, and Paschat Karma dislodge deep cellular toxins and restore dosha balance.',
    steps: [
      {
        number: '1',
        title: 'Purva Karma: Snehana & Swedana',
        description: 'Internal medicated ghee and warm herbal oil massages loosen deep cellular toxins',
        status: 'Pre-cleansing tissue lubrication',
        statusType: 'info',
        illustrationKey: 'panchakarma-snehana-swedana'
      },
      {
        number: '2',
        title: 'Pradhana Karma: Vamana & Virechana',
        description: 'Therapeutic emesis and controlled purgation eliminate Pitta and Kapha toxins',
        status: 'Upper & lower GI toxin evacuation',
        statusType: 'warning',
        illustrationKey: 'panchakarma-vamana-virechana'
      },
      {
        number: '3',
        title: 'Basti (Herbal Enemas) & Nasya',
        description: 'Medicated oil/decoction enemas clear Vata; herbal nasal drops clear head sinuses',
        status: 'Systemic dosha normalization',
        statusType: 'alert',
        illustrationKey: 'panchakarma-basti-nasya'
      },
      {
        number: '4',
        title: 'Paschat Karma: Samsarjana Krama Diet',
        description: 'Gradual graduated reintroduction of light gruels to ignite digestive fire (Agni)',
        status: 'Digestive fire revitalization',
        statusType: 'success',
        illustrationKey: 'panchakarma-samsarjana-diet'
      }
    ]
  },
  'authentic-ayurveda-rejuvenation': {
    title: 'Ayurveda Rasayana Therapy: Ojas Building & Vitality',
    takeaway: 'Rasayana formulations enhance cellular longevity, boost Ojas (immunity), and slow degenerative aging processes.',
    steps: [
      {
        number: '1',
        title: 'Pre-Rasayana Metabolic Cleansing',
        description: 'Gentle detox ensures digestive channels are clear to absorb rejuvenating herbs',
        status: 'Channel clearance (Srotas)',
        statusType: 'info',
        illustrationKey: 'rasayana-channel-clearing'
      },
      {
        number: '2',
        title: 'Agni Ignition & Herbal Bioavailability',
        description: 'Enhancing metabolic fire so tissues (Dhatus) assimilate phytonutrients',
        status: 'Metabolic fire optimization',
        statusType: 'warning',
        illustrationKey: 'rasayana-agni-ignition'
      },
      {
        number: '3',
        title: 'Classical Rasayana Administration',
        description: 'Formulations like Chyawanprash, Ashwagandha and Brahmi nourish deep tissues',
        status: 'Nutritive tissue assimilation',
        statusType: 'alert',
        illustrationKey: 'rasayana-herbal-administration'
      },
      {
        number: '4',
        title: 'Ojas & Immune Vitality Rejuvenation',
        description: 'Deep physical stamina, radiant complexion and heightened mental clarity',
        status: 'Optimal vitality & resilience',
        statusType: 'success',
        illustrationKey: 'rasayana-ojas-vitality'
      }
    ]
  },
  'integrative-post-operative-recovery': {
    title: 'Integrative AYUSH & Modern Surgical Recovery Protocol',
    takeaway: 'Combining modern surgery with Ayurvedic wound healing herbs and gentle pranayama accelerates tissue repair and reduces pain.',
    steps: [
      {
        number: '1',
        title: 'Modern Surgical Incision Clearance',
        description: 'Surgeon confirms primary wound closure and absence of acute complications',
        status: 'Post-surgical clearance baseline',
        statusType: 'info',
        illustrationKey: 'integrative-surgical-clearance'
      },
      {
        number: '2',
        title: 'Herbal Anti-Inflammatory Support',
        description: 'Curcumin, Boswellia (Shallaki) and Guggulu reduce post-surgical swelling',
        status: 'Phytochemical edema reduction',
        statusType: 'warning',
        illustrationKey: 'integrative-anti-inflammatory'
      },
      {
        number: '3',
        title: 'Pranayama & Diaphragmatic Breathwork',
        description: 'Nadi Shodhana breathing oxygenates tissues and soothes autonomic nervous system',
        status: 'Parasympathetic pain relief',
        statusType: 'alert',
        illustrationKey: 'integrative-pranayama-breathing'
      },
      {
        number: '4',
        title: 'Abhyanga & Scar Mobilization',
        description: 'Gentle warm medicated oil massage softens scar tissue and restores mobility',
        status: 'Functional tissue remodeling',
        statusType: 'success',
        illustrationKey: 'integrative-scar-mobilization'
      }
    ]
  },
  'ayurvedic-management-chronic-conditions': {
    title: 'Ayurvedic Chronic Disease Management & Inflammation Protocol',
    takeaway: 'Addressing root metabolic imbalances (Ama) with customized diet, lifestyle, and herbal compounds stabilizes chronic conditions.',
    steps: [
      {
        number: '1',
        title: 'Ama (Metabolic Endotoxin) Identification',
        description: 'White tongue coating, lethargy and joint stiffness signal accumulated Ama',
        status: 'Metabolic toxin diagnosis',
        statusType: 'warning',
        illustrationKey: 'chronic-ama-identification'
      },
      {
        number: '2',
        title: 'Deepana-Pachana Digestive Kindle',
        description: 'Ginger, black pepper and cumin herbal teas kindle digestion to digest Ama',
        status: 'Endotoxin digestion & elimination',
        statusType: 'info',
        illustrationKey: 'chronic-deepana-pachana'
      },
      {
        number: '3',
        title: 'Targeted Herbal Formulations',
        description: 'Single-herb and polyherbal extracts tailored to arthritis, asthma or gut issues',
        status: 'Targeted tissue therapeutic',
        statusType: 'alert',
        illustrationKey: 'chronic-targeted-herbal'
      },
      {
        number: '4',
        title: 'Long-Term Lifestyle (Pathya) Adherence',
        description: 'Wholesome seasonal habits and mindful eating prevent disease recurrence',
        status: 'Sustained symptomatic remission',
        statusType: 'success',
        illustrationKey: 'chronic-pathya-adherence'
      }
    ]
  },
  'choosing-ayush-hospital-india': {
    title: 'AYUSH Hospital Selection: Accreditation & Clinical Checks',
    takeaway: 'Selecting a NABH-accredited AYUSH hospital ensures standardized herbal preparations, qualified doctors, and hygienic treatment facilities.',
    steps: [
      {
        number: '1',
        title: 'NABH Accreditation Verification',
        description: 'Confirming hospital holds National Accreditation Board for Hospitals certification',
        status: 'Quality standard compliance',
        statusType: 'info',
        illustrationKey: 'ayush-hosp-nabh-accreditation'
      },
      {
        number: '2',
        title: 'Doctor Qualification & Credentials',
        description: 'Ensuring senior Vaidyas hold BAMS / MD (Ayurveda) recognized university degrees',
        status: 'Physician credential check',
        statusType: 'warning',
        illustrationKey: 'ayush-hosp-doctor-credentials'
      },
      {
        number: '3',
        title: 'In-House GMP Herbal Pharmacy',
        description: 'Medicines prepared in certified Good Manufacturing Practice sterile facilities',
        status: 'Medicine purity guarantee',
        statusType: 'alert',
        illustrationKey: 'ayush-hosp-gmp-pharmacy'
      },
      {
        number: '4',
        title: 'Integrated Emergency Medical Backup',
        description: 'On-site allopathic ICU and diagnostic lab for complete patient safety',
        status: 'Total clinical safety net',
        statusType: 'success',
        illustrationKey: 'ayush-hosp-emergency-backup'
      }
    ]
  },
  'diet-dinacharya-ayurveda': {
    title: 'Dinacharya: Daily Ayurvedic Circadian Health Routine',
    takeaway: 'Aligning daily habits with biological circadian dosha cycles optimizes digestion, sleep architecture, and mental clarity.',
    steps: [
      {
        number: '1',
        title: 'Brahma Muhurta (Dawn Awakening)',
        description: 'Waking 90 minutes before sunrise when atmospheric Vata brings clarity and peace',
        status: 'Circadian clock synchronization',
        statusType: 'info',
        illustrationKey: 'dinacharya-brahma-muhurta'
      },
      {
        number: '2',
        title: 'Oral Cleansing: Jihwa Nirlekhana & Gandusha',
        description: 'Copper tongue scraping and sesame oil pulling remove overnight oral toxins',
        status: 'Upper digestive detox',
        statusType: 'warning',
        illustrationKey: 'dinacharya-oral-cleansing'
      },
      {
        number: '3',
        title: 'Midday Meal at Peak Pitta',
        description: 'Consuming the largest meal between 12 and 1 PM when digestive fire is strongest',
        status: 'Maximal digestive assimilation',
        statusType: 'alert',
        illustrationKey: 'dinacharya-midday-meal'
      },
      {
        number: '4',
        title: 'Nidra: Early Sleep Before 10 PM',
        description: 'Retiring early in the Kapha cycle ensures deep cellular repair and melatonin surge',
        status: 'Restorative nighttime healing',
        statusType: 'success',
        illustrationKey: 'dinacharya-nidra-sleep'
      }
    ]
  },
  'yoga-therapy-rehabilitation': {
    title: 'Medical Yoga Therapy: Asana, Pranayama & Autonomic Balance',
    takeaway: 'Tailored yoga asanas and vagus nerve-stimulating breathwork lower blood pressure, reduce cortisol, and accelerate neuromuscular rehab.',
    steps: [
      {
        number: '1',
        title: 'Postural & Biomechanical Alignment',
        description: 'Gentle supported asanas with blocks and straps realign spine and joints',
        status: 'Musculoskeletal stabilization',
        statusType: 'info',
        illustrationKey: 'yoga-postural-alignment'
      },
      {
        number: '2',
        title: 'Slow Vagus-Activating Pranayama',
        description: 'Bhramari (humming bee) and Ujjayi breath stimulate vagal parasympathetic tone',
        status: 'Autonomic nervous relaxation',
        statusType: 'warning',
        illustrationKey: 'yoga-vagus-pranayama'
      },
      {
        number: '3',
        title: 'Yoga Nidra (Conscious Deep Relaxation)',
        description: 'Guided progressive body rotation induces regenerative theta brainwave states',
        status: 'Deep neuromuscular de-stressing',
        statusType: 'alert',
        illustrationKey: 'yoga-nidra-relaxation'
      },
      {
        number: '4',
        title: 'Functional Dynamic Integration',
        description: 'Regaining balance, cardiovascular endurance and mental calm for daily living',
        status: 'Holistic mind-body recovery',
        statusType: 'success',
        illustrationKey: 'yoga-functional-integration'
      }
    ]
  },
  'herbal-formulations-safety': {
    title: 'Ayurvedic Herbal Quality & Heavy Metal Safety Standards',
    takeaway: 'Stringent ICP-MS heavy metal testing and microbial screening ensure that modern standardized Ayurvedic formulations are 100% safe.',
    steps: [
      {
        number: '1',
        title: 'Botanical Authentication & Sourcing',
        description: 'DNA barcoding and macroscopic verification confirm pure authentic herbs',
        status: 'Raw material botanical check',
        statusType: 'info',
        illustrationKey: 'ayush-safety-botanical-auth'
      },
      {
        number: '2',
        title: 'ICP-MS Heavy Metal Testing',
        description: 'Inductively coupled plasma testing certifies zero lead, mercury, arsenic or cadmium',
        status: 'Heavy metal safety screening',
        statusType: 'warning',
        illustrationKey: 'ayush-safety-icpms-testing'
      },
      {
        number: '3',
        title: 'Microbial & Pesticide Screening',
        description: 'Testing for aflatoxins, E. coli, Salmonella and chemical pesticide residues',
        status: 'Biological & chemical purity',
        statusType: 'alert',
        illustrationKey: 'ayush-safety-microbial-screen'
      },
      {
        number: '4',
        title: 'Standardized Certificate of Analysis (CoA)',
        description: 'Every batch released with full analytical documentation for international export',
        status: 'Certified medical-grade purity',
        statusType: 'success',
        illustrationKey: 'ayush-safety-certificate-analysis'
      }
    ]
  },
  'inpatient-ayurveda-treatment-expectations': {
    title: 'Inpatient Ayurveda Treatment Program: Daily Schedule',
    takeaway: 'Immersive inpatient Ayurvedic care coordinates treatments, physician checks, and herbal meals in a tranquil healing sanctuary.',
    steps: [
      {
        number: '1',
        title: 'Morning Consultation & Pulse Diagnosis',
        description: 'Daily checkup with treating doctor to review sleep, digestion and therapy adjustments',
        status: 'Daily clinical monitoring',
        statusType: 'info',
        illustrationKey: 'ayush-inp-morning-consult'
      },
      {
        number: '2',
        title: 'Major Therapy Session (Abhyanga / Shirodhara)',
        description: '75-90 minutes of rhythmic medicated oil therapies administered by two therapists',
        status: 'Intensive restorative therapy',
        statusType: 'warning',
        illustrationKey: 'ayush-inp-major-therapy'
      },
      {
        number: '3',
        title: 'Tailored Sattvic Healing Meals',
        description: 'Freshly prepared, organic vegetarian meals prescribed according to dosha state',
        status: 'Medicinal dietary nourishment',
        statusType: 'alert',
        illustrationKey: 'ayush-inp-sattvic-meals'
      },
      {
        number: '4',
        title: 'Evening Guided Meditation & Rest',
        description: 'Chanting, meditation and herbal decoctions promote deep restorative sleep',
        status: 'Nocturnal cellular repair',
        statusType: 'success',
        illustrationKey: 'ayush-inp-evening-meditation'
      }
    ]
  },

  // === GENERAL SURGERY (10) ===
  'laparoscopic-gallbladder-removal': {
    title: 'Laparoscopic Cholecystectomy: Trocar Access to Extraction',
    takeaway: 'Clipping the cystic duct and artery within Calot\'s triangle allows safe gallbladder removal through tiny keyhole incisions.',
    steps: [
      {
        number: '1',
        title: '4-Port Trocar Access & Pneumoperitoneum',
        description: 'Umbilical port placed and CO₂ insufflated to 12-14 mmHg for clear vision',
        status: 'Minimally invasive keyhole entry',
        statusType: 'info',
        illustrationKey: 'chole-trocar-pneumo'
      },
      {
        number: '2',
        title: 'Calot\'s Triangle Critical View of Safety',
        description: 'Dissecting cystic duct and cystic artery free from all surrounding tissue',
        status: 'Critical view of safety (CVS)',
        statusType: 'warning',
        illustrationKey: 'chole-calots-triangle'
      },
      {
        number: '3',
        title: 'Titanium Hem-o-lok Clipping & Transection',
        description: 'Two proximal clips and one distal clip placed before sharp division',
        status: 'Airtight vascular ligation',
        statusType: 'alert',
        illustrationKey: 'chole-clipping-transection'
      },
      {
        number: '4',
        title: 'Endobag Gallbladder Extraction via Umbilicus',
        description: 'Gallbladder placed in sterile bag and retrieved without peritoneal spillage',
        status: 'Spill-free organ retrieval',
        statusType: 'success',
        illustrationKey: 'chole-endobag-extraction'
      }
    ]
  },
  'minimally-invasive-hernia-repair': {
    title: 'Laparoscopic TAPP/TEP Inguinal Hernia Mesh Repair',
    takeaway: 'Placing a large polypropylene mesh in the pre-peritoneal space covers all potential hernia orifices with minimal recurrence.',
    steps: [
      {
        number: '1',
        title: 'Pre-Peritoneal Space Creation',
        description: 'Balloon dissection or peritoneal flap creates optical corridor behind abdominal wall',
        status: 'Anatomical plane development',
        statusType: 'info',
        illustrationKey: 'hernia-pre-peritoneal-space'
      },
      {
        number: '2',
        title: 'Hernia Sac Reduction from Myopectineal Orifice',
        description: 'Protruding fat or bowel gently pulled back into abdominal cavity',
        status: 'Complete hernia sac reduction',
        statusType: 'warning',
        illustrationKey: 'hernia-sac-reduction'
      },
      {
        number: '3',
        title: '15x10cm Lightweight Mesh Placement',
        description: 'Large porous mesh covers direct, indirect and femoral hernia triangles completely',
        status: 'Tension-free defect coverage',
        statusType: 'alert',
        illustrationKey: 'hernia-mesh-placement'
      },
      {
        number: '4',
        title: 'Peritoneal Flap Closure & Deflation',
        description: 'Peritoneum closed over mesh with absorbable clips, preventing bowel adhesions',
        status: 'Adhesion-free peritoneal closure',
        statusType: 'success',
        illustrationKey: 'hernia-peritoneal-closure'
      }
    ]
  },
  'appendicitis-laparoscopic-appendectomy': {
    title: 'Acute Appendicitis & Laparoscopic Appendectomy Protocol',
    takeaway: 'Prompt keyhole appendectomy prevents appendix perforation, peritonitis, and protracted hospital stays.',
    steps: [
      {
        number: '1',
        title: 'Fecalith Obstruction & Appendiceal Inflammation',
        description: 'Blocked appendiceal lumen causes swelling, ischemia and right lower quadrant pain',
        status: 'Acute inflammatory obstruction',
        statusType: 'danger',
        illustrationKey: 'append-fecalith-inflammation'
      },
      {
        number: '2',
        title: '3-Port Laparoscopic Visualization',
        description: 'Camera and micro-instruments locate inflamed appendix at cecal base',
        status: 'Keyhole visual localization',
        statusType: 'info',
        illustrationKey: 'append-laparoscopic-ports'
      },
      {
        number: '3',
        title: 'Mesoappendix Bipolar Cautery & Endoloop Ligation',
        description: 'Appendicular artery coagulated; base secured with double pre-tied Endoloops',
        status: 'Base vascular ligation',
        statusType: 'warning',
        illustrationKey: 'append-endoloop-ligation'
      },
      {
        number: '4',
        title: 'Endobag Retrieval & Peritoneal Wash',
        description: 'Appendix removed inside specimen pouch followed by warm saline wash',
        status: 'Clean intra-abdominal closure',
        statusType: 'success',
        illustrationKey: 'append-endobag-retrieval'
      }
    ]
  },
  'advanced-laparoscopic-gi-surgery': {
    title: 'Advanced Laparoscopic GI Surgery: Precision Dissection',
    takeaway: 'High-definition 4K laparoscopy and ultrasonic shears allow intricate gastrointestinal surgery with minimal blood loss and fast recovery.',
    steps: [
      {
        number: '1',
        title: '4K Ultra-HD Diagnostic Laparoscopy',
        description: 'Magnified optical inspection of peritoneal cavity, liver and mesenteric borders',
        status: 'High-definition cavity mapping',
        statusType: 'info',
        illustrationKey: 'lapgi-4k-visualization'
      },
      {
        number: '2',
        title: 'Ultrasonic Shears Energy Dissection',
        description: 'Simultaneous tissue cutting and vessel coagulation up to 5mm with minimal thermal spread',
        status: 'Harmonic energy dissection',
        statusType: 'warning',
        illustrationKey: 'lapgi-ultrasonic-shears'
      },
      {
        number: '3',
        title: 'Intracorporeal Laparoscopic Suturing',
        description: 'Microsurgical needle drivers create leak-proof bowel anastomoses inside the body',
        status: 'Precision intracorporeal suture',
        statusType: 'alert',
        illustrationKey: 'lapgi-intracorporeal-suture'
      },
      {
        number: '4',
        title: 'Early Bowel Function Return',
        description: 'Minimal handling of bowel enables same-day liquids and discharge within 48 hours',
        status: 'Rapid gastrointestinal recovery',
        statusType: 'success',
        illustrationKey: 'lapgi-early-bowel-return'
      }
    ]
  },
  'minimally-invasive-colorectal-surgery': {
    title: 'Laparoscopic Colorectal Resection: TME & Stapled Anastomosis',
    takeaway: 'Following embryonic total mesorectal excision (TME) planes maximizes oncological clearance while preserving urinary and sexual nerve bundles.',
    steps: [
      {
        number: '1',
        title: 'High Ligation of Inferior Mesenteric Artery',
        description: 'Vascular pedicle clipped at origin to clear regional lymphatic drainage basin',
        status: 'Radical oncological lymphadenectomy',
        statusType: 'info',
        illustrationKey: 'colon-high-ligation-ima'
      },
      {
        number: '2',
        title: 'Total Mesorectal Excision (TME) Plane',
        description: 'Sharp dissection along holy plane preserves pelvic autonomic nerve plexuses',
        status: 'Nerve-sparing oncological plane',
        statusType: 'warning',
        illustrationKey: 'colon-tme-holy-plane'
      },
      {
        number: '3',
        title: 'Double-Stapled Circular Anastomosis',
        description: 'Circular end-to-end stapler connects colon to rectum without manual tension',
        status: 'Mechanical circular anastomosis',
        statusType: 'alert',
        illustrationKey: 'colon-circular-stapling'
      },
      {
        number: '4',
        title: 'Airtight Bubble Leak Test',
        description: 'Rigid sigmoidoscopy under saline immersion confirms intact, leak-proof seal',
        status: 'Anastomotic integrity verified',
        statusType: 'success',
        illustrationKey: 'colon-bubble-leak-test'
      }
    ]
  },
  'preparing-abdominal-laparoscopic-surgery': {
    title: 'Laparoscopic Pre-Operative Preparation Checklist',
    takeaway: 'Pre-operative carbohydrate loading and bowel preparation reduce surgical stress and accelerate post-operative recovery (ERAS protocol).',
    steps: [
      {
        number: '1',
        title: 'Pre-Anesthetic Cardiac & Blood Clearance',
        description: 'ECG, complete blood counts, coagulation profile and chest radiography',
        status: 'Anesthetic safety clearance',
        statusType: 'info',
        illustrationKey: 'preop-cardiac-clearance'
      },
      {
        number: '2',
        title: 'ERAS Clear Carbohydrate Loading',
        description: 'Clear carbohydrate drink 2 hours before surgery prevents insulin resistance and dehydration',
        status: 'Metabolic pre-habilitation',
        statusType: 'warning',
        illustrationKey: 'preop-carbohydrate-drink'
      },
      {
        number: '3',
        title: 'Chlorhexidine Antiseptic Shower',
        description: 'Pre-operative skin decolonization dramatically lowers surgical site infection rates',
        status: 'Cutaneous infection prevention',
        statusType: 'alert',
        illustrationKey: 'preop-chlorhexidine-shower'
      },
      {
        number: '4',
        title: 'Sequential Pneumatic Compression Calf Boots',
        description: 'Calf sleeves applied before anesthesia induction prevent deep vein thrombosis (DVT)',
        status: 'Venous thromboembolism protection',
        statusType: 'success',
        illustrationKey: 'preop-pneumatic-boots'
      }
    ]
  },
  'post-operative-wound-care': {
    title: 'Surgical Wound Healing Phases & Infection Prevention',
    takeaway: 'Keeping surgical dressings clean and dry for the first 48 hours allows primary epithelial seal formation, preventing wound infection.',
    steps: [
      {
        number: '1',
        title: 'Hemostasis & Fibrin Clot Formation',
        description: 'Platelet plug and fibrin mesh seal severed micro-capillaries within hours',
        status: 'Initial vascular seal',
        statusType: 'info',
        illustrationKey: 'wound-hemostasis-fibrin'
      },
      {
        number: '2',
        title: '48-Hour Sterile Dressing Barrier',
        description: 'Waterproof barrier dressing shields incision from external bacteria',
        status: 'Bacterial contamination barrier',
        statusType: 'warning',
        illustrationKey: 'wound-sterile-dressing'
      },
      {
        number: '3',
        title: 'Granulation & Collagen Cross-Linking',
        description: 'Fibroblasts synthesize collagen, steadily strengthening wound tensile strength',
        status: 'Dermal structural rebuilding',
        statusType: 'alert',
        illustrationKey: 'wound-collagen-granulation'
      },
      {
        number: '4',
        title: 'Flat, Pliant Hairline Scar Formation',
        description: 'Incision matures into faint hairline mark without keloid or hypertrophic thickening',
        status: 'Clean aesthetic scar maturation',
        statusType: 'success',
        illustrationKey: 'wound-clean-hairline-scar'
      }
    ]
  },
  'safe-travel-after-general-surgery': {
    title: 'Safe Air Travel Protocol After Laparoscopic Surgery',
    takeaway: 'Waiting for laparoscopic gas absorption and wearing graduated compression stockings ensure safe, comfortable long-haul flights.',
    steps: [
      {
        number: '1',
        title: 'Peritoneal Gas (CO₂) Resorption',
        description: 'Residual CO₂ fully absorbed by body tissues over 48-72 hours, preventing cabin pain',
        status: 'Gas cavity resolution',
        statusType: 'info',
        illustrationKey: 'travel-gas-resorption'
      },
      {
        number: '2',
        title: 'Fit-to-Fly Clinical Examination',
        description: 'Surgeon checks wound closure, bowel regularity and absence of fever before issuing certificate',
        status: 'Physician medical clearance',
        statusType: 'warning',
        illustrationKey: 'travel-fit-to-fly'
      },
      {
        number: '3',
        title: 'Graduated Compression Stockings (Class II)',
        description: '18-24 mmHg knee-high stockings maintain venous velocity in pressurized cabin',
        status: 'In-flight DVT prophylaxis',
        statusType: 'alert',
        illustrationKey: 'travel-compression-stockings'
      },
      {
        number: '4',
        title: 'In-Flight Hydration & Aisle Strolls',
        description: 'Drinking 250ml water per hour and hourly walks down the aircraft aisle',
        status: 'Safe international journey',
        statusType: 'success',
        illustrationKey: 'travel-inflight-hydration'
      }
    ]
  },
  'understanding-general-anaesthesia': {
    title: 'General Anaesthesia Continuum: Induction to PACU Recovery',
    takeaway: 'Modern multimodal general anaesthesia combines short-acting agents, airway control, and depth-of-anaesthesia monitoring for gentle waking.',
    steps: [
      {
        number: '1',
        title: 'Pre-Oxygenation & IV Induction',
        description: '100% oxygen via mask followed by IV propofol producing calm sleep in 30 seconds',
        status: 'Smooth unconsciousness induction',
        statusType: 'info',
        illustrationKey: 'anesth-iv-induction'
      },
      {
        number: '2',
        title: 'Endotracheal Airway & BIS Monitoring',
        description: 'Securing airway with breathing tube while BIS brainwave monitor ensures perfect depth',
        status: 'Secure ventilation & brain monitoring',
        statusType: 'warning',
        illustrationKey: 'anesth-airway-bis-monitor'
      },
      {
        number: '3',
        title: 'Inhalational Maintenance & Analgesia',
        description: 'Sevoflurane vapor and continuous multimodal analgesia prevent any surgical sensation',
        status: 'Balanced operative maintenance',
        statusType: 'alert',
        illustrationKey: 'anesth-balanced-maintenance'
      },
      {
        number: '4',
        title: 'Neuromuscular Reversal & PACU Emergence',
        description: 'Sugammadex rapidly reverses muscle relaxation; patient awakens clear-headed in recovery',
        status: 'Rapid, clear-headed recovery',
        statusType: 'success',
        illustrationKey: 'anesth-reversal-pacu'
      }
    ]
  },
  'returning-normal-activities-after-surgery': {
    title: 'Graduated Return to Activity & Work Milestones',
    takeaway: 'Following a staged activity timeline prevents incisional hernia formation while allowing prompt return to work and driving.',
    steps: [
      {
        number: '1',
        title: 'Days 1-3: Gentle Indoor Walking',
        description: 'Frequent light strolls around the house prevent blood clots and stimulate bowels',
        status: 'Initial home mobilization',
        statusType: 'info',
        illustrationKey: 'activity-gentle-walking'
      },
      {
        number: '2',
        title: 'Week 1-2: Desk Work & Light Driving',
        description: 'Return to sedentary office work and driving once pain medicines are discontinued',
        status: 'Sedentary activity resumption',
        statusType: 'warning',
        illustrationKey: 'activity-desk-work-driving'
      },
      {
        number: '3',
        title: 'Weeks 3-4: Aerobic Cardio & Stretching',
        description: 'Brisk walking, stationary cycling and gentle stretching without straining abdomen',
        status: 'Cardiovascular endurance building',
        statusType: 'alert',
        illustrationKey: 'activity-cardio-stretching'
      },
      {
        number: '4',
        title: 'Week 6: Heavy Lifting & Sports Clearance',
        description: 'Full gym workouts, heavy lifting (>10kg) and competitive sports cleared by surgeon',
        status: 'Unrestricted athletic capability',
        statusType: 'success',
        illustrationKey: 'activity-heavy-lifting-sports'
      }
    ]
  },

  // === COSMETIC & PLASTIC SURGERY (10) ===
  'rhinoplasty-aesthetic-functional-correction': {
    title: 'Open Structural Rhinoplasty: Aesthetic & Airway Correction',
    takeaway: 'Open rhinoplasty sculpts nasal bone and cartilage while straightening the septum (septoplasty) for balanced breathing and aesthetics.',
    steps: [
      {
        number: '1',
        title: 'Inverted-V Columellar Incision',
        description: 'Small stair-step incision allows skin to be elevated, exposing complete cartilaginous framework',
        status: 'Surgical exposure & visualization',
        statusType: 'info',
        illustrationKey: 'rhino-columellar-incision'
      },
      {
        number: '2',
        title: 'Dorsal Hump Reduction & Smoothing',
        description: 'Piezosurgery gently shaves bony and cartilaginous bridge bump without fracturing nasal bones',
        status: 'Dorsal profile refinement',
        statusType: 'warning',
        illustrationKey: 'rhino-dorsal-hump-reduction'
      },
      {
        number: '3',
        title: 'Spreader & Columellar Strut Grafts',
        description: 'Autologous septal cartilage reinforces internal nasal valve and prevents tip droop',
        status: 'Internal airway & structural support',
        statusType: 'alert',
        illustrationKey: 'rhino-spreader-strut-grafts'
      },
      {
        number: '4',
        title: 'External Thermoplastic Splinting',
        description: 'Custom splint stabilizes remodeled nasal bones in perfect symmetry for 7 days',
        status: 'Protective structural splinting',
        statusType: 'success',
        illustrationKey: 'rhino-thermoplastic-splint'
      }
    ]
  },
  'facelift-and-neck-lift-techniques': {
    title: 'Deep Plane & SMAS Facelift: Vertical Vector Rejuvenation',
    takeaway: 'Releasing the facial retaining ligaments and vertically repositioning the deep SMAS layer delivers natural rejuvenation without a pulled look.',
    steps: [
      {
        number: '1',
        title: 'Inconspicuous Pre-Auricular Incision',
        description: 'Incision carefully hidden around tragus and into hairline curves',
        status: 'Concealed surgical hairline corridor',
        statusType: 'info',
        illustrationKey: 'face-preauricular-incision'
      },
      {
        number: '2',
        title: 'Sub-SMAS Deep Plane Dissection',
        description: 'Surgical plane entered beneath the superficial musculoaponeurotic system',
        status: 'Deep anatomical plane entry',
        statusType: 'warning',
        illustrationKey: 'face-deep-plane-dissection'
      },
      {
        number: '3',
        title: 'Zygomatic & Retaining Ligament Release',
        description: 'Releasing tethered facial ligaments allows jowls and malar fat pads to float upwards',
        status: 'Complete ligamentous release',
        statusType: 'alert',
        illustrationKey: 'face-ligament-release'
      },
      {
        number: '4',
        title: 'Vertical Vector Suspension & Tension-Free Closure',
        description: 'Deep tissues suspended vertically; skin redraped with zero tension on earlobes',
        status: 'Natural youthful facial contour',
        statusType: 'success',
        illustrationKey: 'face-vertical-suspension'
      }
    ]
  },
  'post-bariatric-body-contouring': {
    title: 'Circumferential Body Lift / Lower Abdominoplasty Protocol',
    takeaway: 'Excision of redundant lax skin folds combined with rectus abdominis muscle repair restores a tight, athletic body silhouette.',
    steps: [
      {
        number: '1',
        title: 'Standing Pre-Op Symmetry Markings',
        description: 'Precision mapping of excess skin apron (pannus) while patient is standing upright',
        status: 'Standing topographical demarcation',
        statusType: 'info',
        illustrationKey: 'contour-standing-markings'
      },
      {
        number: '2',
        title: 'Rectus Diastasis Muscle Plication',
        description: 'Internal heavy permanent suturing draws separated abdominal wall muscles together',
        status: 'Abdominal core tightening',
        statusType: 'warning',
        illustrationKey: 'contour-rectus-plication'
      },
      {
        number: '3',
        title: 'Redundant Pannus Resection',
        description: 'Surgical excision of sagging apron of lower abdominal skin and fat',
        status: 'Bulk tissue contour excision',
        statusType: 'alert',
        illustrationKey: 'contour-pannus-resection'
      },
      {
        number: '4',
        title: 'Layered Tension-Free Closure & Compression',
        description: 'Barbed sutures distribute tension across superficial fascial system; compression garment on',
        status: 'Athletic body contour achieved',
        statusType: 'success',
        illustrationKey: 'contour-tension-free-closure'
      }
    ]
  },
  'breast-reconstruction-and-aesthetics': {
    title: 'Autologous DIEP Flap vs Implant Breast Reconstruction',
    takeaway: 'Reconstructing the breast using patient\'s own lower abdominal tissue (DIEP flap) recreates a soft, warm, natural breast that ages naturally.',
    steps: [
      {
        number: '1',
        title: 'DIEP Perforator Harvest',
        description: 'Lower abdominal skin and fat harvested while preserving rectus abdominis muscle integrity',
        status: 'Muscle-sparing tissue harvest',
        statusType: 'info',
        illustrationKey: 'breast-diep-harvest'
      },
      {
        number: '2',
        title: 'Internal Mammary Microvascular Anastomosis',
        description: 'Deep inferior epigastric vessels sutured to internal mammary vessels under microscope',
        status: 'Microvascular revascularization',
        statusType: 'warning',
        illustrationKey: 'breast-mammary-anastomosis'
      },
      {
        number: '3',
        title: 'Mound Shaping & Symmetrical Projection',
        description: 'Tissue tailored into natural anatomical teardrop projection matching contralateral breast',
        status: 'Anatomical breast mound creation',
        statusType: 'alert',
        illustrationKey: 'breast-mound-projection'
      },
      {
        number: '4',
        title: 'Nipple-Areolar Complex Reconstruction',
        description: 'Local skin flap nipple creation followed by 3D micropigmentation medical tattooing',
        status: 'Complete aesthetic restoration',
        statusType: 'success',
        illustrationKey: 'breast-nipple-areola'
      }
    ]
  },
  'liposuction-high-definition-sculpting': {
    title: 'VASER High-Definition Ultrasound Liposculpture',
    takeaway: 'Ultrasound energy emulsifies stubborn fat while preserving blood vessels, allowing fine etching of muscular shadows and athletic contours.',
    steps: [
      {
        number: '1',
        title: 'Tumescent Solution Infiltration',
        description: 'Saline, adrenaline and lidocaine injected to constrict blood vessels and numb tissues',
        status: 'Hemostatic tissue priming',
        statusType: 'info',
        illustrationKey: 'lipo-tumescent-infiltration'
      },
      {
        number: '2',
        title: 'VASER Ultrasonic Cavitation',
        description: 'High-frequency acoustic probes shake fat cells loose from collagen without tearing nerves',
        status: 'Selective fat cell emulsification',
        statusType: 'warning',
        illustrationKey: 'lipo-vaser-cavitation'
      },
      {
        number: '3',
        title: 'Power-Assisted Cannula Aspiration',
        description: 'Micro-cannulas gently suction out liquefied fat through tiny 3mm hidden puncture sites',
        status: 'High-definition fat removal',
        statusType: 'alert',
        illustrationKey: 'lipo-cannula-aspiration'
      },
      {
        number: '4',
        title: 'Anatomical Etching & Skin Retraction',
        description: 'Selective shadow sculpting reveals rectus abdominis and oblique muscle borders',
        status: 'Sculpted muscular definition',
        statusType: 'success',
        illustrationKey: 'lipo-anatomical-etching'
      }
    ]
  },
  'blepharoplasty-eyelid-surgery': {
    title: 'Upper & Lower Blepharoplasty: Hooding & Fat Bag Removal',
    takeaway: 'Precision excision of hooded upper eyelid skin and transconjunctival lower fat repositioning restores youthful, refreshed eyes.',
    steps: [
      {
        number: '1',
        title: 'Upper Crease Pinch Marking',
        description: 'Calibrated calipers mark excess drooping skin precisely within natural supratarsal fold',
        status: 'Natural eyelid crease demarcation',
        statusType: 'info',
        illustrationKey: 'bleph-crease-marking'
      },
      {
        number: '2',
        title: 'Redundant Skin & Muscle Excision',
        description: 'Overhanging skin and strip of orbicularis muscle excised without impairing eye closure',
        status: 'Hooding relief & clear vision',
        statusType: 'warning',
        illustrationKey: 'bleph-redundant-skin-excision'
      },
      {
        number: '3',
        title: 'Transconjunctival Lower Fat Repositioning',
        description: 'Lower eyelid fat pads transposed into tear trough groove through hidden inside-eyelid cut',
        status: 'Tear trough hollow correction',
        statusType: 'alert',
        illustrationKey: 'bleph-fat-repositioning'
      },
      {
        number: '4',
        title: 'Subcuticular Hairline Closure',
        description: 'Microscopic 6-0 sutures close skin seamlessly, leaving an invisible crease scar',
        status: 'Refreshed, alert eye appearance',
        statusType: 'success',
        illustrationKey: 'bleph-subcuticular-closure'
      }
    ]
  },
  'scar-revision-reconstructive-care': {
    title: 'Surgical Scar Revision: Z-Plasty & Tension Realignment',
    takeaway: 'Z-plasty changes the direction of a contracted scar to match relaxed skin tension lines, breaking up straight-line visibility.',
    steps: [
      {
        number: '1',
        title: 'Contracted Hypertrophic Scar Analysis',
        description: 'Assessing scar contracture across joint or facial relaxed skin tension lines (RSTL)',
        status: 'Biomechanical vector assessment',
        statusType: 'warning',
        illustrationKey: 'scar-contracture-analysis'
      },
      {
        number: '2',
        title: 'Geometric Z-Plasty Flap Design',
        description: 'Central limb excision flanked by two 60-degree angled triangular skin flaps',
        status: 'Geometric flap planning',
        statusType: 'info',
        illustrationKey: 'scar-zplasty-flaps'
      },
      {
        number: '3',
        title: 'Triangular Flap Transposition',
        description: 'Interchanging triangular flaps reorients scar line by 90 degrees along natural skin folds',
        status: 'Vector realignment & lengthening',
        statusType: 'alert',
        illustrationKey: 'scar-flap-transposition'
      },
      {
        number: '4',
        title: 'Tension-Free Micro-Suturing & Silicone Care',
        description: 'Inverted intradermal sutures and medical-grade silicone gel sheet healing',
        status: 'Inconspicuous flat hairline scar',
        statusType: 'success',
        illustrationKey: 'scar-silicone-healing'
      }
    ]
  },
  'planning-cosmetic-surgery-india': {
    title: 'International Cosmetic Surgery Travel & Recovery Timeline',
    takeaway: 'Structured travel scheduling with pre-flight virtual consults ensures ample recovery time before safe international return.',
    steps: [
      {
        number: '1',
        title: 'Virtual 3D Consultation & Surgical Plan',
        description: 'High-res photos and video consultation with board-certified plastic surgeon',
        status: 'Pre-travel aesthetic planning',
        statusType: 'info',
        illustrationKey: 'cosmetic-travel-virtual-consult'
      },
      {
        number: '2',
        title: 'Day 1: In-Person Assessment & Markings',
        description: 'Comprehensive physical examination, anesthesia clearance and 3D simulation review',
        status: 'Surgical clearance & demarcation',
        statusType: 'warning',
        illustrationKey: 'cosmetic-travel-inperson-markings'
      },
      {
        number: '3',
        title: 'Days 2-7: Accredited Hospital & Luxury Recovery',
        description: 'Surgery in NABH/JCI theater followed by recovery resort stay with nursing support',
        status: 'Monitored post-op healing',
        statusType: 'alert',
        illustrationKey: 'cosmetic-travel-luxury-recovery'
      },
      {
        number: '4',
        title: 'Day 10-14: Suture Removal & Safe Flight Home',
        description: 'Final clinical inspection, splint removal and fit-to-fly certification',
        status: 'Safe departure with gorgeous results',
        statusType: 'success',
        illustrationKey: 'cosmetic-travel-safe-flight'
      }
    ]
  },
  'non-surgical-facial-aesthetics': {
    title: 'Non-Surgical Facial Aesthetics: Hyaluronic Acid & Neuromodulators',
    takeaway: 'Deep cannula hyaluronic acid placement restores youthful midface volume while neuromodulators soften dynamic expression lines.',
    steps: [
      {
        number: '1',
        title: 'Facial Fat Pad Vector Assessment',
        description: 'Mapping volume loss in deep medial cheek fat, temples and piriform aperture',
        status: '3D facial volume mapping',
        statusType: 'info',
        illustrationKey: 'nonsurg-fatpad-mapping'
      },
      {
        number: '2',
        title: 'Micro-Cannula Dermal Filler Placement',
        description: 'Blunt-tip flexible cannula deposits cross-linked hyaluronic acid on periosteum',
        status: 'Vascular-safe volume restoration',
        statusType: 'warning',
        illustrationKey: 'nonsurg-cannula-filler'
      },
      {
        number: '3',
        title: 'Targeted Neuromodulator Micro-Injections',
        description: 'Botulinum protein injected into frontalis, corrugator and orbicularis muscles',
        status: 'Dynamic wrinkle relaxation',
        statusType: 'alert',
        illustrationKey: 'nonsurg-neuromodulator-botox'
      },
      {
        number: '4',
        title: 'Natural, Rejuvenated Harmony',
        description: 'Lifted cheekbones, softened nasolabial folds and smooth, unwrinkled forehead',
        status: 'Radiant non-surgical rejuvenation',
        statusType: 'success',
        illustrationKey: 'nonsurg-natural-harmony'
      }
    ]
  },
  'long-term-results-aesthetic-surgery': {
    title: 'Maintaining Aesthetic Surgery Results: Skin Health & Sun Shield',
    takeaway: 'Daily broad-spectrum SPF 50+, medical-grade retinoids, and healthy lifestyle choices preserve aesthetic surgery results for 10-15+ years.',
    steps: [
      {
        number: '1',
        title: 'Broad-Spectrum SPF 50+ UVA/UVB Shield',
        description: 'Preventing ultraviolet degradation of newly healed dermal collagen and elastin fibers',
        status: 'Photodamage protection shield',
        statusType: 'info',
        illustrationKey: 'longterm-spf50-shield'
      },
      {
        number: '2',
        title: 'Medical-Grade Retinoid Night Care',
        description: 'Prescription tretinoin stimulates epidermal cell turnover and dermal collagen synthesis',
        status: 'Active collagen regeneration',
        statusType: 'warning',
        illustrationKey: 'longterm-retinoid-care'
      },
      {
        number: '3',
        title: 'Stable Weight Maintenance',
        description: 'Avoiding large weight fluctuations preserves tight skin contours and body shape',
        status: 'Contour stability preservation',
        statusType: 'alert',
        illustrationKey: 'longterm-stable-weight'
      },
      {
        number: '4',
        title: 'Annual Non-Invasive Skin Tightening',
        description: 'Ultrasound (Ultherapy) or radiofrequency maintenance maintains surgical firmness for decades',
        status: 'Decade-long youthful vitality',
        statusType: 'success',
        illustrationKey: 'longterm-annual-tightening'
      }
    ]
  }
};

// Now combine all 155 articles into a single master map!
const masterFlowcharts = {};

manifest.forEach(art => {
  const orig = origMap.get(art.slug);
  if (orig && orig.diagram) {
    // 59 original diagrams from PDF
    const steps = orig.diagram.steps.map((st, sIdx) => {
      // Determine statusType
      let statusType = 'info';
      if (sIdx === 0) statusType = 'info';
      else if (sIdx === 1) statusType = 'warning';
      else if (sIdx === stepsCountMinus1(orig.diagram.steps.length, sIdx)) statusType = 'success';
      else statusType = 'alert';

      return {
        number: String(st.number || sIdx + 1),
        title: st.title,
        description: st.description,
        status: getSensibleStatus(orig.specialty, st.title, sIdx, orig.diagram.steps.length),
        statusType: getSensibleStatusType(st.title, sIdx, orig.diagram.steps.length),
        illustrationKey: `${art.slug}-step-${st.number || sIdx + 1}`
      };
    });

    masterFlowcharts[art.slug] = {
      title: orig.diagram.title,
      takeaway: orig.diagram.takeaway || generateTailoredTakeaway(orig.specialty, orig.diagram.title, art.title),
      steps
    };
  } else if (bespokeDictionary[art.slug]) {
    // 96 bespoke diagrams
    masterFlowcharts[art.slug] = bespokeDictionary[art.slug];
  } else {
    console.error('MISSING DIAGRAM FOR:', art.slug, art.title);
  }
});

function stepsCountMinus1(len, idx) {
  return len - 1;
}

function getSensibleStatusType(title, idx, total) {
  const t = title.toLowerCase();
  if (idx === total - 1 || t.includes('restore') || t.includes('relief') || t.includes('recover') || t.includes('success') || t.includes('rehabilitation') || t.includes('normal')) {
    return 'success';
  }
  if (t.includes('block') || t.includes('rupture') || t.includes('damage') || t.includes('fail') || t.includes('severe') || t.includes('emergency')) {
    return 'danger';
  }
  if (t.includes('plaque') || t.includes('narrow') || t.includes('stenosis') || t.includes('tear') || t.includes('atrophy')) {
    return 'warning';
  }
  if (t.includes('implant') || t.includes('stent') || t.includes('graft') || t.includes('surgery') || t.includes('resection') || t.includes('cut')) {
    return 'alert';
  }
  return 'info';
}

function getSensibleStatus(specialty, title, idx, total) {
  if (idx === total - 1) return 'Restored physiological function';
  if (idx === 0) return 'Primary clinical presentation';
  if (idx === 1) return 'Pathological progression';
  return 'Targeted clinical intervention';
}

function generateTailoredTakeaway(specialty, diagTitle, artTitle) {
  return `Targeted ${specialty} interventions and evidence-based protocols provide effective symptom control and promote rapid clinical recovery.`;
}

console.log('Total master flowcharts prepared:', Object.keys(masterFlowcharts).length);
fs.writeFileSync('scratch/master_155_flowcharts.json', JSON.stringify(masterFlowcharts, null, 2));
console.log('Saved scratch/master_155_flowcharts.json');
