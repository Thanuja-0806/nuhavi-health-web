const fs = require('fs');

const data = JSON.parse(fs.readFileSync('scratch/master_155_flowcharts.json', 'utf8'));

// 1. Cardiology: what-is-coronary-artery-disease (Matches Reference Image 1 & 2 directly)
data['what-is-coronary-artery-disease'] = {
  title: "How a Coronary Artery Narrows",
  takeaway: "This can reduce blood flow to the heart and cause chest pain, heart attack or other complications.",
  steps: [
    {
      number: "1",
      title: "Healthy Artery",
      description: "Smooth inner wall, free blood flow",
      status: "Blood flows freely to heart muscle",
      statusType: "success",
      imageUrl: "/images/flowcharts/cardiology/cad-step-1.jpg"
    },
    {
      number: "2",
      title: "Plaque Builds Up",
      description: "Cholesterol and fat collect in the wall",
      status: "Narrower channel for blood",
      statusType: "warning",
      imageUrl: "/images/flowcharts/cardiology/cad-step-2.jpg"
    },
    {
      number: "3",
      title: "Artery Narrows",
      description: "Less blood reaches the heart muscle",
      status: "Reduced blood flow",
      statusType: "alert",
      imageUrl: "/images/flowcharts/cardiology/cad-step-3.jpg"
    },
    {
      number: "4",
      title: "Plaque Ruptures",
      description: "A clot can block the artery completely",
      status: "Complete blockage",
      statusType: "danger",
      imageUrl: "/images/flowcharts/cardiology/cad-step-4.jpg"
    }
  ]
};

// 2. Cardiology: heart-attack-early-warning-signs-you-should-never-ignore (Fixes user screenshot!)
data['heart-attack-early-warning-signs-you-should-never-ignore'] = {
  title: "What to do in a suspected heart attack",
  takeaway: "Emergency action within the golden hour saves heart muscle and dramatically increases heart attack survival.",
  steps: [
    {
      number: "1",
      title: "Stop and rest",
      description: "Sit down, do not exert yourself",
      status: "Rest immediately to reduce heart strain",
      statusType: "warning",
      illustrationKey: "heart-attack-step-1"
    },
    {
      number: "2",
      title: "Call for help",
      description: "Dial 108 or 112, or your local emergency number",
      status: "Call 108 / 112 ambulance immediately",
      statusType: "danger",
      illustrationKey: "heart-attack-step-2"
    },
    {
      number: "3",
      title: "Do not drive yourself",
      description: "Wait for an ambulance or be driven",
      status: "Paramedic care with continuous ECG",
      statusType: "alert",
      illustrationKey: "heart-attack-step-3"
    },
    {
      number: "4",
      title: "Reach a cath-lab hospital",
      description: "Fast treatment saves heart muscle",
      status: "Emergency angioplasty saves heart muscle",
      statusType: "success",
      illustrationKey: "heart-attack-step-4"
    }
  ]
};

// 3. Cardiology: heart-bypass-surgery-cabg-how-does-it-work
data['heart-bypass-surgery-cabg-how-does-it-work'] = {
  title: "How a bypass graft works",
  takeaway: "Bypass surgery creates a durable alternative pathway for oxygen-rich blood to reach ischemic heart muscle.",
  steps: [
    {
      number: "1",
      title: "Blocked artery",
      description: "Plaque stops blood reaching part of the heart",
      status: "Critical arterial occlusion",
      statusType: "danger",
      illustrationKey: "cabg-step-1"
    },
    {
      number: "2",
      title: "Graft harvested",
      description: "A vessel is taken from the chest, leg or arm",
      status: "Healthy conduit prepared (LIMA / Vein)",
      statusType: "info",
      illustrationKey: "cabg-step-2"
    },
    {
      number: "3",
      title: "Graft attached",
      description: "One end above the blockage, one end below",
      status: "Precision microvascular anastomosis",
      statusType: "warning",
      illustrationKey: "cabg-step-3"
    },
    {
      number: "4",
      title: "Blood rerouted",
      description: "Heart muscle receives blood again",
      status: "Coronary perfusion restored",
      statusType: "success",
      illustrationKey: "cabg-step-4"
    }
  ]
};

