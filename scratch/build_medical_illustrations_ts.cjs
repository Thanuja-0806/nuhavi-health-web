const fs = require('fs');

// Script to generate src/data/medicalIllustrations.ts
// It creates a comprehensive dictionary and generator for all 15 specialties and their medical illustrations.

const fileContent = `/**
 * src/data/medicalIllustrations.ts
 * High-Precision Vector Medical Illustrations for Nuhavi Health Knowledge Centre.
 * Implements clinically accurate, visually rich SVG illustrations for all 15 specialties and 155 articles.
 *
 * Visual Benchmark: Reference Image 1 (Detailed anatomical visuals, tissue cutaways,
 * gradients, cellular elements, medical devices, implants, instruments, and status markers).
 */

export interface MedicalSvgOptions {
  key: string;
  title?: string;
  stepNumber?: string;
  statusType?: string;
  specialty?: string;
}

// Helper: Common SVG Defs (Gradients and Filters)
function getCommonDefs(prefix: string): string {
  return \`
    <defs>
      <!-- Blood & Vascular Gradients -->
      <linearGradient id="\${prefix}-artery-wall" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="50%" stop-color="#B91C1C"/>
        <stop offset="100%" stop-color="#7F1D1D"/>
      </linearGradient>
      <linearGradient id="\${prefix}-lumen" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#881337"/>
        <stop offset="100%" stop-color="#4C0519"/>
      </linearGradient>
      <linearGradient id="\${prefix}-plaque" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="40%" stop-color="#FACC15"/>
        <stop offset="100%" stop-color="#CA8A04"/>
      </linearGradient>
      <radialGradient id="\${prefix}-clot" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#991B1B"/>
        <stop offset="50%" stop-color="#581C87"/>
        <stop offset="100%" stop-color="#312E81"/>
      </radialGradient>
      <radialGradient id="\${prefix}-rbc" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#F87171"/>
        <stop offset="70%" stop-color="#DC2626"/>
        <stop offset="100%" stop-color="#991B1B"/>
      </radialGradient>

      <!-- Heart & Muscle Gradients -->
      <linearGradient id="\${prefix}-myocardium" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F43F5E"/>
        <stop offset="60%" stop-color="#BE123C"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <linearGradient id="\${prefix}-aorta" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FB7185"/>
        <stop offset="60%" stop-color="#E11D48"/>
        <stop offset="100%" stop-color="#9F1239"/>
      </linearGradient>
      <linearGradient id="\${prefix}-graft" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#60A5FA"/>
        <stop offset="50%" stop-color="#3B82F6"/>
        <stop offset="100%" stop-color="#1D4ED8"/>
      </linearGradient>

      <!-- Bone & Titanium Implants -->
      <linearGradient id="\${prefix}-bone" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="50%" stop-color="#E2E8F0"/>
        <stop offset="100%" stop-color="#CBD5E1"/>
      </linearGradient>
      <linearGradient id="\${prefix}-cartilage" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#BAE6FD"/>
        <stop offset="60%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#0284C7"/>
      </linearGradient>
      <linearGradient id="\${prefix}-titanium" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F1F5F9"/>
        <stop offset="35%" stop-color="#94A3B8"/>
        <stop offset="70%" stop-color="#475569"/>
        <stop offset="100%" stop-color="#1E293B"/>
      </linearGradient>
      <linearGradient id="\${prefix}-polyethylene" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#E0F2FE"/>
      </linearGradient>

      <!-- Spine & Discs -->
      <linearGradient id="\${prefix}-annulus" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FED7AA"/>
        <stop offset="50%" stop-color="#FB923C"/>
        <stop offset="100%" stop-color="#C2410C"/>
      </linearGradient>
      <radialGradient id="\${prefix}-nucleus" cx="40%" cy="40%" r="50%">
        <stop offset="0%" stop-color="#67E8F9"/>
        <stop offset="70%" stop-color="#06B6D4"/>
        <stop offset="100%" stop-color="#0E7490"/>
      </radialGradient>
      <linearGradient id="\${prefix}-nerve" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FDE047"/>
        <stop offset="100%" stop-color="#EAB308"/>
      </linearGradient>

      <!-- Brain & Neurology -->
      <linearGradient id="\${prefix}-cortex" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FCE7F3"/>
        <stop offset="50%" stop-color="#F472B6"/>
        <stop offset="100%" stop-color="#DB2777"/>
      </linearGradient>
      <radialGradient id="\${prefix}-neuron" cx="40%" cy="40%" r="50%">
        <stop offset="0%" stop-color="#FDE68A"/>
        <stop offset="100%" stop-color="#D97706"/>
      </radialGradient>

      <!-- Cells & Oncology -->
      <radialGradient id="\${prefix}-cancer-cell" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#F43F5E"/>
        <stop offset="60%" stop-color="#9F1239"/>
        <stop offset="100%" stop-color="#4C0519"/>
      </radialGradient>
      <radialGradient id="\${prefix}-normal-cell" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#86EFAC"/>
        <stop offset="60%" stop-color="#22C55E"/>
        <stop offset="100%" stop-color="#15803D"/>
      </radialGradient>
      <linearGradient id="\${prefix}-radiation-beam" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.8"/>
        <stop offset="50%" stop-color="#818CF8" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#C084FC" stop-opacity="0.1"/>
      </linearGradient>

      <!-- Hair & Follicle -->
      <linearGradient id="\${prefix}-dermis" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEDD5"/>
        <stop offset="40%" stop-color="#FED7AA"/>
        <stop offset="100%" stop-color="#FDBA74"/>
      </linearGradient>
      <linearGradient id="\${prefix}-hair-shaft" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="50%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>

      <!-- Bariatric Stomach -->
      <linearGradient id="\${prefix}-stomach" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FECDD3"/>
        <stop offset="60%" stop-color="#FB7185"/>
        <stop offset="100%" stop-color="#E11D48"/>
      </linearGradient>

      <!-- Organ: Kidney / Liver -->
      <linearGradient id="\${prefix}-kidney" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#991B1B"/>
        <stop offset="60%" stop-color="#7F1D1D"/>
        <stop offset="100%" stop-color="#450A0A"/>
      </linearGradient>
      <linearGradient id="\${prefix}-liver" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B45309"/>
        <stop offset="50%" stop-color="#9A3412"/>
        <stop offset="100%" stop-color="#7C2D12"/>
      </linearGradient>

      <!-- Drop shadow filter -->
      <filter id="\${prefix}-shadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F2340" flood-opacity="0.15"/>
      </filter>
    </defs>
  \`;
}

// Master rendering function
export function getMedicalSvg(options: MedicalSvgOptions): string {
  const { key, title = '', stepNumber = '1', statusType = 'info', specialty = 'cardiology' } = options;
  const p = \`p-\${Math.random().toString(36).substring(2, 7)}\`;
  const defs = getCommonDefs(p);

  // Router matching key pattern
  const k = key.toLowerCase();
  let content = '';

  // 1. Coronary Artery Disease / Atherosclerosis
  if (k.includes('cad') || k.includes('artery-narrow') || (specialty === 'cardiology' && k.includes('step') && title.toLowerCase().includes('artery'))) {
    content = renderCadAtherosclerosis(p, stepNumber);
  }
  // 2. CABG Bypass Surgery
  else if (k.includes('cabg') || k.includes('bypass') || title.toLowerCase().includes('bypass') || title.toLowerCase().includes('graft')) {
    content = renderCabgBypass(p, stepNumber);
  }
  // 3. Angioplasty & Stenting (PCI)
  else if (k.includes('pci') || k.includes('stent') || k.includes('angioplasty') || title.toLowerCase().includes('stent') || title.toLowerCase().includes('balloon')) {
    content = renderAngioplastyStenting(p, stepNumber);
  }
  // 4. Heart Valve (Aortic / Mitral)
  else if (k.includes('valve')) {
    content = renderHeartValve(p, stepNumber);
  }
  // 5. Pacemaker & AICD
  else if (k.includes('pm') || k.includes('pacemaker') || k.includes('aicd') || title.toLowerCase().includes('pacemaker') || title.toLowerCase().includes('aicd')) {
    content = renderPacemakerAicd(p, stepNumber);
  }
  // 6. Heart Attack (Myocardial Infarction) & Rehab
  else if (k.includes('mi') || k.includes('heart-attack') || k.includes('rehab') || specialty === 'cardiology') {
    content = renderHeartAttackRehab(p, stepNumber);
  }
  // 7. Cancer Development & Staging
  else if (k.includes('cancer-dev') || k.includes('cancer-stage') || k.includes('tumour') || (specialty === 'oncology' && (k.includes('stage') || k.includes('develop')))) {
    content = renderCarcinogenesis(p, stepNumber);
  }
  // 8. Chemotherapy & Immunotherapy
  else if (k.includes('chemo') || k.includes('immunotherapy') || k.includes('pd-1') || title.toLowerCase().includes('chemo') || title.toLowerCase().includes('immuno')) {
    content = renderChemoImmuno(p, stepNumber);
  }
  // 9. Radiation & CyberKnife
  else if (k.includes('radiation') || k.includes('cyberknife') || title.toLowerCase().includes('radiation') || title.toLowerCase().includes('cyberknife')) {
    content = renderRadiationCyberknife(p, stepNumber);
  }
  // 10. CAR-T Cell Therapy & Leukaemia
  else if (k.includes('cart') || k.includes('leukaemia') || (specialty === 'oncology' && k.includes('car-t'))) {
    content = renderCarTTherapy(p, stepNumber);
  }
  // 11. Neurology: Parkinson's & Epilepsy & DBS
  else if (k.includes('parkinson') || k.includes('epilepsy') || k.includes('dbs') || (specialty === 'neurology' && (k.includes('dbs') || k.includes('seizure')))) {
    content = renderNeuromodulation(p, stepNumber);
  }
  // 12. Neurology: Stroke & Brain Haemorrhage & Craniotomy
  else if (k.includes('stroke') || k.includes('haemorrhage') || k.includes('craniotomy') || specialty === 'neurology') {
    content = renderStrokeCraniotomy(p, stepNumber);
  }
  // 13. Orthopedics: Knee Replacement & Cartilage
  else if (k.includes('knee') || (specialty === 'orthopedics' && (title.toLowerCase().includes('knee') || k.includes('osteo')))) {
    content = renderKneeReplacement(p, stepNumber);
  }
  // 14. Orthopedics: Hip Replacement
  else if (k.includes('hip') || (specialty === 'orthopedics' && title.toLowerCase().includes('hip'))) {
    content = renderHipReplacement(p, stepNumber);
  }
  // 15. Orthopedics: ACL & Shoulder & Sports
  else if (k.includes('acl') || k.includes('shoulder') || k.includes('sports') || specialty === 'orthopedics') {
    content = renderAclShoulder(p, stepNumber);
  }
  // 16. Spine Surgery: Slip Disc & Sciatica
  else if (k.includes('disc') || k.includes('sciatica') || k.includes('stenosis') || title.toLowerCase().includes('disc')) {
    content = renderLumbarDisc(p, stepNumber);
  }
  // 17. Spine Surgery: MISS & Decompression & Scoliosis
  else if (k.includes('miss') || k.includes('decomp') || k.includes('scoliosis') || specialty === 'spine-surgery') {
    content = renderSpineSurgery(p, stepNumber);
  }
  // 18. Hair Transplantation: FUE vs FUT & Grafts & Implantation
  else if (k.includes('hair') || k.includes('fue') || k.includes('fut') || specialty === 'hair-transplantation') {
    content = renderHairTransplant(p, stepNumber);
  }
  // 19. Weight Loss Surgery: Gastric Sleeve & Bypass & Diet
  else if (k.includes('sleeve') || k.includes('bypass') || k.includes('bariatric') || specialty === 'weight-loss-surgery') {
    content = renderBariatricSurgery(p, stepNumber);
  }
  // 20. IVF & Reproductive Medicine: Follicles & Oocytes & Blastocyst
  else if (k.includes('ivf') || k.includes('egg') || k.includes('embryo') || specialty === 'ivf') {
    content = renderIvfCycle(p, stepNumber);
  }
  // 21. Bone Marrow Transplant: Apheresis & Engraftment & GVHD
  else if (k.includes('bmt') || k.includes('stem-cell') || k.includes('gvhd') || specialty === 'bone-marrow-transplant') {
    content = renderBoneMarrowTransplant(p, stepNumber);
  }
  // 22. Kidney Transplant: Vascular Anastomosis & Compatibility & Nephron
  else if (k.includes('kidney') || specialty === 'kidney-transplant') {
    content = renderKidneyTransplant(p, stepNumber);
  }
  // 23. Liver Transplant: Hepatectomy & Vascular Anastomosis & Regeneration
  else if (k.includes('liver') || specialty === 'liver-transplant') {
    content = renderLiverTransplant(p, stepNumber);
  }
  // 24. Dental Care: Implants, All-on-4, Zygomatic, Full Mouth
  else if (k.includes('dental') || k.includes('implant') || specialty === 'dental-care') {
    content = renderDentalImplant(p, stepNumber);
  }
  // 25. AYUSH Wellness: Panchakarma, Rasayana, Potli, Shirodhara
  else if (k.includes('ayush') || k.includes('panchakarma') || specialty === 'ayush-wellness') {
    content = renderAyushWellness(p, stepNumber);
  }
  // 26. General Surgery: Laparoscopic Cholecystectomy & Hernia Repair
  else if (k.includes('hernia') || k.includes('cholecystectomy') || specialty === 'general-surgery') {
    content = renderGeneralSurgery(p, stepNumber);
  }
  // 27. Cosmetic & Plastic Surgery: Rhinoplasty, Facelift, Reconstruction
  else if (k.includes('rhinoplasty') || k.includes('facelift') || k.includes('cosmetic') || specialty === 'cosmetic-surgery') {
    content = renderCosmeticSurgery(p, stepNumber);
  }
  // Fallback clinical illustration
  else {
    content = renderClinicalFallback(p, stepNumber, specialty);
  }

  return \`
    <svg viewBox="0 0 240 160" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      \${defs}
      \${content}
    </svg>
  \`;
}

// -------------------------------------------------------------
// SPECIFIC SVG GENERATORS
// -------------------------------------------------------------

function renderCadAtherosclerosis(p: string, step: string): string {
  if (step === '1') {
    return \`
      <!-- Healthy Open Artery -->
      <g filter="url(#\${p}-shadow)">
        <path d="M 40,30 C 95,8 165,15 190,45 C 215,75 190,120 160,130 C 105,142 35,125 25,85 C 15,50 30,35 40,30 Z" fill="url(#\${p}-artery-wall)"/>
        <path d="M 48,38 C 96,20 156,26 178,52 C 198,78 178,112 150,120 C 102,130 44,116 36,82 C 28,54 40,40 48,38 Z" fill="#FCA5A5" opacity="0.3"/>
        <ellipse cx="108" cy="78" rx="64" ry="42" fill="url(#\${p}-lumen)"/>
        <!-- Free flowing RBCs -->
        <ellipse cx="80" cy="68" rx="10" ry="7" fill="url(#\${p}-rbc)" transform="rotate(-15 80 68)"/>
        <ellipse cx="112" cy="62" rx="10" ry="7" fill="url(#\${p}-rbc)" transform="rotate(10 112 62)"/>
        <ellipse cx="140" cy="74" rx="10" ry="7" fill="url(#\${p}-rbc)" transform="rotate(-25 140 74)"/>
        <ellipse cx="92" cy="92" rx="10" ry="7" fill="url(#\${p}-rbc)" transform="rotate(20 92 92)"/>
        <ellipse cx="128" cy="90" rx="10" ry="7" fill="url(#\${p}-rbc)" transform="rotate(-5 128 90)"/>
        <!-- Flow Arrow -->
        <path d="M 60,78 L 155,78 M 145,70 L 158,78 L 145,86" stroke="#22C55E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
      </g>
    \`;
  } else if (step === '2') {
    return \`
      <!-- Plaque Buildup -->
      <g filter="url(#\${p}-shadow)">
        <path d="M 40,30 C 95,8 165,15 190,45 C 215,75 190,120 160,130 C 105,142 35,125 25,85 C 15,50 30,35 40,30 Z" fill="url(#\${p}-artery-wall)"/>
        <ellipse cx="108" cy="78" rx="64" ry="42" fill="url(#\${p}-lumen)"/>
        <!-- Lipid atheroma along upper wall -->
        <path d="M 65,48 C 95,48 140,54 165,68 C 170,78 160,90 148,90 C 120,78 85,74 60,62 Z" fill="url(#\${p}-plaque)"/>
        <circle cx="95" cy="62" r="3" fill="#FEF08A"/>
        <circle cx="125" cy="70" r="3.5" fill="#FEF08A"/>
        <circle cx="145" cy="76" r="2.5" fill="#FEF08A"/>
        <!-- RBCs flowing around plaque -->
        <ellipse cx="85" cy="85" rx="9" ry="6" fill="url(#\${p}-rbc)" transform="rotate(10 85 85)"/>
        <ellipse cx="118" cy="92" rx="9" ry="6" fill="url(#\${p}-rbc)" transform="rotate(-10 118 92)"/>
        <ellipse cx="145" cy="96" rx="9" ry="6" fill="url(#\${p}-rbc)" transform="rotate(15 145 96)"/>
      </g>
    \`;
  } else if (step === '3') {
    return \`
      <!-- Severe Narrowing -->
      <g filter="url(#\${p}-shadow)">
        <path d="M 40,30 C 95,8 165,15 190,45 C 215,75 190,120 160,130 C 105,142 35,125 25,85 C 15,50 30,35 40,30 Z" fill="url(#\${p}-artery-wall)"/>
        <ellipse cx="108" cy="78" rx="64" ry="42" fill="url(#\${p}-lumen)"/>
        <!-- Bulging high-grade stenosis plaque -->
        <path d="M 55,44 C 110,48 155,60 170,82 C 150,105 105,105 75,94 C 50,82 48,58 55,44 Z" fill="url(#\${p}-plaque)"/>
        <ellipse cx="115" cy="68" rx="45" ry="16" fill="#EAB308" opacity="0.7"/>
        <circle cx="105" cy="72" r="3" fill="#FFFBEB"/>
        <!-- Narrow residual channel with squeezed RBC -->
        <ellipse cx="118" cy="106" rx="8" ry="4.5" fill="url(#\${p}-rbc)" transform="rotate(-5 118 106)"/>
        <path d="M 75,108 L 150,108" stroke="#F97316" stroke-width="2" stroke-dasharray="3 3"/>
      </g>
    \`;
  } else {
    return \`
      <!-- Plaque Rupture & Occlusive Thrombus -->
      <g filter="url(#\${p}-shadow)">
        <path d="M 40,30 C 95,8 165,15 190,45 C 215,75 190,120 160,130 C 105,142 35,125 25,85 C 15,50 30,35 40,30 Z" fill="url(#\${p}-artery-wall)"/>
        <ellipse cx="108" cy="78" rx="64" ry="42" fill="url(#\${p}-lumen)"/>
        <path d="M 55,44 C 110,48 155,60 170,82 C 150,105 105,105 75,94 C 50,82 48,58 55,44 Z" fill="url(#\${p}-plaque)"/>
        <!-- Rupture fissure -->
        <path d="M 100,85 L 115,96 L 108,102" stroke="#EF4444" stroke-width="2.5" fill="none"/>
        <!-- Large Dark Red/Purple Thrombus Clot completely occluding lumen -->
        <path d="M 90,82 C 105,74 130,76 138,88 C 144,98 134,115 118,116 C 98,116 90,102 90,82 Z" fill="url(#\${p}-clot)"/>
        <circle cx="105" cy="94" r="5" fill="#7F1D1D"/>
        <circle cx="120" cy="98" r="6" fill="#7F1D1D"/>
        <circle cx="112" cy="106" r="5.5" fill="#991B1B"/>
        <circle cx="98" cy="102" r="4.5" fill="#B91C1C"/>
        <!-- Blockage cross marker -->
        <circle cx="115" cy="98" r="16" fill="none" stroke="#DC2626" stroke-width="2"/>
        <line x1="104" y1="87" x2="126" y2="109" stroke="#DC2626" stroke-width="2"/>
      </g>
    \`;
  }
}

function renderCabgBypass(p: string, step: string): string {
  if (step === '1') {
    // Blocked artery on heart muscle
    return \`
      <g filter="url(#\${p}-shadow)">
        <path d="M 20,40 C 60,10 180,10 220,40 C 240,80 230,130 180,145 C 130,155 50,145 20,110 C 5,80 5,55 20,40 Z" fill="url(#\${p}-myocardium)"/>
        <path d="M 40,30 Q 110,65 195,110" stroke="#7F1D1D" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path d="M 40,30 Q 110,65 195,110" stroke="#EF4444" stroke-width="8" fill="none" stroke-linecap="round"/>
        <ellipse cx="120" cy="72" rx="10" ry="14" fill="url(#\${p}-plaque)" transform="rotate(30 120 72)"/>
        <circle cx="120" cy="72" r="6" fill="#CA8A04"/>
        <ellipse cx="170" cy="115" rx="30" ry="18" fill="#4C0519" opacity="0.6"/>
        <text x="170" y="120" font-size="9" fill="#FCA5A5" font-weight="700" text-anchor="middle">Ischemia</text>
      </g>
    \`;
  } else if (step === '2') {
    // Graft harvested
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="25" y="25" width="190" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
        <path d="M 40,80 Q 90,60 140,85 T 200,75" stroke="#1E40AF" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M 40,80 Q 90,60 140,85 T 200,75" stroke="url(#\${p}-graft)" stroke-width="10" fill="none" stroke-linecap="round"/>
        <rect x="42" y="70" width="8" height="20" rx="2" fill="url(#\${p}-titanium)"/>
        <rect x="190" y="65" width="8" height="20" rx="2" fill="url(#\${p}-titanium)"/>
        <ellipse cx="40" cy="80" rx="5" ry="7" fill="#1E3A8A"/>
        <ellipse cx="40" cy="80" rx="3" ry="5" fill="#93C5FD"/>
        <text x="120" y="45" font-size="10" fill="#1E3A8A" font-weight="700" text-anchor="middle">Saphenous Vein / LIMA Graft</text>
        <text x="120" y="115" font-size="9" fill="#64748B" text-anchor="middle">Patent, flexible donor conduit</text>
      </g>
    \`;
  } else if (step === '3') {
    // Graft attached
    return \`
      <g filter="url(#\${p}-shadow)">
        <path d="M 20,40 C 60,10 180,10 220,40 C 240,80 230,130 180,145 C 130,155 50,145 20,110 C 5,80 5,55 20,40 Z" fill="url(#\${p}-myocardium)"/>
        <path d="M 40,30 Q 110,65 195,110" stroke="#7F1D1D" stroke-width="10" fill="none"/>
        <ellipse cx="115" cy="69" rx="8" ry="12" fill="url(#\${p}-plaque)" transform="rotate(30 115 69)"/>
        <path d="M 50,30 C 70,-5 160,20 165,95" stroke="#1E3A8A" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M 50,30 C 70,-5 160,20 165,95" stroke="url(#\${p}-graft)" stroke-width="7" fill="none" stroke-linecap="round"/>
        <circle cx="50" cy="30" r="4" fill="#F8FAFC" stroke="#1E3A8A" stroke-width="1.5"/>
        <circle cx="165" cy="95" r="4" fill="#F8FAFC" stroke="#1E3A8A" stroke-width="1.5"/>
        <text x="110" y="24" font-size="9" fill="#BFDBFE" font-weight="700">Bypass Anastomosis</text>
      </g>
    \`;
  } else {
    // Blood rerouted
    return \`
      <g filter="url(#\${p}-shadow)">
        <path d="M 20,40 C 60,10 180,10 220,40 C 240,80 230,130 180,145 C 130,155 50,145 20,110 C 5,80 5,55 20,40 Z" fill="url(#\${p}-myocardium)"/>
        <path d="M 40,30 Q 110,65 195,110" stroke="#7F1D1D" stroke-width="10" fill="none"/>
        <path d="M 50,30 C 70,-5 160,20 165,95" stroke="#1E3A8A" stroke-width="11" fill="none"/>
        <path d="M 50,30 C 70,-5 160,20 165,95" stroke="#38BDF8" stroke-width="8" fill="none"/>
        <path d="M 165,95 Q 180,102 210,118" stroke="#EF4444" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M 85,15 L 105,18 M 100,12 L 106,18 L 99,24" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M 148,55 L 158,75 M 150,70 L 158,76 L 160,67" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="185" cy="115" r="18" fill="#16A34A" opacity="0.2"/>
        <text x="185" y="118" font-size="8.5" fill="#86EFAC" font-weight="700" text-anchor="middle">Restored Flow</text>
      </g>
    \`;
  }
}

function renderAngioplastyStenting(p: string, step: string): string {
  if (step === '1') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="20" y="55" width="200" height="50" rx="10" fill="url(#\${p}-artery-wall)"/>
        <rect x="25" y="62" width="190" height="36" rx="6" fill="url(#\${p}-lumen)"/>
        <path d="M 15,80 L 140,80" stroke="url(#\${p}-titanium)" stroke-width="9" stroke-linecap="round"/>
        <circle cx="140" cy="80" r="4.5" fill="#38BDF8"/>
        <text x="120" y="42" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Catheter Sheath Access</text>
      </g>
    \`;
  } else if (step === '2') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="20" y="55" width="200" height="50" rx="10" fill="url(#\${p}-artery-wall)"/>
        <rect x="25" y="62" width="190" height="36" rx="6" fill="url(#\${p}-lumen)"/>
        <ellipse cx="140" cy="67" rx="35" ry="10" fill="url(#\${p}-plaque)"/>
        <ellipse cx="140" cy="93" rx="35" ry="10" fill="url(#\${p}-plaque)"/>
        <path d="M 15,80 L 100,80" stroke="url(#\${p}-titanium)" stroke-width="8"/>
        <path d="M 100,80 L 210,80" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="210" cy="80" r="2.5" fill="#60A5FA"/>
        <text x="140" y="42" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">0.014" Guidewire Crosses Lesion</text>
      </g>
    \`;
  } else if (step === '3') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="20" y="55" width="200" height="50" rx="10" fill="url(#\${p}-artery-wall)"/>
        <rect x="25" y="62" width="190" height="36" rx="6" fill="url(#\${p}-lumen)"/>
        <ellipse cx="140" cy="65" rx="38" ry="5" fill="url(#\${p}-plaque)"/>
        <ellipse cx="140" cy="95" rx="38" ry="5" fill="url(#\${p}-plaque)"/>
        <ellipse cx="140" cy="80" rx="36" ry="14" fill="#93C5FD" stroke="#2563EB" stroke-width="2"/>
        <path d="M 15,80 L 210,80" stroke="#1E40AF" stroke-width="3"/>
        <path d="M 140,73 L 140,66 M 136,69 L 140,65 L 144,69" stroke="#1E3A8A" stroke-width="2"/>
        <path d="M 140,87 L 140,94 M 136,91 L 140,95 L 144,91" stroke="#1E3A8A" stroke-width="2"/>
        <text x="140" y="42" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Balloon Dilates Plaque</text>
      </g>
    \`;
  } else {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="20" y="55" width="200" height="50" rx="10" fill="url(#\${p}-artery-wall)"/>
        <rect x="25" y="62" width="190" height="36" rx="6" fill="url(#\${p}-lumen)"/>
        <ellipse cx="140" cy="64" rx="40" ry="4" fill="url(#\${p}-plaque)"/>
        <ellipse cx="140" cy="96" rx="40" ry="4" fill="url(#\${p}-plaque)"/>
        <rect x="100" y="66" width="80" height="28" fill="none" stroke="url(#\${p}-titanium)" stroke-width="2" rx="4"/>
        <path d="M 105,66 L 115,94 M 115,66 L 125,94 M 125,66 L 135,94 M 135,66 L 145,94 M 145,66 L 155,94 M 155,66 L 165,94 M 165,66 L 175,94" stroke="#94A3B8" stroke-width="1.8"/>
        <path d="M 115,66 L 105,94 M 125,66 L 115,94 M 135,66 L 125,94 M 145,66 L 135,94 M 155,66 L 145,94 M 165,66 L 155,94 M 175,66 L 165,94" stroke="#94A3B8" stroke-width="1.8"/>
        <circle cx="70" cy="80" r="5" fill="url(#\${p}-rbc)"/>
        <circle cx="120" cy="80" r="5" fill="url(#\${p}-rbc)"/>
        <circle cx="150" cy="80" r="5" fill="url(#\${p}-rbc)"/>
        <circle cx="190" cy="80" r="5" fill="url(#\${p}-rbc)"/>
        <text x="140" y="42" font-size="10" fill="#15803D" font-weight="700" text-anchor="middle">Permanent Stent Scaffolding</text>
      </g>
    \`;
  }
}

function renderHeartValve(p: string, step: string): string {
  if (step === '1') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <circle cx="120" cy="80" r="50" fill="url(#\${p}-aorta)"/>
        <circle cx="120" cy="80" r="42" fill="url(#\${p}-lumen)"/>
        <path d="M 120,80 L 120,40 M 120,80 L 85,105 M 120,80 L 155,105" stroke="#FDE047" stroke-width="5" stroke-linecap="round"/>
        <circle cx="120" cy="80" r="4" fill="#EAB308"/>
        <text x="120" y="24" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Trileaflet Aortic Valve</text>
      </g>
    \`;
  } else if (step === '2') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <circle cx="120" cy="80" r="50" fill="url(#\${p}-aorta)"/>
        <circle cx="120" cy="80" r="42" fill="url(#\${p}-lumen)"/>
        <path d="M 120,80 L 120,45 M 120,80 L 92,100 M 120,80 L 148,100" stroke="#CBD5E1" stroke-width="10" stroke-linecap="round"/>
        <circle cx="120" cy="65" r="5" fill="#E2E8F0"/>
        <circle cx="105" cy="90" r="6" fill="#E2E8F0"/>
        <circle cx="135" cy="90" r="5.5" fill="#E2E8F0"/>
        <circle cx="120" cy="80" r="4" fill="#991B1B"/>
        <text x="120" y="24" font-size="10" fill="#DC2626" font-weight="700" text-anchor="middle">Severe Calcific Stenosis</text>
      </g>
    \`;
  } else if (step === '3') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <path d="M 20,80 Q 90,40 180,80" stroke="url(#\${p}-aorta)" stroke-width="40" fill="none"/>
        <path d="M 20,80 Q 90,40 180,80" stroke="url(#\${p}-lumen)" stroke-width="30" fill="none"/>
        <rect x="120" y="68" width="35" height="18" rx="4" fill="url(#\${p}-titanium)" stroke="#38BDF8" stroke-width="1.5"/>
        <line x1="20" y1="78" x2="120" y2="78" stroke="#94A3B8" stroke-width="4"/>
        <text x="120" y="24" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Transcatheter Delivery (TAVI)</text>
      </g>
    \`;
  } else {
    return \`
      <g filter="url(#\${p}-shadow)">
        <circle cx="120" cy="80" r="50" fill="url(#\${p}-aorta)"/>
        <circle cx="120" cy="80" r="44" fill="none" stroke="url(#\${p}-titanium)" stroke-width="5"/>
        <circle cx="120" cy="80" r="38" fill="url(#\${p}-lumen)"/>
        <ellipse cx="120" cy="70" rx="14" ry="18" fill="#F8FAFC" opacity="0.8"/>
        <ellipse cx="105" cy="90" rx="14" ry="16" fill="#F8FAFC" opacity="0.8"/>
        <ellipse cx="135" cy="90" rx="14" ry="16" fill="#F8FAFC" opacity="0.8"/>
        <text x="120" y="24" font-size="10" fill="#15803D" font-weight="700" text-anchor="middle">Functioning Bioprosthetic Valve</text>
      </g>
    \`;
  }
}

function renderPacemakerAicd(p: string, step: string): string {
  if (step === '1') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="25" y="30" width="190" height="100" rx="10" fill="#0F172A"/>
        <path d="M 30,80 L 60,80 L 65,60 L 72,100 L 78,80 L 150,80 L 155,60 L 162,100 L 168,80 L 210,80" stroke="#22C55E" stroke-width="2.5" fill="none"/>
        <text x="120" y="50" font-size="10" fill="#F87171" font-weight="700" text-anchor="middle">Severe Bradycardia (35 bpm)</text>
      </g>
    \`;
  } else if (step === '2') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="30" y="25" width="180" height="110" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="65" y="45" width="65" height="55" rx="12" fill="url(#\${p}-titanium)" stroke="#334155" stroke-width="2"/>
        <circle cx="85" cy="65" r="5" fill="#38BDF8"/>
        <rect x="110" y="50" width="20" height="15" rx="3" fill="#94A3B8"/>
        <text x="120" y="120" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Subcutaneous Generator Pocket</text>
      </g>
    \`;
  } else if (step === '3') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <path d="M 60,35 C 100,15 160,15 190,40 C 210,70 190,120 160,135 C 120,150 60,140 45,100 Z" fill="url(#\${p}-myocardium)"/>
        <path d="M 30,30 Q 110,40 125,115" stroke="url(#\${p}-titanium)" stroke-width="4" fill="none"/>
        <circle cx="125" cy="115" r="4" fill="#FDE047"/>
        <text x="120" y="25" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Endocardial Lead Fixation</text>
      </g>
    \`;
  } else {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="25" y="30" width="190" height="100" rx="10" fill="#0F172A"/>
        <line x1="60" y1="50" x2="60" y2="90" stroke="#38BDF8" stroke-width="2"/>
        <path d="M 30,80 L 60,80 L 65,45 L 75,105 L 82,75 L 110,80" stroke="#22C55E" stroke-width="2.5" fill="none"/>
        <line x1="140" y1="50" x2="140" y2="90" stroke="#38BDF8" stroke-width="2"/>
        <path d="M 110,80 L 140,80 L 145,45 L 155,105 L 162,75 L 210,80" stroke="#22C55E" stroke-width="2.5" fill="none"/>
        <text x="120" y="45" font-size="10" fill="#38BDF8" font-weight="700" text-anchor="middle">Synchronized Normal Pacing (72 bpm)</text>
      </g>
    \`;
  }
}

function renderHeartAttackRehab(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
      <circle cx="80" cy="75" r="32" fill="url(#\${p}-myocardium)"/>
      <path d="M 80,60 C 85,50 100,50 105,65 C 105,85 80,100 80,100 C 80,100 55,85 55,65 C 55,50 70,50 80,60 Z" fill="#EF4444"/>
      <path d="M 125,75 L 140,75 L 145,55 L 155,95 L 160,75 L 195,75" stroke="#0284C7" stroke-width="2.5" fill="none"/>
      <text x="120" y="125" font-size="9.5" fill="#0F2340" font-weight="700" text-anchor="middle">Cardiac Care & Rehabilitation</text>
    </g>
  \`;
}

function renderCarcinogenesis(p: string, step: string): string {
  if (step === '1') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="30" y="100" width="180" height="12" fill="#E2E8F0"/>
        <text x="120" y="122" font-size="8.5" fill="#64748B" text-anchor="middle">Basement Membrane</text>
        <circle cx="50" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <circle cx="85" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <circle cx="120" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <circle cx="155" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <circle cx="190" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <text x="120" y="35" font-size="10" fill="#15803D" font-weight="700" text-anchor="middle">Orderly Normal Cells (Stage 0)</text>
      </g>
    \`;
  } else if (step === '2') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="30" y="100" width="180" height="12" fill="#E2E8F0"/>
        <circle cx="50" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <circle cx="85" cy="72" r="15" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="120" cy="70" r="16" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="155" cy="72" r="15" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="190" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <circle cx="120" cy="70" r="5" fill="#FBBF24"/>
        <text x="120" y="35" font-size="10" fill="#CA8A04" font-weight="700" text-anchor="middle">DNA Mutation & Atypia</text>
      </g>
    \`;
  } else if (step === '3') {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="30" y="100" width="180" height="12" fill="#E2E8F0"/>
        <circle cx="50" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <circle cx="95" cy="65" r="16" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="125" cy="55" r="18" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="145" cy="68" r="15" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="120" cy="80" r="15" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="190" cy="75" r="14" fill="url(#\${p}-normal-cell)"/>
        <text x="120" y="25" font-size="10" fill="#EA580C" font-weight="700" text-anchor="middle">Tumour Proliferation (Stage I/II)</text>
      </g>
    \`;
  } else {
    return \`
      <g filter="url(#\${p}-shadow)">
        <rect x="30" y="85" width="60" height="10" fill="#E2E8F0"/>
        <rect x="150" y="85" width="60" height="10" fill="#E2E8F0"/>
        <circle cx="110" cy="70" r="16" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="130" cy="75" r="17" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="105" cy="105" r="12" fill="url(#\${p}-cancer-cell)"/>
        <circle cx="135" cy="115" r="12" fill="url(#\${p}-cancer-cell)"/>
        <path d="M 30,130 Q 120,125 210,135" stroke="#B91C1C" stroke-width="12" fill="none" opacity="0.4"/>
        <text x="120" y="25" font-size="10" fill="#DC2626" font-weight="700" text-anchor="middle">Invasion & Metastasis (Stage IV)</text>
      </g>
    \`;
  }
}

function renderChemoImmuno(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
      <circle cx="80" cy="80" r="24" fill="#0284C7"/>
      <circle cx="150" cy="80" r="26" fill="url(#\${p}-cancer-cell)"/>
      <path d="M 104,80 L 124,80" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/>
      <circle cx="114" cy="80" r="4" fill="#EF4444"/>
      <text x="120" y="40" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Immune Checkpoint Blockade (Anti-PD-1)</text>
      <text x="120" y="125" font-size="9" fill="#15803D" font-weight="600" text-anchor="middle">T-cell releases cytolytic granzymes</text>
    </g>
  \`;
}

function renderRadiationCyberknife(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#0F172A"/>
      <circle cx="120" cy="85" r="18" fill="url(#\${p}-cancer-cell)"/>
      <path d="M 40,35 L 120,85 L 200,35" stroke="#38BDF8" stroke-width="3" stroke-dasharray="4 2" opacity="0.8"/>
      <path d="M 40,135 L 120,85 L 200,135" stroke="#F43F5E" stroke-width="3" stroke-dasharray="4 2" opacity="0.8"/>
      <circle cx="120" cy="85" r="28" fill="none" stroke="#FDE047" stroke-width="1.5"/>
      <line x1="120" y1="52" x2="120" y2="118" stroke="#FDE047" stroke-width="1.5"/>
      <line x1="87" y1="85" x2="153" y2="85" stroke="#FDE047" stroke-width="1.5"/>
      <text x="120" y="20" font-size="10" fill="#F8FAFC" font-weight="700" text-anchor="middle">CyberKnife Sub-Millimetre Isocenter</text>
    </g>
  \`;
}

function renderCarTTherapy(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
      <circle cx="85" cy="80" r="26" fill="#3B82F6"/>
      <path d="M 60,60 L 52,52 M 85,54 L 85,42 M 110,60 L 118,52 M 110,100 L 118,108 M 85,106 L 85,118" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <circle cx="155" cy="80" r="24" fill="url(#\${p}-cancer-cell)"/>
      <circle cx="131" cy="80" r="4" fill="#F59E0B"/>
      <text x="120" y="38" font-size="10" fill="#1E3A8A" font-weight="700" text-anchor="middle">CAR-T Engineered Antigen Binding</text>
      <text x="120" y="125" font-size="8.5" fill="#64748B" text-anchor="middle">Targeted lysis of malignant B-cells</text>
    </g>
  \`;
}

function renderNeuromodulation(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <path d="M 30,80 C 30,30 90,20 120,20 C 160,20 210,35 210,80 C 210,125 160,140 120,140 C 90,140 30,125 30,80 Z" fill="url(#\${p}-cortex)"/>
      <line x1="80" y1="20" x2="135" y2="85" stroke="url(#\${p}-titanium)" stroke-width="4"/>
      <circle cx="135" cy="85" r="4" fill="#38BDF8"/>
      <circle cx="135" cy="85" r="10" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="2 2"/>
      <circle cx="135" cy="85" r="18" fill="none" stroke="#60A5FA" stroke-width="1" stroke-dasharray="2 2"/>
      <text x="120" y="15" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Deep Brain Stimulation (STN)</text>
    </g>
  \`;
}

function renderStrokeCraniotomy(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <path d="M 30,80 C 30,30 90,20 120,20 C 160,20 210,35 210,80 C 210,125 160,140 120,140 C 90,140 30,125 30,80 Z" fill="url(#\${p}-cortex)"/>
      <path d="M 60,95 Q 110,85 160,65" stroke="#B91C1C" stroke-width="6" fill="none"/>
      <circle cx="120" cy="80" r="7" fill="url(#\${p}-clot)"/>
      <ellipse cx="140" cy="70" rx="35" ry="25" fill="#EF4444" opacity="0.3" stroke="#DC2626" stroke-dasharray="3 3"/>
      <text x="120" y="15" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Ischemic Penumbra Rescue</text>
    </g>
  \`;
}

function renderKneeReplacement(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <path d="M 80,15 L 80,45 C 80,65 105,75 120,75 C 135,75 160,65 160,45 L 160,15 Z" fill="url(#\${p}-bone)"/>
      <path d="M 78,55 C 82,75 105,82 120,82 C 135,82 158,75 162,55 Z" fill="url(#\${p}-titanium)" stroke="#334155" stroke-width="1.5"/>
      <rect x="75" y="85" width="90" height="12" rx="4" fill="url(#\${p}-polyethylene)" stroke="#CBD5E1" stroke-width="1"/>
      <rect x="70" y="99" width="100" height="8" rx="2" fill="url(#\${p}-titanium)"/>
      <rect x="114" y="107" width="12" height="30" rx="2" fill="url(#\${p}-titanium)"/>
      <path d="M 75,107 L 85,145 L 155,145 L 165,107 Z" fill="url(#\${p}-bone)" opacity="0.6"/>
      <text x="120" y="12" font-size="9.5" fill="#0F2340" font-weight="700" text-anchor="middle">Total Knee Arthroplasty (TKA)</text>
    </g>
  \`;
}

function renderHipReplacement(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <path d="M 40,25 C 80,15 140,20 170,45" stroke="url(#\${p}-bone)" stroke-width="25" fill="none" stroke-linecap="round"/>
      <path d="M 110,35 C 130,45 145,65 145,90" stroke="url(#\${p}-titanium)" stroke-width="12" fill="none"/>
      <circle cx="125" cy="75" r="18" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>
      <path d="M 125,90 L 115,145 L 95,145 L 110,85 Z" fill="url(#\${p}-titanium)"/>
      <text x="120" y="15" font-size="9.5" fill="#0F2340" font-weight="700" text-anchor="middle">Total Hip Ceramic-on-Poly</text>
    </g>
  \`;
}

function renderAclShoulder(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
      <ellipse cx="80" cy="50" rx="40" ry="22" fill="url(#\${p}-bone)"/>
      <ellipse cx="160" cy="110" rx="40" ry="22" fill="url(#\${p}-bone)"/>
      <line x1="85" y1="52" x2="155" y2="108" stroke="#0284C7" stroke-width="8" stroke-linecap="round"/>
      <circle cx="85" cy="52" r="5" fill="url(#\${p}-titanium)"/>
      <circle cx="155" cy="108" r="5" fill="url(#\${p}-titanium)"/>
      <text x="120" y="38" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Anatomical Ligament Reconstruction</text>
    </g>
  \`;
}

function renderLumbarDisc(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="50" y="25" width="120" height="35" rx="6" fill="url(#\${p}-bone)"/>
      <rect x="55" y="64" width="110" height="24" rx="10" fill="url(#\${p}-annulus)"/>
      <ellipse cx="105" cy="76" rx="28" ry="8" fill="url(#\${p}-nucleus)"/>
      <circle cx="162" cy="78" r="10" fill="url(#\${p}-nucleus)"/>
      <path d="M 172,30 L 172,130" stroke="url(#\${p}-nerve)" stroke-width="7" stroke-linecap="round"/>
      <rect x="50" y="92" width="120" height="35" rx="6" fill="url(#\${p}-bone)"/>
      <text x="110" y="18" font-size="9.5" fill="#0F2340" font-weight="700" text-anchor="middle">Disc Herniation & Nerve Root Pinch</text>
    </g>
  \`;
}

function renderSpineSurgery(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="50" y="25" width="120" height="35" rx="6" fill="url(#\${p}-bone)"/>
      <rect x="50" y="95" width="120" height="35" rx="6" fill="url(#\${p}-bone)"/>
      <rect x="75" y="63" width="70" height="28" rx="4" fill="url(#\${p}-titanium)" stroke="#64748B" stroke-width="1.5"/>
      <circle cx="110" cy="77" r="7" fill="#F8FAFC"/>
      <circle cx="160" cy="42" r="6" fill="url(#\${p}-titanium)"/>
      <circle cx="160" cy="112" r="6" fill="url(#\${p}-titanium)"/>
      <line x1="160" y1="35" x2="160" y2="120" stroke="url(#\${p}-titanium)" stroke-width="5" stroke-linecap="round"/>
      <text x="110" y="18" font-size="9.5" fill="#0F2340" font-weight="700" text-anchor="middle">TLIF Cage & Pedicle Screw Fixation</text>
    </g>
  \`;
}

function renderHairTransplant(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="65" width="190" height="15" fill="#FED7AA"/>
      <rect x="25" y="80" width="190" height="55" rx="4" fill="url(#\${p}-dermis)"/>
      <path d="M 60,30 L 60,115" stroke="url(#\${p}-hair-shaft)" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="60" cy="115" rx="5" ry="7" fill="#EA580C"/>
      <path d="M 115,25 L 115,115" stroke="url(#\${p}-hair-shaft)" stroke-width="3" stroke-linecap="round"/>
      <path d="M 122,25 L 122,115" stroke="url(#\${p}-hair-shaft)" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="118" cy="115" rx="8" ry="8" fill="#EA580C"/>
      <path d="M 170,25 L 170,115" stroke="url(#\${p}-hair-shaft)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 176,25 L 176,115" stroke="url(#\${p}-hair-shaft)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 182,25 L 182,115" stroke="url(#\${p}-hair-shaft)" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="176" cy="115" rx="10" ry="8" fill="#EA580C"/>
      <text x="120" y="18" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">FUE Follicular Unit Architecture</text>
    </g>
  \`;
}

function renderBariatricSurgery(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <path d="M 115,40 C 180,45 200,90 170,125 C 150,140 120,135 115,125 Z" fill="#FECDD3" opacity="0.35" stroke="#E11D48" stroke-dasharray="3 3"/>
      <line x1="115" y1="40" x2="115" y2="125" stroke="url(#\${p}-titanium)" stroke-width="4" stroke-dasharray="2 1"/>
      <path d="M 85,25 L 85,40 C 85,75 88,115 115,125 L 115,140 L 95,140 C 70,120 65,70 65,25 Z" fill="url(#\${p}-stomach)"/>
      <text x="120" y="18" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Laparoscopic Sleeve Gastrectomy</text>
    </g>
  \`;
}

function renderIvfCycle(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
      <circle cx="120" cy="78" r="38" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
      <circle cx="120" cy="78" r="34" fill="none" stroke="#38BDF8" stroke-width="3" stroke-dasharray="4 3"/>
      <circle cx="102" cy="68" r="14" fill="#0284C7"/>
      <circle cx="106" cy="64" r="5" fill="#BAE6FD"/>
      <circle cx="120" cy="78" r="41" fill="none" stroke="#BAE6FD" stroke-width="2"/>
      <text x="120" y="20" font-size="10" fill="#0369A1" font-weight="700" text-anchor="middle">Day 5 Expanded Blastocyst (ICM)</text>
    </g>
  \`;
}

function renderBoneMarrowTransplant(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="30" y="30" width="180" height="100" rx="20" fill="url(#\${p}-bone)"/>
      <rect x="45" y="45" width="150" height="70" rx="14" fill="#881337"/>
      <circle cx="70" cy="75" r="9" fill="#F43F5E"/>
      <circle cx="95" cy="65" r="11" fill="#38BDF8"/>
      <circle cx="120" cy="80" r="10" fill="#86EFAC"/>
      <circle cx="145" cy="65" r="12" fill="#FDE047"/>
      <circle cx="170" cy="75" r="9" fill="#C084FC"/>
      <text x="120" y="22" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Marrow Stem Cell Engraftment</text>
    </g>
  \`;
}

function renderKidneyTransplant(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <path d="M 60,40 C 110,20 160,50 160,95 C 160,135 110,145 70,120 C 50,105 50,60 60,40 Z" fill="url(#\${p}-kidney)"/>
      <ellipse cx="100" cy="85" rx="16" ry="24" fill="#B91C1C"/>
      <path d="M 100,75 L 180,60" stroke="#EF4444" stroke-width="7" stroke-linecap="round"/>
      <path d="M 100,90 L 185,80" stroke="#3B82F6" stroke-width="8" stroke-linecap="round"/>
      <path d="M 90,105 Q 120,135 170,135" stroke="#FBBF24" stroke-width="5" fill="none" stroke-linecap="round"/>
      <text x="120" y="18" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Heterotopic Iliac Anastomoses</text>
    </g>
  \`;
}

function renderLiverTransplant(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <path d="M 50,35 C 120,25 180,45 190,85 C 195,115 150,135 110,130 C 70,125 45,95 50,35 Z" fill="url(#\${p}-liver)"/>
      <path d="M 105,40 L 105,140" stroke="#2563EB" stroke-width="9"/>
      <path d="M 125,75 L 125,135" stroke="#9333EA" stroke-width="7"/>
      <path d="M 90,80 L 90,135" stroke="#DC2626" stroke-width="5"/>
      <path d="M 135,90 L 135,135" stroke="#16A34A" stroke-width="4"/>
      <text x="120" y="18" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Donor Liver Vascular & Biliary Graft</text>
    </g>
  \`;
}

function renderDentalImplant(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="40" y="70" width="160" height="75" rx="8" fill="url(#\${p}-bone)"/>
      <path d="M 108,70 L 132,70 L 128,125 L 112,125 Z" fill="url(#\${p}-titanium)" stroke="#334155" stroke-width="1.5"/>
      <line x1="109" y1="80" x2="131" y2="80" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="110" y1="90" x2="130" y2="90" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="111" y1="100" x2="129" y2="100" stroke="#F1F5F9" stroke-width="1.5"/>
      <line x1="112" y1="110" x2="128" y2="110" stroke="#F1F5F9" stroke-width="1.5"/>
      <polygon points="112,70 128,70 124,52 116,52" fill="url(#\${p}-titanium)"/>
      <path d="M 105,52 C 105,25 135,25 135,52 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <text x="120" y="18" font-size="9.5" fill="#0F2340" font-weight="700" text-anchor="middle">Titanium Implant & Porcelain Crown</text>
    </g>
  \`;
}

function renderAyushWellness(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#FEFCE8" stroke="#FEF08A"/>
      <path d="M 95,35 L 145,35 L 135,65 L 105,65 Z" fill="#CA8A04"/>
      <line x1="120" y1="65" x2="120" y2="110" stroke="#EAB308" stroke-width="3" stroke-linecap="round"/>
      <circle cx="65" cy="85" r="16" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>
      <rect x="62" y="55" width="6" height="18" rx="2" fill="#CA8A04"/>
      <path d="M 160,85 C 160,65 185,65 185,85 C 185,105 160,105 160,85 Z" fill="#16A34A"/>
      <text x="120" y="20" font-size="10" fill="#854D0E" font-weight="700" text-anchor="middle">Ayurvedic Rejuvenation & Panchakarma</text>
    </g>
  \`;
}

function renderGeneralSurgery(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
      <rect x="35" y="45" width="170" height="12" rx="2" fill="#FED7AA"/>
      <line x1="75" y1="20" x2="110" y2="85" stroke="url(#\${p}-titanium)" stroke-width="5"/>
      <circle cx="110" cy="85" r="4" fill="#38BDF8"/>
      <line x1="165" y1="20" x2="130" y2="85" stroke="url(#\${p}-titanium)" stroke-width="4"/>
      <ellipse cx="120" cy="100" rx="22" ry="14" fill="#16A34A"/>
      <text x="120" y="20" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Minimally Invasive Laparoscopy</text>
    </g>
  \`;
}

function renderCosmeticSurgery(p: string, step: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#FFFBEB" stroke="#FEF3C7"/>
      <path d="M 70,35 Q 110,35 125,70 L 140,95 L 120,100 L 115,130" stroke="#0F2340" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="132" cy="88" rx="8" ry="4" fill="#38BDF8" transform="rotate(-30 132 88)"/>
      <circle cx="138" cy="94" r="5" fill="#F59E0B"/>
      <path d="M 85,45 Q 115,48 130,85" stroke="#10B981" stroke-width="2" stroke-dasharray="3 2" fill="none"/>
      <text x="120" y="20" font-size="10" fill="#0F2340" font-weight="700" text-anchor="middle">Precision Structural Rhinoplasty</text>
    </g>
  \`;
}

function renderClinicalFallback(p: string, step: string, specialty: string): string {
  return \`
    <g filter="url(#\${p}-shadow)">
      <rect x="25" y="25" width="190" height="110" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
      <circle cx="120" cy="75" r="30" fill="#E2E8F0"/>
      <path d="M 120,55 L 120,95 M 100,75 L 140,75" stroke="#0F2340" stroke-width="4" stroke-linecap="round"/>
      <text x="120" y="125" font-size="9" fill="#64748B" font-weight="600" text-anchor="middle">\${specialty.toUpperCase()} CLINICAL PROCESS</text>
    </g>
  \`;
}
`;

fs.writeFileSync('src/data/medicalIllustrations.ts', fileContent, 'utf8');
console.log('Successfully wrote src/data/medicalIllustrations.ts!');
