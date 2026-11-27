const fs = require('fs');

// Master enrichment dictionary for all 105 original articles + 50 new specialty articles
// Maps slug -> { title?: string, takeaway: string, steps: [{ number?: string, title?: string, description?: string, status: string, statusType: string, illustrationKey: string }] }

const enrichmentMap = {
  // --- CARDIOLOGY ---
  'what-is-coronary-artery-disease': {
    takeaway: 'Atherosclerosis progressively restricts coronary blood flow, increasing the risk of myocardial ischemia and heart attack.',
    steps: [
      { status: 'Blood flows freely to heart muscle', statusType: 'success', illustrationKey: 'cad-step-1' },
      { status: 'Narrower channel for blood', statusType: 'warning', illustrationKey: 'cad-step-2' },
      { status: 'Reduced blood flow to myocardium', statusType: 'alert', illustrationKey: 'cad-step-3' },
      { status: 'Complete blockage & ischemia', statusType: 'danger', illustrationKey: 'cad-step-4' }
    ]
  },
  'heart-attack-early-warning-signs-you-should-never-ignore': {
    takeaway: 'Immediate emergency action during a heart attack preserves heart muscle and prevents irreversible damage.',
    steps: [
      { status: 'Rest reduces cardiac workload', statusType: 'warning', illustrationKey: 'mi-step-1' },
      { status: 'Emergency dispatch alerted', statusType: 'alert', illustrationKey: 'mi-step-2' },
      { status: 'Paramedic monitoring during transit', statusType: 'info', illustrationKey: 'mi-step-3' },
      { status: 'Emergency catheterization opens vessel', statusType: 'success', illustrationKey: 'mi-step-4' }
    ]
  },
  'heart-bypass-surgery-cabg-how-does-it-work': {
    takeaway: 'Bypass grafting reroutes blood around severe blockages, restoring healthy oxygen supply to the heart muscle.',
    steps: [
      { status: 'Critical arterial stenosis', statusType: 'danger', illustrationKey: 'cabg-step-1' },
      { status: 'Healthy bypass vessel isolated', statusType: 'info', illustrationKey: 'cabg-step-2' },
      { status: 'Micro-vascular anastomosis complete', statusType: 'warning', illustrationKey: 'cabg-step-3' },
      { status: 'Restored myocardial perfusion', statusType: 'success', illustrationKey: 'cabg-step-4' }
    ]
  },
  'angioplasty-and-stenting-explained': {
    takeaway: 'Balloon angioplasty and stenting physically scaffold narrowed coronary arteries to maintain long-term vessel patency.',
    steps: [
      { status: 'Minimally invasive radial/femoral entry', statusType: 'info', illustrationKey: 'pci-step-1' },
      { status: 'Guidewire traverses lesion safely', statusType: 'warning', illustrationKey: 'pci-step-2' },
      { status: 'High-pressure balloon fractures plaque', statusType: 'alert', illustrationKey: 'pci-step-3' },
      { status: 'Drug-eluting stent permanently expanded', statusType: 'success', illustrationKey: 'pci-step-4' }
    ]
  },
  'when-does-a-patient-need-heart-valve-replacement': {
    takeaway: 'Replacing a calcified or leaky valve eliminates strain on the heart ventricles and restores normal cardiac output.',
    steps: [
      { status: 'Diagnostic Doppler ultrasound review', statusType: 'info', illustrationKey: 'valve-step-1' },
      { status: 'Symptom and hemodynamic tracking', statusType: 'warning', illustrationKey: 'valve-step-2' },
      { status: 'Preserving native valve structure', statusType: 'alert', illustrationKey: 'valve-step-3' },
      { status: 'Bioprosthetic or mechanical valve seated', statusType: 'success', illustrationKey: 'valve-step-4' }
    ]
  },
  'what-is-a-pacemaker-and-who-needs-one': {
    takeaway: 'A pacemaker continuously monitors the heart’s intrinsic rhythm and delivers timely electrical pulses to prevent bradycardia.',
    steps: [
      { status: 'Abnormal bradycardia detected', statusType: 'alert', illustrationKey: 'pm-step-1' },
      { status: 'Subcutaneous pectoral pocket created', statusType: 'info', illustrationKey: 'pm-step-2' },
      { status: 'Transvenous pacing leads positioned', statusType: 'warning', illustrationKey: 'pm-step-3' },
      { status: 'Synchronized electrical pacing restored', statusType: 'success', illustrationKey: 'pm-step-4' }
    ]
  },
  'understanding-aicd-implantation': {
    takeaway: 'An AICD continuously monitors ventricular rhythm and delivers life-saving electrical shocks within seconds of dangerous arrhythmias.',
    steps: [
      { status: 'Sensing ventricular fibrillation', statusType: 'danger', illustrationKey: 'aicd-step-1' },
      { status: 'Instantaneous computerized analysis', statusType: 'alert', illustrationKey: 'aicd-step-2' },
      { status: 'Biphasic defibrillation discharge', statusType: 'warning', illustrationKey: 'aicd-step-3' },
      { status: 'Normal sinus rhythm immediately restored', statusType: 'success', illustrationKey: 'aicd-step-4' }
    ]
  },
  'symptoms-of-heart-valve-disease': {
    title: 'Mitral Regurgitation & Volume Overload',
    takeaway: 'Timely detection of heart valve dysfunction prevents progressive chamber dilation and congestive heart failure.',
    steps: [
      { number: '1', title: 'Normal Valve Closure', description: 'Leaflets seal tightly during systole with forward blood flow', status: 'Healthy coaptation', statusType: 'success', illustrationKey: 'valve-symp-step-1' },
      { number: '2', title: 'Leaflet Prolapse', description: 'Stretched or calcified leaflets fail to close properly', status: 'Incomplete closure', statusType: 'warning', illustrationKey: 'valve-symp-step-2' },
      { number: '3', title: 'Backward Regurgitant Jet', description: 'Blood leaks backward into the left atrium during pumping', status: 'Regurgitation & pulmonary congestion', statusType: 'alert', illustrationKey: 'valve-symp-step-3' },
      { number: '4', title: 'Chamber Enlargement', description: 'The heart works harder to compensate, leading to breathlessness and fatigue', status: 'Ventricular remodeling', statusType: 'danger', illustrationKey: 'valve-symp-step-4' }
    ]
  },
  'heart-failure-symptoms-diagnosis-and-treatment': {
    takeaway: 'Comprehensive medical management and lifestyle adjustments strengthen cardiac function and alleviate fluid retention.',
    steps: [
      { status: 'Reduced ventricular ejection fraction', statusType: 'alert', illustrationKey: 'hf-step-1' },
      { status: 'Echocardiogram and biomarker workup', statusType: 'info', illustrationKey: 'hf-step-2' },
      { status: 'Fluid unloading and neurohormonal blockade', statusType: 'warning', illustrationKey: 'hf-step-3' },
      { status: 'Symptom stability and improved cardiac output', statusType: 'success', illustrationKey: 'hf-step-4' }
    ]
  },
  'life-after-heart-surgery-recovery-and-precautions': {
    takeaway: 'Structured cardiac rehabilitation ensures safe healing of the sternum, restores physical stamina, and protects long-term cardiovascular health.',
    steps: [
      { status: 'Initial ICU vital stabilization', statusType: 'info', illustrationKey: 'rehab-step-1' },
      { status: 'Sternal bone stability & gentle mobility', statusType: 'warning', illustrationKey: 'rehab-step-2' },
      { status: 'Structured aerobic conditioning', statusType: 'alert', illustrationKey: 'rehab-step-3' },
      { status: 'Full independent functional recovery', statusType: 'success', illustrationKey: 'rehab-step-4' }
    ]
  }
};

fs.writeFileSync('scratch/master_enrichment_part1.json', JSON.stringify(enrichmentMap, null, 2), 'utf8');
console.log('Part 1 saved.');