// 4. Cardiology: angioplasty-and-stenting-explained
data['angioplasty-and-stenting-explained'] = {
  title: "Angioplasty in four steps",
  takeaway: "Drug-eluting stents scaffold narrowed coronary arteries open to restore uninterrupted blood flow.",
  steps: [
    {
      number: "1",
      title: "Access",
      description: "A thin tube enters through the wrist or groin",
      status: "Transradial / transfemoral sheath access",
      statusType: "info",
      illustrationKey: "pci-step-1"
    },
    {
      number: "2",
      title: "Guide wire",
      description: "A fine wire crosses the blockage",
      status: "Lesion crossed under fluoroscopic guidance",
      statusType: "info",
      illustrationKey: "pci-step-2"
    },
    {
      number: "3",
      title: "Balloon",
      description: "A balloon is inflated to push plaque aside",
      status: "Controlled dilation compresses plaque",
      statusType: "warning",
      illustrationKey: "pci-step-3"
    },
    {
      number: "4",
      title: "Stent",
      description: "A mesh tube stays to keep the artery open",
      status: "Drug-eluting stent permanently deployed",
      statusType: "success",
      illustrationKey: "pci-step-4"
    }
  ]
};

// 5. Cardiology: when-does-a-patient-need-heart-valve-replacement
data['when-does-a-patient-need-heart-valve-replacement'] = {
  title: "Choosing a valve treatment",
  takeaway: "Timely valve repair or replacement protects cardiac chamber function before irreversible heart failure develops.",
  steps: [
    {
      number: "1",
      title: "Assess severity",
      description: "Echo shows how badly the valve is affected",
      status: "Echocardiogram measures transvalvular gradient",
      statusType: "info",
      illustrationKey: "valve-step-1"
    },
    {
      number: "2",
      title: "Monitor",
      description: "Mild disease is watched with regular scans",
      status: "Serial ultrasound surveillance",
      statusType: "info",
      illustrationKey: "valve-step-2"
    },
    {
      number: "3",
      title: "Repair if possible",
      description: "Often preferred for the mitral valve",
      status: "Leaflet annuloplasty & chordal repair",
      statusType: "warning",
      illustrationKey: "valve-step-3"
    },
    {
      number: "4",
      title: "Replace",
      description: "Surgery or TAVI when damage is severe",
      status: "Bioprosthetic or mechanical valve replacement",
      statusType: "success",
      illustrationKey: "valve-step-4"
    }
  ]
};

// 6. Cardiology: what-is-a-pacemaker-and-who-needs-one
data['what-is-a-pacemaker-and-who-needs-one'] = {
  title: "How a pacemaker works",
  takeaway: "An implanted pacemaker delivers physiologic electrical pacing whenever intrinsic heart rate falters.",
  steps: [
    {
      number: "1",
      title: "Senses",
      description: "Leads monitor every heartbeat",
      status: "Continuous intrinsic rhythm sensing",
      statusType: "info",
      illustrationKey: "pm-step-1"
    },
    {
      number: "2",
      title: "Detects a pause",
      description: "Heart rate falls too low",
      status: "Bradycardia or sinus arrest detected",
      statusType: "warning",
      illustrationKey: "pm-step-2"
    },
    {
      number: "3",
      title: "Sends a pulse",
      description: "A tiny electrical signal triggers a beat",
      status: "Pacing stimulus depolarizes myocardium",
      statusType: "success",
      illustrationKey: "pm-step-3"
    },
    {
      number: "4",
      title: "Records data",
      description: "Checked at follow-up visits",
      status: "Wireless diagnostic telemetry stored",
      statusType: "info",
      illustrationKey: "pm-step-4"
    }
  ]
};

// 7. Cardiology: understanding-aicd-implantation
data['understanding-aicd-implantation'] = {
  title: "How an AICD responds",
  takeaway: "An AICD provides continuous guarding against fatal ventricular arrhythmias with anti-tachycardia pacing and defibrillation.",
  steps: [
    {
      number: "1",
      title: "Monitors",
      description: "Watches the heart rhythm continuously",
      status: "Real-time electrogram surveillance",
      statusType: "info",
      illustrationKey: "aicd-step-1"
    },
    {
      number: "2",
      title: "Detects danger",
      description: "Spots a life-threatening fast rhythm",
      status: "Ventricular tachycardia or fibrillation detected",
      statusType: "danger",
      illustrationKey: "aicd-step-2"
    },
    {
      number: "3",
      title: "Pacing first",
      description: "Rapid pacing may stop it painlessly",
      status: "Anti-tachycardia pacing (ATP) attempt",
      statusType: "warning",
      illustrationKey: "aicd-step-3"
    },
    {
      number: "4",
      title: "Shock if needed",
      description: "Delivers a shock to restore normal rhythm",
      status: "Synchronized cardioversion / defibrillation",
      statusType: "success",
      illustrationKey: "aicd-step-4"
    }
  ]
};

// 8. Cardiology: heart-failure-symptoms-diagnosis-and-treatment
data['heart-failure-symptoms-diagnosis-and-treatment'] = {
  title: "Daily heart failure self-care",
  takeaway: "Structured daily self-care and fluid tracking keep heart failure compensated and prevent hospital admissions.",
  steps: [
    {
      number: "1",
      title: "Weigh yourself",
      description: "Same time every morning",
      status: "Detect early fluid retention (>1.5kg gain)",
      statusType: "info",
      illustrationKey: "hf-step-1"
    },
    {
      number: "2",
      title: "Check swelling",
      description: "Feet, ankles and abdomen",
      status: "Assess peripheral edema",
      statusType: "warning",
      illustrationKey: "hf-step-2"
    },
    {
      number: "3",
      title: "Take medicines",
      description: "Exactly as prescribed",
      status: "Guideline-directed medical therapy (GDMT)",
      statusType: "info",
      illustrationKey: "hf-step-3"
    },
    {
      number: "4",
      title: "Limit salt and fluid",
      description: "As advised by your doctor",
      status: "Maintains optimal volume status",
      statusType: "success",
      illustrationKey: "hf-step-4"
    }
  ]
};

// 9. Cardiology: life-after-heart-surgery-recovery-and-precautions
data['life-after-heart-surgery-recovery-and-precautions'] = {
  title: "Typical recovery timeline",
  takeaway: "Structured post-operative cardiac rehabilitation promotes bone healing and safely restores aerobic endurance.",
  steps: [
    {
      number: "1",
      title: "Days 1 to 7",
      description: "ICU, then ward; walking starts",
      status: "Inpatient mobilization & sternal protection",
      statusType: "info",
      illustrationKey: "rehab-step-1"
    },
    {
      number: "2",
      title: "Weeks 1 to 6",
      description: "Home recovery; short daily walks",
      status: "Gradual home walking & wound care",
      statusType: "info",
      illustrationKey: "rehab-step-2"
    },
    {
      number: "3",
      title: "Weeks 6 to 12",
      description: "Breastbone heals; cardiac rehab",
      status: "Sternal osseous union & formal rehab",
      statusType: "warning",
      illustrationKey: "rehab-step-3"
    },
    {
      number: "4",
      title: "After 3 months",
      description: "Most people resume full routine",
      status: "Full resumption of daily activities",
      statusType: "success",
      illustrationKey: "rehab-step-4"
    }
  ]
};

// 10. Oncology: understanding-cancer-how-does-it-develop
data['understanding-cancer-how-does-it-develop'] = {
  title: "From normal cell to cancer",
  takeaway: "Accumulation of genetic mutations drives uncontrolled proliferation and the potential for tissue invasion.",
  steps: [
    {
      number: "1",
      title: "Normal cell",
      description: "Grows and divides in a controlled way",
      status: "Regulated cell division & apoptosis",
      statusType: "success",
      illustrationKey: "cancer-dev-step-1"
    },
    {
      number: "2",
      title: "DNA damage",
      description: "Changes in genes that control growth",
      status: "Oncogene activation & tumor suppressor loss",
      statusType: "warning",
      illustrationKey: "cancer-dev-step-2"
    },
    {
      number: "3",
      title: "Uncontrolled growth",
      description: "Damaged cells keep dividing",
      status: "Hyperplasia & dysplasia formation",
      statusType: "alert",
      illustrationKey: "cancer-dev-step-3"
    },
    {
      number: "4",
      title: "Tumour and spread",
      description: "Cells may invade nearby tissue and travel elsewhere",
      status: "Basement membrane invasion & metastasis",
      statusType: "danger",
      illustrationKey: "cancer-dev-step-4"
    }
  ]
};

// 11. Oncology: understanding-the-different-stages-of-cancer
data['understanding-the-different-stages-of-cancer'] = {
  title: "How cancer is staged",
  takeaway: "The TNM system establishes anatomical spread to guide precision multidisciplinary oncological treatment.",
  steps: [
    {
      number: "1",
      title: "T: Tumour",
      description: "Size and how far it has grown locally",
      status: "Primary tumor dimension & local depth",
      statusType: "info",
      illustrationKey: "tnm-step-1"
    },
    {
      number: "2",
      title: "N: Nodes",
      description: "Whether lymph nodes are involved",
      status: "Regional lymph node drainage assessment",
      statusType: "warning",
      illustrationKey: "tnm-step-2"
    },
    {
      number: "3",
      title: "M: Metastasis",
      description: "Whether it has spread to distant organs",
      status: "Distant organ screening (PET-CT / MRI)",
      statusType: "alert",
      illustrationKey: "tnm-step-3"
    },
    {
      number: "4",
      title: "Overall stage",
      description: "Combined into stage 0 to IV",
      status: "Stage grouping determines treatment protocol",
      statusType: "danger",
      illustrationKey: "tnm-step-4"
    }
  ]
};

// 12. Oncology: chemotherapy-what-should-patients-expect
data['chemotherapy-what-should-patients-expect'] = {
  title: "A typical chemotherapy cycle",
  takeaway: "Cyclic administration balances cytotoxic tumor reduction with bone marrow and organ recovery intervals.",
  steps: [
    {
      number: "1",
      title: "Check-up",
      description: "Blood tests and doctor review",
      status: "CBC & renal/liver panel verification",
      statusType: "info",
      illustrationKey: "chemo-step-1"
    },
    {
      number: "2",
      title: "Treatment day",
      description: "Drugs given by drip or tablets",
      status: "Intravenous or oral cytotoxic infusion",
      statusType: "warning",
      illustrationKey: "chemo-step-2"
    },
    {
      number: "3",
      title: "Rest period",
      description: "Body recovers for 1 to 3 weeks",
      status: "Bone marrow & cellular recovery",
      statusType: "info",
      illustrationKey: "chemo-step-3"
    },
    {
      number: "4",
      title: "Next cycle",
      description: "Repeated as planned",
      status: "Subsequent planned therapeutic cycle",
      statusType: "success",
      illustrationKey: "chemo-step-4"
    }
  ]
};

// 13. Oncology: radiation-therapy-explained
data['radiation-therapy-explained'] = {
  title: "Your radiation therapy journey",
  takeaway: "Stereotactic and targeted radiotherapy maximizes ionizing tumor damage while sparing surrounding healthy organs.",
  steps: [
    {
      number: "1",
      title: "Consultation",
      description: "Radiation oncologist plans the approach",
      status: "Multidisciplinary treatment recommendation",
      statusType: "info",
      illustrationKey: "radiation-step-1"
    },
    {
      number: "2",
      title: "Simulation",
      description: "CT scan in treatment position; marks made",
      status: "Immobilization mask & simulation CT scan",
      statusType: "info",
      illustrationKey: "radiation-step-2"
    },
    {
      number: "3",
      title: "Planning",
      description: "Team designs precise beams",
      status: "Dosimetry contouring & beam angles computed",
      statusType: "warning",
      illustrationKey: "radiation-step-3"
    },
    {
      number: "4",
      title: "Treatment",
      description: "Daily sessions of a few minutes",
      status: "Linear accelerator treatment delivered",
      statusType: "success",
      illustrationKey: "radiation-step-4"
    }
  ]
};

// 14. Oncology: immunotherapy-how-does-it-help-fight-cancer
data['immunotherapy-how-does-it-help-fight-cancer'] = {
  title: "How checkpoint inhibitors work",
  takeaway: "Immune checkpoint inhibitors release natural T-cell suppression, empowering the body to eliminate malignant cells.",
  steps: [
    {
      number: "1",
      title: "Cancer hides",
      description: "Cancer cells use 'brakes' to switch off immune cells",
      status: "PD-L1 / PD-1 inhibitory pathway active",
      statusType: "danger",
      illustrationKey: "immuno-step-1"
    },
    {
      number: "2",
      title: "Drug given",
      description: "Checkpoint inhibitor blocks those brakes",
      status: "Monoclonal antibody binds to checkpoint",
      statusType: "warning",
      illustrationKey: "immuno-step-2"
    },
    {
      number: "3",
      title: "T-cell awakens",
      description: "Immune cells recognize cancer as dangerous",
      status: "Cytotoxic CD8+ T-cell activation",
      statusType: "info",
      illustrationKey: "immuno-step-3"
    },
    {
      number: "4",
      title: "Targeted attack",
      description: "Immune system attacks the tumor cells",
      status: "Perforin & granzyme tumor cell lysis",
      statusType: "success",
      illustrationKey: "immuno-step-4"
    }
  ]
};

// 15. Orthopedics: total-hip-replacement-explained
data['total-hip-replacement-explained'] = {
  title: "Parts of a hip replacement",
  takeaway: "The modular hip prosthesis restores anatomical hip articulation with low-friction, durable bearing surfaces.",
  steps: [
    {
      number: "1",
      title: "Socket (cup)",
      description: "Porous titanium shell pressed into the pelvis",
      status: "Biological bone ingrowth into porous shell",
      statusType: "info",
      illustrationKey: "hip-step-1"
    },
    {
      number: "2",
      title: "Liner",
      description: "Ultra-smooth ceramic or polyethylene insert",
      status: "Ultra-low-friction durable bearing liner",
      statusType: "info",
      illustrationKey: "hip-step-2"
    },
    {
      number: "3",
      title: "Ball (head)",
      description: "Polished ceramic or cobalt-chrome sphere",
      status: "Precision ceramic modular head locked on neck",
      statusType: "warning",
      illustrationKey: "hip-step-3"
    },
    {
      number: "4",
      title: "Stem",
      description: "Tapered titanium stem secured in thigh bone",
      status: "Press-fit femoral stem restores leg length",
      statusType: "success",
      illustrationKey: "hip-step-4"
    }
  ]
};

// 16. Spine Surgery: understanding-slip-disc-and-its-symptoms
data['understanding-slip-disc-and-its-symptoms'] = {
  title: "What happens in a slip disc",
  takeaway: "Relieving herniated disc pressure on the spinal nerve stops sciatica and prevents persistent neurological deficit.",
  steps: [
    {
      number: "1",
      title: "Healthy disc",
      description: "Intact annular ring cushioning vertebrae",
      status: "Normal shock-absorbing disc hydration",
      statusType: "success",
      illustrationKey: "disc-step-1"
    },
    {
      number: "2",
      title: "Wear or strain",
      description: "Fissures develop in the outer annulus fibrosus",
      status: "Degenerative radial tear in fibrous ring",
      statusType: "warning",
      illustrationKey: "disc-step-2"
    },
    {
      number: "3",
      title: "Bulge or herniation",
      description: "Gel-like nucleus pulposus pushes outwards",
      status: "Posterolateral disc extrusion beyond canal",
      statusType: "alert",
      illustrationKey: "disc-step-3"
    },
    {
      number: "4",
      title: "Nerve pressure",
      description: "Herniated fragment pinches the spinal nerve root",
      status: "Sciatica & radicular nerve impingement",
      statusType: "danger",
      illustrationKey: "disc-step-4"
    }
  ]
};

// 17. Hair Transplantation: fue-versus-fut-hair-transplantation
data['fue-versus-fut-hair-transplantation'] = {
  title: "Two ways to harvest grafts",
  takeaway: "Both FUE and FUT provide high-survival follicular units, chosen based on donor density and scar preference.",
  steps: [
    {
      number: "1",
      title: "FUE harvesting",
      description: "Individual follicular units extracted with 0.8mm punch",
      status: "Micro-dot circular healing with no linear scar",
      statusType: "info",
      illustrationKey: "hair-step-1"
    },
    {
      number: "2",
      title: "FUT harvesting",
      description: "Donor strip excised from safe permanent zone",
      status: "High-yield stereomicroscopic unit dissection",
      statusType: "info",
      illustrationKey: "hair-step-2"
    },
    {
      number: "3",
      title: "Graft preservation",
      description: "Chilled storage in hypothermic holding solution",
      status: "Maximizes follicular viability and yield",
      statusType: "warning",
      illustrationKey: "hair-step-3"
    },
    {
      number: "4",
      title: "Recipient placement",
      description: "Dense implantation matching natural angle and direction",
      status: "Natural hairline restoration & regrowth",
      statusType: "success",
      illustrationKey: "hair-step-4"
    }
  ]
};

// 18. Kidney Transplant: kidney-transplant-procedure-explained
data['kidney-transplant-procedure-explained'] = {
  title: "How the new kidney connects",
  takeaway: "Microvascular and ureteral anastomoses restore immediate filtration and endocrine renal function.",
  steps: [
    {
      number: "1",
      title: "Placement",
      description: "Lower abdomen, extraperitoneal iliac fossa",
      status: "Right or left iliac fossa preparation",
      statusType: "info",
      illustrationKey: "kidney-step-1"
    },
    {
      number: "2",
      title: "Artery",
      description: "Renal artery anastomosed to external iliac artery",
      status: "End-to-side arterial vascular anastomosis",
      statusType: "warning",
      illustrationKey: "kidney-step-2"
    },
    {
      number: "3",
      title: "Vein",
      description: "Renal vein anastomosed to external iliac vein",
      status: "Venous clamp release & immediate reperfusion",
      statusType: "warning",
      illustrationKey: "kidney-step-3"
    },
    {
      number: "4",
      title: "Ureter",
      description: "Connected to the bladder; urine flows",
      status: "Ureteroneocystostomy with immediate urine flow",
      statusType: "success",
      illustrationKey: "kidney-step-4"
    }
  ]
};

// 19. BMT: what-is-a-bone-marrow-transplant
data['what-is-a-bone-marrow-transplant'] = {
  title: "The idea behind a transplant",
  takeaway: "Conditioning clears diseased hematopoietic marrow, allowing healthy donor stem cells to establish normal blood production.",
  steps: [
    {
      number: "1",
      title: "Diseased marrow",
      description: "Marrow fails or produces malignant abnormal cells",
      status: "Hematopoietic dysfunction / leukemia",
      statusType: "danger",
      illustrationKey: "bmt-step-1"
    },
    {
      number: "2",
      title: "Conditioning",
      description: "Chemotherapy & immunotherapy clears old marrow",
      status: "Myeloablative preparation clears marrow space",
      statusType: "warning",
      illustrationKey: "bmt-step-2"
    },
    {
      number: "3",
      title: "New stem cells",
      description: "Healthy CD34+ cells given through central drip",
      status: "Intravenous infusion of stem cell graft",
      statusType: "info",
      illustrationKey: "bmt-step-3"
    },
    {
      number: "4",
      title: "Engraftment",
      description: "New marrow takes root and produces healthy blood",
      status: "Neutrophil & platelet count recovery",
      statusType: "success",
      illustrationKey: "bmt-step-4"
    }
  ]
};

// Write enriched master_155_flowcharts.json
fs.writeFileSync('scratch/master_155_flowcharts.json', JSON.stringify(data, null, 2), 'utf8');
console.log('Successfully enriched core original diagrams in master_155_flowcharts.json!');
