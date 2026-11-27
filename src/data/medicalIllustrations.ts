/**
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

// Common Gradient & Pattern Defs for all SVGs
function getCommonDefs(prefix: string): string {
  return `
    <defs>
      <!-- Background subtle grid -->
      <pattern id="${prefix}-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" stroke-width="0.5" opacity="0.4"/>
      </pattern>

      <!-- Directional Arrow Marker -->
      <marker id="${prefix}-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284C7"/>
      </marker>

      <!-- Blood & Vascular Gradients -->
      <linearGradient id="${prefix}-artery-wall" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="50%" stop-color="#B91C1C"/>
        <stop offset="100%" stop-color="#7F1D1D"/>
      </linearGradient>
      <linearGradient id="${prefix}-lumen" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#881337"/>
        <stop offset="100%" stop-color="#4C0519"/>
      </linearGradient>
      <linearGradient id="${prefix}-plaque" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="40%" stop-color="#FACC15"/>
        <stop offset="100%" stop-color="#CA8A04"/>
      </linearGradient>
      <radialGradient id="${prefix}-clot" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#991B1B"/>
        <stop offset="50%" stop-color="#581C87"/>
        <stop offset="100%" stop-color="#312E81"/>
      </radialGradient>
      <radialGradient id="${prefix}-rbc" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#F87171"/>
        <stop offset="70%" stop-color="#DC2626"/>
        <stop offset="100%" stop-color="#991B1B"/>
      </radialGradient>

      <!-- Heart & Muscle Gradients -->
      <linearGradient id="${prefix}-myocardium" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F43F5E"/>
        <stop offset="60%" stop-color="#BE123C"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <linearGradient id="${prefix}-aorta" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FB7185"/>
        <stop offset="60%" stop-color="#E11D48"/>
        <stop offset="100%" stop-color="#9F1239"/>
      </linearGradient>
      <linearGradient id="${prefix}-graft" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#60A5FA"/>
        <stop offset="50%" stop-color="#3B82F6"/>
        <stop offset="100%" stop-color="#1D4ED8"/>
      </linearGradient>

      <!-- Bone & Titanium Implants -->
      <linearGradient id="${prefix}-bone" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="50%" stop-color="#E2E8F0"/>
        <stop offset="100%" stop-color="#CBD5E1"/>
      </linearGradient>
      <linearGradient id="${prefix}-cartilage" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#BAE6FD"/>
        <stop offset="60%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#0284C7"/>
      </linearGradient>
      <linearGradient id="${prefix}-titanium" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F1F5F9"/>
        <stop offset="35%" stop-color="#94A3B8"/>
        <stop offset="70%" stop-color="#475569"/>
        <stop offset="100%" stop-color="#1E293B"/>
      </linearGradient>
      <linearGradient id="${prefix}-ceramic" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="60%" stop-color="#F0FDFA"/>
        <stop offset="100%" stop-color="#CCFBF1"/>
      </linearGradient>

      <!-- Neural & Brain Gradients -->
      <linearGradient id="${prefix}-brain" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FDA4AF"/>
        <stop offset="50%" stop-color="#FB7185"/>
        <stop offset="100%" stop-color="#E11D48"/>
      </linearGradient>
      <linearGradient id="${prefix}-neuron" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="50%" stop-color="#818CF8"/>
        <stop offset="100%" stop-color="#C084FC"/>
      </linearGradient>

      <!-- Abdominal & Visceral Gradients -->
      <linearGradient id="${prefix}-liver" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B45309"/>
        <stop offset="50%" stop-color="#92400E"/>
        <stop offset="100%" stop-color="#78350F"/>
      </linearGradient>
      <linearGradient id="${prefix}-gallbladder" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#34D399"/>
        <stop offset="60%" stop-color="#059669"/>
        <stop offset="100%" stop-color="#064E3B"/>
      </linearGradient>
      <linearGradient id="${prefix}-kidney" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#C2410C"/>
        <stop offset="60%" stop-color="#9A3412"/>
        <stop offset="100%" stop-color="#7C2D12"/>
      </linearGradient>
      <linearGradient id="${prefix}-stomach" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FECDD3"/>
        <stop offset="50%" stop-color="#FDA4AF"/>
        <stop offset="100%" stop-color="#F43F5E"/>
      </linearGradient>

      <!-- Cellular & Molecular Gradients -->
      <linearGradient id="${prefix}-cell" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#A7F3D0"/>
        <stop offset="60%" stop-color="#34D399"/>
        <stop offset="100%" stop-color="#059669"/>
      </linearGradient>
      <radialGradient id="${prefix}-nucleus" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#67E8F9"/>
        <stop offset="60%" stop-color="#0284C7"/>
        <stop offset="100%" stop-color="#0C4A6E"/>
      </radialGradient>
      <linearGradient id="${prefix}-dna" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F472B6"/>
        <stop offset="50%" stop-color="#A855F7"/>
        <stop offset="100%" stop-color="#6366F1"/>
      </linearGradient>

      <!-- Skin, Hair & Ayurveda Gradients -->
      <linearGradient id="${prefix}-skin" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FED7AA"/>
        <stop offset="50%" stop-color="#FDBA74"/>
        <stop offset="100%" stop-color="#FB923C"/>
      </linearGradient>
      <linearGradient id="${prefix}-follicle" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#334155"/>
        <stop offset="60%" stop-color="#1E293B"/>
        <stop offset="100%" stop-color="#0F172A"/>
      </linearGradient>
      <linearGradient id="${prefix}-ayush-gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="50%" stop-color="#EAB308"/>
        <stop offset="100%" stop-color="#A16207"/>
      </linearGradient>
      <linearGradient id="${prefix}-dental-zirconia" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="70%" stop-color="#F8FAFC"/>
        <stop offset="100%" stop-color="#E2E8F0"/>
      </linearGradient>

      <!-- Drop Shadows & Glow Filters -->
      <filter id="${prefix}-shadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F2340" flood-opacity="0.15"/>
      </filter>
    </defs>
  `;
}

function renderCadAtherosclerosis(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
        <g id="${p}-cad-healthy">
          <!-- Background glow -->
          <radialGradient id="${p}-glow-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FEE2E2" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </radialGradient>
          <ellipse cx="120" cy="85" rx="90" ry="65" fill="url(#${p}-glow-1)"/>

          <!-- Cylindrical Outer Artery Body -->
          <path d="M 45 105 C 40 65, 110 20, 175 35 C 190 38, 205 52, 195 90 C 185 125, 120 155, 65 145 C 50 142, 45 125, 45 105 Z" fill="url(#${p}-artery-wall)" filter="drop-shadow(0 4px 6px rgba(127,29,29,0.25))"/>
          
          <!-- Outer Wall Rim / Cutaway Thickness -->
          <ellipse cx="78" cy="108" rx="34" ry="48" transform="rotate(-30 78 108)" fill="#FDA4AF" stroke="#E11D48" stroke-width="2.5"/>
          <ellipse cx="78" cy="108" rx="28" ry="42" transform="rotate(-30 78 108)" fill="#BE123C"/>

          <!-- Lumen Interior Cavity Extending Back -->
          <path d="M 60 75 Q 115 35 170 48 Q 185 70 165 95 Q 110 135 72 135 Z" fill="url(#${p}-lumen)"/>

          <!-- Smooth Inner Endothelium Highlight -->
          <path d="M 62 76 Q 115 36 168 49" stroke="#FECDD3" stroke-width="2.5" fill="none" opacity="0.9"/>
          <path d="M 72 134 Q 112 133 164 96" stroke="#FECDD3" stroke-width="1.8" fill="none" opacity="0.8"/>

          <!-- Free-flowing Red Blood Cells (Biconcave Discs) -->
          <g filter="drop-shadow(0 2px 3px rgba(0,0,0,0.3))">
            <ellipse cx="78" cy="108" rx="8" ry="5.5" fill="url(#${p}-rbc)" transform="rotate(-20 78 108)"/>
            <ellipse cx="78" cy="108" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-20 78 108)"/>

            <ellipse cx="102" cy="92" rx="8" ry="5.5" fill="url(#${p}-rbc)" transform="rotate(-15 102 92)"/>
            <ellipse cx="102" cy="92" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-15 102 92)"/>

            <ellipse cx="128" cy="78" rx="8" ry="5.5" fill="url(#${p}-rbc)" transform="rotate(-25 128 78)"/>
            <ellipse cx="128" cy="78" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-25 128 78)"/>

            <ellipse cx="152" cy="65" rx="7.5" ry="5" fill="url(#${p}-rbc)" transform="rotate(-30 152 65)"/>
            <ellipse cx="152" cy="65" rx="3" ry="1.8" fill="#B91C1C" transform="rotate(-30 152 65)"/>

            <ellipse cx="90" cy="122" rx="7" ry="4.8" fill="url(#${p}-rbc)" transform="rotate(-10 90 122)"/>
            <ellipse cx="115" cy="108" rx="7.5" ry="5" fill="url(#${p}-rbc)" transform="rotate(-18 115 108)"/>
            <ellipse cx="140" cy="92" rx="7" ry="4.8" fill="url(#${p}-rbc)" transform="rotate(-22 140 92)"/>
          </g>

          <!-- Flow Streamlines -->
          <path d="M 68 98 Q 110 75 160 62" stroke="#FCA5A5" stroke-dasharray="4 4" stroke-width="1.2" opacity="0.6"/>
        </g>
        `;
  } else if (stepNumber === '2') {
    return `
        <g id="${p}-cad-plaque-early">
          <!-- Background glow -->
          <ellipse cx="120" cy="85" rx="90" ry="65" fill="#FEFCE8" opacity="0.6"/>

          <!-- Cylindrical Outer Artery Body -->
          <path d="M 45 105 C 40 65, 110 20, 175 35 C 190 38, 205 52, 195 90 C 185 125, 120 155, 65 145 C 50 142, 45 125, 45 105 Z" fill="url(#${p}-artery-wall)" filter="drop-shadow(0 4px 6px rgba(127,29,29,0.25))"/>
          
          <!-- Outer Wall Rim / Cutaway Thickness -->
          <ellipse cx="78" cy="108" rx="34" ry="48" transform="rotate(-30 78 108)" fill="#FDA4AF" stroke="#E11D48" stroke-width="2.5"/>
          <ellipse cx="78" cy="108" rx="28" ry="42" transform="rotate(-30 78 108)" fill="#BE123C"/>

          <!-- Lumen Interior Cavity Extending Back -->
          <path d="M 60 75 Q 115 35 170 48 Q 185 70 165 95 Q 110 135 72 135 Z" fill="url(#${p}-lumen)"/>

          <!-- Yellow Plaque Accumulation along upper/inner wall -->
          <path d="M 85 62 Q 130 38 172 52 Q 165 78 140 76 Q 105 78 85 62 Z" fill="url(#${p}-plaque)" stroke="#EAB308" stroke-width="1.5" filter="drop-shadow(0 2px 4px rgba(161,98,7,0.3))"/>
          
          <!-- Plaque Surface Lipid Droplets Texture -->
          <circle cx="115" cy="56" r="3.5" fill="#CA8A04" opacity="0.7"/>
          <circle cx="128" cy="52" r="4.5" fill="#EAB308" opacity="0.8"/>
          <circle cx="142" cy="58" r="3" fill="#CA8A04" opacity="0.7"/>
          <circle cx="102" cy="62" r="2.5" fill="#FEF08A"/>
          <circle cx="155" cy="62" r="3.2" fill="#EAB308"/>

          <!-- Plaque Cutaway on the Rim -->
          <path d="M 72 70 Q 92 85 96 102 C 92 104, 85 95, 72 70 Z" fill="url(#${p}-plaque)"/>

          <!-- Blood cells deflecting around plaque -->
          <g filter="drop-shadow(0 2px 3px rgba(0,0,0,0.3))">
            <ellipse cx="74" cy="115" rx="8" ry="5.5" fill="url(#${p}-rbc)" transform="rotate(-15 74 115)"/>
            <ellipse cx="74" cy="115" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-15 74 115)"/>

            <ellipse cx="98" cy="106" rx="8" ry="5.5" fill="url(#${p}-rbc)" transform="rotate(-12 98 106)"/>
            <ellipse cx="98" cy="106" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-12 98 106)"/>

            <ellipse cx="124" cy="94" rx="7.5" ry="5" fill="url(#${p}-rbc)" transform="rotate(-20 124 94)"/>
            <ellipse cx="124" cy="94" rx="3" ry="1.8" fill="#B91C1C" transform="rotate(-20 124 94)"/>

            <ellipse cx="148" cy="84" rx="7.5" ry="5" fill="url(#${p}-rbc)" transform="rotate(-28 148 84)"/>
            <ellipse cx="148" cy="84" rx="3" ry="1.8" fill="#B91C1C" transform="rotate(-28 148 84)"/>

            <ellipse cx="112" cy="120" rx="7" ry="4.8" fill="url(#${p}-rbc)" transform="rotate(-10 112 120)"/>
            <ellipse cx="136" cy="108" rx="7" ry="4.8" fill="url(#${p}-rbc)" transform="rotate(-18 136 108)"/>
          </g>
        </g>
        `;
  } else if (stepNumber === '3') {
    return `
        <g id="${p}-cad-plaque-narrow">
          <!-- Background glow -->
          <ellipse cx="120" cy="85" rx="90" ry="65" fill="#FFF7ED" opacity="0.6"/>

          <!-- Cylindrical Outer Artery Body -->
          <path d="M 45 105 C 40 65, 110 20, 175 35 C 190 38, 205 52, 195 90 C 185 125, 120 155, 65 145 C 50 142, 45 125, 45 105 Z" fill="url(#${p}-artery-wall)" filter="drop-shadow(0 4px 6px rgba(127,29,29,0.25))"/>
          
          <!-- Outer Wall Rim / Cutaway Thickness -->
          <ellipse cx="78" cy="108" rx="34" ry="48" transform="rotate(-30 78 108)" fill="#FDA4AF" stroke="#E11D48" stroke-width="2.5"/>
          <ellipse cx="78" cy="108" rx="28" ry="42" transform="rotate(-30 78 108)" fill="#BE123C"/>

          <!-- Lumen Interior Cavity -->
          <path d="M 60 75 Q 115 35 170 48 Q 185 70 165 95 Q 110 135 72 135 Z" fill="url(#${p}-lumen)"/>

          <!-- Massive Stenotic Plaque encroaching from both top and bottom -->
          <path d="M 78 60 Q 125 32 172 50 Q 168 85 135 90 Q 95 86 78 60 Z" fill="url(#${p}-plaque)" stroke="#EAB308" stroke-width="2" filter="drop-shadow(0 3px 6px rgba(161,98,7,0.35))"/>
          <path d="M 75 130 Q 112 118 142 108 Q 148 118 128 132 Q 95 138 75 130 Z" fill="url(#${p}-plaque)" stroke="#EAB308" stroke-width="1.5"/>

          <!-- Plaque Granular Lipid Texture -->
          <circle cx="108" cy="58" r="4" fill="#CA8A04"/>
          <circle cx="122" cy="62" r="5" fill="#EAB308"/>
          <circle cx="138" cy="65" r="4.5" fill="#CA8A04"/>
          <circle cx="118" cy="74" r="3.5" fill="#A16207"/>
          <circle cx="148" cy="75" r="3.2" fill="#EAB308"/>
          <circle cx="100" cy="126" r="3" fill="#CA8A04"/>
          <circle cx="122" cy="122" r="3.5" fill="#EAB308"/>

          <!-- Severe Constriction / Narrow Channel Warning -->
          <path d="M 88 95 L 148 98" stroke="#EF4444" stroke-dasharray="3 3" stroke-width="1.5" opacity="0.8"/>

          <!-- Only a few compressed, struggling RBCs -->
          <g filter="drop-shadow(0 2px 3px rgba(0,0,0,0.3))">
            <ellipse cx="68" cy="116" rx="7.5" ry="5" fill="url(#${p}-rbc)" transform="rotate(-15 68 116)"/>
            <ellipse cx="88" cy="108" rx="6.5" ry="4" fill="url(#${p}-rbc)" transform="rotate(-10 88 108)"/>
            <ellipse cx="112" cy="98" rx="5.5" ry="3.5" fill="url(#${p}-rbc)" transform="rotate(-5 112 98)"/>
            <ellipse cx="152" cy="95" rx="5.5" ry="3.5" fill="url(#${p}-rbc)" transform="rotate(-15 152 95)"/>
          </g>

          <!-- Warning Pressure Spark -->
          <path d="M 112 85 L 115 89 L 119 86 L 116 93 L 121 95 L 114 97 L 115 102 L 110 98 L 105 101 L 108 94 L 104 92 L 109 90 Z" fill="#EF4444" opacity="0.85"/>
        </g>
        `;
  } else if (stepNumber === '4') {
    return `
        <g id="${p}-cad-rupture-clot">
          <!-- Background alert glow -->
          <ellipse cx="120" cy="85" rx="90" ry="65" fill="#FEF2F2" opacity="0.7"/>

          <!-- Cylindrical Outer Artery Body -->
          <path d="M 45 105 C 40 65, 110 20, 175 35 C 190 38, 205 52, 195 90 C 185 125, 120 155, 65 145 C 50 142, 45 125, 45 105 Z" fill="url(#${p}-artery-wall)" filter="drop-shadow(0 4px 6px rgba(127,29,29,0.35))"/>
          
          <!-- Outer Wall Rim / Cutaway Thickness -->
          <ellipse cx="78" cy="108" rx="34" ry="48" transform="rotate(-30 78 108)" fill="#FDA4AF" stroke="#E11D48" stroke-width="2.5"/>
          <ellipse cx="78" cy="108" rx="28" ry="42" transform="rotate(-30 78 108)" fill="#BE123C"/>

          <!-- Lumen Interior Cavity -->
          <path d="M 60 75 Q 115 35 170 48 Q 185 70 165 95 Q 110 135 72 135 Z" fill="url(#${p}-lumen)"/>

          <!-- Ruptured Plaque Base -->
          <path d="M 78 60 Q 125 32 172 50 Q 168 85 140 85 Q 98 82 78 60 Z" fill="url(#${p}-plaque)" stroke="#EAB308" stroke-width="1.8"/>
          <!-- Rupture tear in fibrous cap -->
          <path d="M 108 80 L 115 88 L 124 82 L 132 90" stroke="#7F1D1D" stroke-width="3" fill="none"/>

          <!-- Large Occlusive Thrombus (Red-Purple Blood Clot) Completely Blocking Lumen -->
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.5))">
            <!-- Irregular clot conglomerate -->
            <ellipse cx="125" cy="98" rx="28" ry="24" fill="url(#${p}-clot)"/>
            <circle cx="112" cy="92" r="12" fill="#7F1D1D"/>
            <circle cx="136" cy="90" r="11" fill="#450A0A"/>
            <circle cx="120" cy="108" r="13" fill="#881337"/>
            <circle cx="138" cy="106" r="10" fill="#581C87"/>
            <circle cx="106" cy="104" r="9" fill="#991B1B"/>
            <circle cx="126" cy="85" r="9" fill="#701A75"/>

            <!-- Trapped Platelets and Fibrin Strands Mesh -->
            <path d="M 100 95 Q 125 82 150 96" stroke="#DC2626" stroke-width="1.5" fill="none"/>
            <path d="M 105 108 Q 128 115 148 104" stroke="#DC2626" stroke-width="1.5" fill="none"/>
            <path d="M 115 85 L 135 118" stroke="#EF4444" stroke-width="1.2" fill="none"/>
            <path d="M 135 86 L 112 114" stroke="#EF4444" stroke-width="1.2" fill="none"/>

            <!-- Clot Surface Bumps -->
            <circle cx="118" cy="94" r="4" fill="#DC2626" opacity="0.9"/>
            <circle cx="130" cy="100" r="4.5" fill="#B91C1C" opacity="0.9"/>
            <circle cx="124" cy="106" r="3.5" fill="#7F1D1D" opacity="0.9"/>
            <circle cx="138" cy="92" r="3.5" fill="#EF4444" opacity="0.8"/>
          </g>

          <!-- Backed-up / Blocked Red Blood Cells Unable to Pass -->
          <g filter="drop-shadow(0 2px 3px rgba(0,0,0,0.3))">
            <ellipse cx="68" cy="115" rx="7.5" ry="5" fill="url(#${p}-rbc)" transform="rotate(-15 68 115)"/>
            <ellipse cx="76" cy="126" rx="7" ry="4.8" fill="url(#${p}-rbc)" transform="rotate(-20 76 126)"/>
            <ellipse cx="88" cy="118" rx="7.5" ry="5" fill="url(#${p}-rbc)" transform="rotate(-10 88 118)"/>
            <ellipse cx="94" cy="128" rx="6.5" ry="4.5" fill="url(#${p}-rbc)" transform="rotate(-5 94 128)"/>
          </g>

          <!-- Blockage Stop Sign Symbol -->
          <circle cx="172" cy="72" r="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
          <line x1="166" y1="72" x2="178" y2="72" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        `;
  }
  return '';
}

function renderCabgBypass(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Heart Muscle Background -->
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="url(#${p}-myocardium)"/>
                      <!-- Native Coronary Artery -->
                      <path d="M 40 50 Q 90 75 140 80 T 205 90" stroke="url(#${p}-artery-wall)" stroke-width="12" fill="none" stroke-linecap="round"/>
                      <!-- Plaque Blockage -->
                      <circle cx="135" cy="80" r="8" fill="url(#${p}-plaque)"/>
                      <!-- Ischemic Distal Tissue -->
                      <path d="M 145 75 Q 175 75 205 90 L 205 115 Q 160 115 145 95 Z" fill="#6B21A8" opacity="0.35"/>
                      <text x="175" y="112" font-size="7.5" font-weight="bold" fill="#F3E8FF">Ischemic Zone</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
                      <!-- Forceps holding delicate vessel -->
                      <path d="M 20 60 L 70 75 L 20 90" stroke="url(#${p}-titanium)" stroke-width="4" fill="none"/>
                      <!-- Harvested Graft Vessel -->
                      <path d="M 70 75 Q 120 50 170 75" stroke="url(#${p}-graft)" stroke-width="10" fill="none" stroke-linecap="round"/>
                      <circle cx="70" cy="75" r="5" fill="#1D4ED8"/>
                      <circle cx="170" cy="75" r="5" fill="#1D4ED8"/>
                      <text x="120" y="105" font-size="8" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Viable Bypass Graft Conduit</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="url(#${p}-myocardium)"/>
                      <!-- Aorta Section at top left -->
                      <path d="M 25 35 Q 70 35 70 65 L 25 65 Z" fill="url(#${p}-aorta)"/>
                      <!-- Native Artery with Blockage -->
                      <path d="M 40 85 Q 110 85 205 95" stroke="url(#${p}-artery-wall)" stroke-width="10" fill="none"/>
                      <circle cx="110" cy="85" r="7" fill="url(#${p}-plaque)"/>
                      <!-- Arching Blue/Red Bypass Conduit -->
                      <path d="M 60 55 Q 110 40 160 90" stroke="url(#${p}-graft)" stroke-width="8" fill="none"/>
                      <!-- Micro-Suture Marks -->
                      <circle cx="60" cy="55" r="3.5" fill="#FFFFFF"/>
                      <circle cx="160" cy="90" r="3.5" fill="#FFFFFF"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="url(#${p}-myocardium)"/>
                      <path d="M 25 35 Q 70 35 70 65 L 25 65 Z" fill="url(#${p}-aorta)"/>
                      <path d="M 40 85 Q 110 85 205 95" stroke="url(#${p}-artery-wall)" stroke-width="10" fill="none"/>
                      <circle cx="110" cy="85" r="7" fill="url(#${p}-plaque)"/>
                      <!-- Active Flowing Graft -->
                      <path d="M 60 55 Q 110 40 160 90" stroke="url(#${p}-graft)" stroke-width="8" fill="none"/>
                      <!-- Vibrant Oxygenated Glow Downstream -->
                      <circle cx="185" cy="95" r="14" fill="#FEF08A" opacity="0.3"/>
                      <circle cx="185" cy="95" r="7" fill="#EF4444"/>
                      <path d="M 160 90 L 205 95" stroke="#F87171" stroke-width="8" fill="none"/>
                      <text x="180" y="118" font-size="7.5" font-weight="bold" fill="#FEF08A" text-anchor="middle">Reperfused</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Heart Muscle Background -->
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="url(#${p}-myocardium)"/>
                      <!-- Native Coronary Artery -->
                      <path d="M 40 50 Q 90 75 140 80 T 205 90" stroke="url(#${p}-artery-wall)" stroke-width="12" fill="none" stroke-linecap="round"/>
                      <!-- Plaque Blockage -->
                      <circle cx="135" cy="80" r="8" fill="url(#${p}-plaque)"/>
                      <!-- Ischemic Distal Tissue -->
                      <path d="M 145 75 Q 175 75 205 90 L 205 115 Q 160 115 145 95 Z" fill="#6B21A8" opacity="0.35"/>
                      <text x="175" y="112" font-size="7.5" font-weight="bold" fill="#F3E8FF">Ischemic Zone</text>
                    </g>
                    
      
    `;
  }
}

function renderAngioplastyStenting(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#${p}-lumen)"/>
                      <!-- Plaque Stenosis -->
                      <path d="M 80 44 Q 130 75 180 44 Z" fill="url(#${p}-plaque)"/>
                      <path d="M 80 116 Q 130 85 180 116 Z" fill="url(#${p}-plaque)"/>
                      <!-- Micro-Guidewire crossing lesion -->
                      <path d="M 15 80 L 225 80" stroke="#94A3B8" stroke-width="2"/>
                      <circle cx="215" cy="80" r="3" fill="#F59E0B"/>
                      <text x="130" y="30" font-size="8" font-weight="bold" fill="#0369A1" text-anchor="middle">0.014" Hydrophilic Wire</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#${p}-lumen)"/>
                      <path d="M 80 44 Q 130 75 180 44 Z" fill="url(#${p}-plaque)"/>
                      <path d="M 80 116 Q 130 85 180 116 Z" fill="url(#${p}-plaque)"/>
                      <path d="M 15 80 L 225 80" stroke="#94A3B8" stroke-width="2"/>
                      <!-- Deflated Profile Balloon -->
                      <rect x="95" y="74" width="70" height="12" rx="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
                      <rect x="105" y="72" width="50" height="16" fill="none" stroke="#3B82F6" stroke-width="1" stroke-dasharray="3 3"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#${p}-lumen)"/>
                      <!-- Plaque compressed flat against wall -->
                      <path d="M 80 45 Q 130 55 180 45 Z" fill="url(#${p}-plaque)"/>
                      <path d="M 80 115 Q 130 105 180 115 Z" fill="url(#${p}-plaque)"/>
                      <!-- High Pressure Inflated Balloon -->
                      <rect x="90" y="55" width="80" height="50" rx="8" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                      <!-- Embedded Stent Mesh -->
                      <path d="M 95 60 L 165 100 M 95 100 L 165 60 M 115 55 L 145 105 M 145 55 L 115 105" stroke="#1E293B" stroke-width="1.5"/>
                      <text x="130" y="30" font-size="8" font-weight="bold" fill="#0284C7" text-anchor="middle">16 Atmospheres Pressure</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#${p}-lumen)"/>
                      <!-- Wide Open Stent Scaffold -->
                      <rect x="85" y="50" width="90" height="60" rx="6" fill="none" stroke="url(#${p}-titanium)" stroke-width="3"/>
                      <!-- Stent Diamond Struts -->
                      <path d="M 90 60 L 110 80 L 90 100 M 110 60 L 130 80 L 110 100 M 130 60 L 150 80 L 130 100 M 150 60 L 170 80 L 150 100" stroke="#475569" stroke-width="2" fill="none"/>
                      <!-- Free Flowing RBCs -->
                      <ellipse cx="50" cy="80" rx="8" ry="5" fill="url(#${p}-rbc)"/>
                      <ellipse cx="110" cy="80" rx="8" ry="5" fill="url(#${p}-rbc)"/>
                      <ellipse cx="150" cy="80" rx="8" ry="5" fill="url(#${p}-rbc)"/>
                      <ellipse cx="195" cy="80" rx="8" ry="5" fill="url(#${p}-rbc)"/>
                      <text x="130" y="32" font-size="8" font-weight="bold" fill="#15803D" text-anchor="middle">Wide Open Lumen</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#${p}-lumen)"/>
                      <!-- Plaque Stenosis -->
                      <path d="M 80 44 Q 130 75 180 44 Z" fill="url(#${p}-plaque)"/>
                      <path d="M 80 116 Q 130 85 180 116 Z" fill="url(#${p}-plaque)"/>
                      <!-- Micro-Guidewire crossing lesion -->
                      <path d="M 15 80 L 225 80" stroke="#94A3B8" stroke-width="2"/>
                      <circle cx="215" cy="80" r="3" fill="#F59E0B"/>
                      <text x="130" y="30" font-size="8" font-weight="bold" fill="#0369A1" text-anchor="middle">0.014" Hydrophilic Wire</text>
                    </g>
                    
      
    `;
  }
}

function renderHeartValve(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="120" cy="80" r="42" fill="url(#${p}-lumen)" stroke="url(#${p}-aorta)" stroke-width="6"/>
                      <!-- 3 Thin Flexible Leaflets -->
                      <path d="M 120 80 L 120 42 M 120 80 L 85 105 M 120 80 L 155 105" stroke="#FFFFFF" stroke-width="3"/>
                      <circle cx="120" cy="80" r="14" fill="#DC2626"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="120" cy="80" r="42" fill="url(#${p}-lumen)" stroke="url(#${p}-aorta)" stroke-width="6"/>
                      <!-- Thick Stiff Leaflets -->
                      <path d="M 120 80 L 120 42 M 120 80 L 85 105 M 120 80 L 155 105" stroke="#FDE047" stroke-width="7"/>
                      <!-- Calcified Nodules -->
                      <circle cx="112" cy="62" r="5" fill="#FEF08A"/>
                      <circle cx="132" cy="68" r="4" fill="#CA8A04"/>
                      <circle cx="105" cy="92" r="5" fill="#FEF08A"/>
                      <circle cx="138" cy="95" r="4.5" fill="#CA8A04"/>
                      <!-- Pinhole Orifice -->
                      <circle cx="120" cy="80" r="5" fill="#450A0A"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="120" cy="80" r="45" fill="#0F172A" stroke="url(#${p}-aorta)" stroke-width="4"/>
                      <!-- Expanded Metallic Valve Frame -->
                      <circle cx="120" cy="80" r="36" fill="none" stroke="url(#${p}-titanium)" stroke-width="4" stroke-dasharray="6 3"/>
                      <!-- Balloon Catheter in Core -->
                      <circle cx="120" cy="80" r="24" fill="#BAE6FD" opacity="0.6"/>
                      <text x="120" y="83" font-size="7.5" font-weight="bold" fill="#0F2340" text-anchor="middle">TAVI Stent</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="120" cy="80" r="45" fill="url(#${p}-lumen)" stroke="url(#${p}-aorta)" stroke-width="4"/>
                      <circle cx="120" cy="80" r="38" fill="none" stroke="url(#${p}-titanium)" stroke-width="4"/>
                      <!-- Bovine Pericardial Leaflets Open -->
                      <path d="M 120 46 Q 100 80 120 114 Q 140 80 120 46" fill="#F8FAFC" opacity="0.85" stroke="#94A3B8"/>
                      <circle cx="120" cy="80" r="16" fill="#EF4444"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="120" cy="80" r="42" fill="url(#${p}-lumen)" stroke="url(#${p}-aorta)" stroke-width="6"/>
                      <!-- 3 Thin Flexible Leaflets -->
                      <path d="M 120 80 L 120 42 M 120 80 L 85 105 M 120 80 L 155 105" stroke="#FFFFFF" stroke-width="3"/>
                      <circle cx="120" cy="80" r="14" fill="#DC2626"/>
                    </g>
                    
      
    `;
  }
}

function renderPacemakerAicd(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Chest Anatomy & Clavicle -->
                      <path d="M 20 45 Q 120 55 220 45" stroke="url(#${p}-bone)" stroke-width="12" fill="none"/>
                      <rect x="50" y="65" width="70" height="55" rx="8" fill="#F1F5F9" stroke="#94A3B8" stroke-dasharray="4 3"/>
                      <text x="85" y="96" font-size="7.5" font-weight="bold" fill="#475569" text-anchor="middle">Pocket</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Heart Silhouette -->
                      <path d="M 90 55 C 70 30 25 50 45 90 C 65 120 120 135 120 135 C 120 135 175 120 195 90 C 215 50 170 30 150 55 C 135 40 105 40 90 55 Z" fill="url(#${p}-myocardium)" opacity="0.65"/>
                      <!-- Flexible Lead Wires -->
                      <path d="M 50 40 Q 90 50 115 80" stroke="#1E293B" stroke-width="3" fill="none"/>
                      <path d="M 50 40 Q 110 50 135 115" stroke="#1E293B" stroke-width="3" fill="none"/>
                      <!-- Active Fixation Screw Tips -->
                      <circle cx="115" cy="80" r="4" fill="#F59E0B"/>
                      <circle cx="135" cy="115" r="4" fill="#F59E0B"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="25" y="40" width="190" height="80" rx="8" fill="#0F172A"/>
                      <!-- ECG Wave Grid -->
                      <path d="M 30 80 L 70 80 L 78 60 L 88 105 L 98 45 L 108 90 L 116 80 L 150 80 L 158 60 L 168 105 L 178 45 L 188 90 L 196 80 L 210 80" stroke="#22C55E" stroke-width="2.5" fill="none"/>
                      <circle cx="98" cy="45" r="4" fill="#FDE047"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Titanium Device Header -->
                      <rect x="75" y="45" width="90" height="70" rx="14" fill="url(#${p}-titanium)" stroke="#334155" stroke-width="2"/>
                      <path d="M 85 45 L 155 45 L 145 32 L 95 32 Z" fill="#E2E8F0" stroke="#94A3B8"/>
                      <!-- Lead Connectors -->
                      <circle cx="110" cy="40" r="3" fill="#0F172A"/>
                      <circle cx="130" cy="40" r="3" fill="#0F172A"/>
                      <text x="120" y="85" font-size="9" font-weight="bold" fill="#0F2340" text-anchor="middle">AICD / PACER</text>
                      <!-- Electric Shock Wave Lines -->
                      <path d="M 120 120 L 115 130 L 125 132 L 120 142" stroke="#EAB308" stroke-width="2" fill="none"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Chest Anatomy & Clavicle -->
                      <path d="M 20 45 Q 120 55 220 45" stroke="url(#${p}-bone)" stroke-width="12" fill="none"/>
                      <rect x="50" y="65" width="70" height="55" rx="8" fill="#F1F5F9" stroke="#94A3B8" stroke-dasharray="4 3"/>
                      <text x="85" y="96" font-size="7.5" font-weight="bold" fill="#475569" text-anchor="middle">Pocket</text>
                    </g>
                    
      
    `;
  }
}

function renderCarcinogenesis(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="80" cy="80" r="28" fill="url(#${p}-cell)"/>
                      <circle cx="80" cy="80" r="14" fill="url(#${p}-nucleus)"/>
                      <circle cx="160" cy="80" r="28" fill="url(#${p}-cell)"/>
                      <circle cx="160" cy="80" r="14" fill="url(#${p}-nucleus)"/>
                      <path d="M 80 52 L 160 52" stroke="#10B981" stroke-dasharray="4 3" stroke-width="2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Double Helix Strand with Break -->
                      <path d="M 40 60 Q 80 100 120 60 Q 160 20 200 60" stroke="url(#${p}-dna)" stroke-width="5" fill="none"/>
                      <path d="M 40 100 Q 80 60 120 100 Q 160 140 200 100" stroke="url(#${p}-dna)" stroke-width="5" fill="none"/>
                      <!-- Mutation Rupture Site -->
                      <circle cx="120" cy="80" r="14" fill="#EF4444" opacity="0.3"/>
                      <circle cx="120" cy="80" r="6" fill="#DC2626"/>
                      <path d="M 112 72 L 128 88 M 112 88 L 128 72" stroke="#FFFFFF" stroke-width="2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Disordered Cluster of Atypical Cells -->
                      <circle cx="95" cy="65" r="16" fill="#F43F5E"/>
                      <circle cx="95" cy="65" r="8" fill="#881337"/>
                      <circle cx="135" cy="60" r="18" fill="#F43F5E"/>
                      <circle cx="135" cy="60" r="10" fill="#881337"/>
                      <circle cx="115" cy="95" r="20" fill="#E11D48"/>
                      <circle cx="115" cy="95" r="11" fill="#4C0519"/>
                      <circle cx="150" cy="95" r="15" fill="#F43F5E"/>
                      <circle cx="80" cy="95" r="14" fill="#E11D48"/>
                      <text x="120" y="32" font-size="8" font-weight="bold" fill="#BE123C" text-anchor="middle">Mitotic Hyperplasia</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="120" cy="80" r="34" fill="#BE123C"/>
                      <circle cx="120" cy="80" r="18" fill="#4C0519"/>
                      <!-- Sprouting Capillary Angiogenesis -->
                      <path d="M 30 50 Q 80 65 95 75" stroke="#DC2626" stroke-width="3" fill="none"/>
                      <path d="M 210 50 Q 160 65 145 75" stroke="#DC2626" stroke-width="3" fill="none"/>
                      <path d="M 120 114 Q 120 135 150 145" stroke="#DC2626" stroke-width="3" fill="none"/>
                      <circle cx="95" cy="75" r="4" fill="#B91C1C"/>
                      <circle cx="145" cy="75" r="4" fill="#B91C1C"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="80" cy="80" r="28" fill="url(#${p}-cell)"/>
                      <circle cx="80" cy="80" r="14" fill="url(#${p}-nucleus)"/>
                      <circle cx="160" cy="80" r="28" fill="url(#${p}-cell)"/>
                      <circle cx="160" cy="80" r="14" fill="url(#${p}-nucleus)"/>
                      <path d="M 80 52 L 160 52" stroke="#10B981" stroke-dasharray="4 3" stroke-width="2"/>
                    </g>
                    
      
    `;
  }
}

function renderCarTTherapy(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Blood Line & Centrifuge Chamber -->
                      <rect x="70" y="45" width="100" height="70" rx="10" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
                      <circle cx="120" cy="80" r="22" fill="#0284C7" stroke="#BAE6FD" stroke-dasharray="6 3"/>
                      <!-- T-Cells Separating -->
                      <circle cx="112" cy="74" r="5" fill="#67E8F9"/>
                      <circle cx="128" cy="86" r="5" fill="#67E8F9"/>
                      <path d="M 30 80 L 70 80 M 170 80 L 210 80" stroke="#EF4444" stroke-width="4"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- T-Cell Body -->
                      <circle cx="120" cy="80" r="32" fill="#0284C7"/>
                      <circle cx="120" cy="80" r="16" fill="#082F49"/>
                      <!-- Viral Vector Docking -->
                      <polygon points="65,80 50,70 50,90" fill="#8B5CF6"/>
                      <circle cx="45" cy="80" r="10" fill="#A855F7"/>
                      <!-- Gene Injection Beam -->
                      <line x1="65" y1="80" x2="104" y2="80" stroke="#FDE047" stroke-width="2.5" stroke-dasharray="3 2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="50" y="40" width="140" height="80" rx="12" fill="#F0FDFA" stroke="#0D9488" stroke-width="2"/>
                      <!-- Multiplied CAR-T Cells with Surface Receptors -->
                      <circle cx="80" cy="70" r="12" fill="#0284C7"/>
                      <circle cx="120" cy="65" r="14" fill="#0284C7"/>
                      <circle cx="160" cy="75" r="12" fill="#0284C7"/>
                      <circle cx="100" cy="95" r="13" fill="#0284C7"/>
                      <circle cx="140" cy="95" r="13" fill="#0284C7"/>
                      <!-- Y-shaped CAR receptors -->
                      <path d="M 80 58 L 80 52 M 77 48 L 80 52 L 83 48" stroke="#F59E0B" stroke-width="2"/>
                      <path d="M 120 51 L 120 45 M 117 41 L 120 45 L 123 41" stroke="#F59E0B" stroke-width="2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- CAR-T Cell on left -->
                      <circle cx="80" cy="80" r="26" fill="#0284C7"/>
                      <!-- Malignant CD19 B-Cell on right Rupturing -->
                      <circle cx="150" cy="80" r="26" fill="#BE123C" stroke="#EF4444" stroke-dasharray="4 2"/>
                      <!-- Receptor Binding -->
                      <rect x="106" y="74" width="18" height="12" rx="2" fill="#EAB308"/>
                      <!-- Perforin/Granzyme Lytic Blast -->
                      <circle cx="130" cy="80" r="8" fill="#FDE047" opacity="0.6"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Blood Line & Centrifuge Chamber -->
                      <rect x="70" y="45" width="100" height="70" rx="10" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
                      <circle cx="120" cy="80" r="22" fill="#0284C7" stroke="#BAE6FD" stroke-dasharray="6 3"/>
                      <!-- T-Cells Separating -->
                      <circle cx="112" cy="74" r="5" fill="#67E8F9"/>
                      <circle cx="128" cy="86" r="5" fill="#67E8F9"/>
                      <path d="M 30 80 L 70 80 M 170 80 L 210 80" stroke="#EF4444" stroke-width="4"/>
                    </g>
                    
      
    `;
  }
}

function renderRadiationCyberknife(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Axial Brain CT Outline -->
                      <ellipse cx="120" cy="80" rx="65" ry="48" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>
                      <!-- 3D Target Volume -->
                      <circle cx="135" cy="75" r="18" fill="#FDE047" fill-opacity="0.3" stroke="#EAB308" stroke-width="2"/>
                      <circle cx="135" cy="75" r="10" fill="#EF4444"/>
                      <!-- Crosshair Reticle -->
                      <line x1="135" y1="45" x2="135" y2="105" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="4 2"/>
                      <line x1="105" y1="75" x2="165" y2="75" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="4 2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="120" cy="80" r="20" fill="#EF4444"/>
                      <!-- Articulated Robotic Linac Head -->
                      <rect x="25" y="30" width="30" height="20" rx="4" fill="url(#${p}-titanium)"/>
                      <rect x="185" y="30" width="30" height="20" rx="4" fill="url(#${p}-titanium)"/>
                      <rect x="185" y="110" width="30" height="20" rx="4" fill="url(#${p}-titanium)"/>
                      <!-- Angle vectors pointing to center -->
                      <line x1="55" y1="45" x2="105" y2="70" stroke="#F59E0B" stroke-dasharray="4 2" stroke-width="2"/>
                      <line x1="185" y1="45" x2="135" y2="70" stroke="#F59E0B" stroke-dasharray="4 2" stroke-width="2"/>
                      <line x1="185" y1="115" x2="135" y2="90" stroke="#F59E0B" stroke-dasharray="4 2" stroke-width="2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <ellipse cx="120" cy="80" rx="70" ry="50" fill="#0F172A"/>
                      <!-- Glowing Photon Beams Intersecting -->
                      <line x1="30" y1="30" x2="210" y2="130" stroke="#38BDF8" stroke-width="2"/>
                      <line x1="210" y1="30" x2="30" y2="130" stroke="#38BDF8" stroke-width="2"/>
                      <line x1="120" y1="20" x2="120" y2="140" stroke="#38BDF8" stroke-width="2"/>
                      <!-- Lethal Core Intersection Glow -->
                      <circle cx="120" cy="80" r="14" fill="#FDE047"/>
                      <circle cx="120" cy="80" r="6" fill="#FFFFFF"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="120" cy="80" r="32" fill="#475569" stroke="#94A3B8" stroke-dasharray="4 4"/>
                      <!-- Apoptotic Fragmented Nucleus -->
                      <circle cx="110" cy="75" r="6" fill="#334155"/>
                      <circle cx="128" cy="72" r="5" fill="#334155"/>
                      <circle cx="118" cy="88" r="7" fill="#334155"/>
                      <text x="120" y="32" font-size="8" font-weight="bold" fill="#059669" text-anchor="middle">Tumor Cell Senescence</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Axial Brain CT Outline -->
                      <ellipse cx="120" cy="80" rx="65" ry="48" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>
                      <!-- 3D Target Volume -->
                      <circle cx="135" cy="75" r="18" fill="#FDE047" fill-opacity="0.3" stroke="#EAB308" stroke-width="2"/>
                      <circle cx="135" cy="75" r="10" fill="#EF4444"/>
                      <!-- Crosshair Reticle -->
                      <line x1="135" y1="45" x2="135" y2="105" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="4 2"/>
                      <line x1="105" y1="75" x2="165" y2="75" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="4 2"/>
                    </g>
                    
      
    `;
  }
}

function renderNeuromodulationParkinsons(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Midbrain Cross-Section -->
                      <path d="M 60 45 Q 120 25 180 45 Q 190 95 160 115 Q 120 125 80 115 Q 50 95 60 45 Z" fill="#FCE7F3" stroke="#F43F5E" stroke-width="2"/>
                      <!-- Cerebral Peduncles -->
                      <ellipse cx="85" cy="80" rx="15" ry="25" fill="#FBCFE8"/>
                      <ellipse cx="155" cy="80" rx="15" ry="25" fill="#FBCFE8"/>
                      <!-- Pigment Strips Depleted -->
                      <path d="M 85 75 Q 95 85 105 75" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                      <path d="M 135 75 Q 145 85 155 75" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
                      <text x="120" y="60" font-size="7.5" font-weight="bold" fill="#881337" text-anchor="middle">Dopaminergic Deficit</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <circle cx="85" cy="65" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
                      <text x="85" y="68" font-size="7" font-weight="bold" fill="#0369A1" text-anchor="middle">STN</text>
                      <circle cx="155" cy="65" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
                      <text x="155" y="68" font-size="7" font-weight="bold" fill="#0369A1" text-anchor="middle">GPi</text>
                      <!-- Chaotic Feedback Wave -->
                      <path d="M 85 95 L 95 110 L 105 85 L 115 115 L 125 80 L 135 120 L 145 90 L 155 105" stroke="#EF4444" stroke-width="2.5" fill="none"/>
                      <text x="120" y="132" font-size="7.5" font-weight="bold" fill="#B91C1C" text-anchor="middle">Resting Tremor Bursting</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Brain Coronal Cutaway -->
                      <path d="M 40 40 Q 120 20 200 40 L 200 120 Q 120 135 40 120 Z" fill="url(#${p}-brain)" opacity="0.4"/>
                      <!-- Deep Subthalamic Nucleus Target -->
                      <ellipse cx="120" cy="95" rx="16" ry="12" fill="#0284C7" opacity="0.8"/>
                      <!-- Rigid Quadripolar DBS Lead Wire -->
                      <line x1="85" y1="20" x2="120" y2="95" stroke="#1E293B" stroke-width="3"/>
                      <!-- 4 Platinum-Iridium Contacts -->
                      <circle cx="114" cy="85" r="2.5" fill="#F1F5F9"/>
                      <circle cx="116" cy="88" r="2.5" fill="#F1F5F9"/>
                      <circle cx="118" cy="91" r="2.5" fill="#F1F5F9"/>
                      <circle cx="120" cy="95" r="3" fill="#FDE047"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="35" y="45" width="170" height="70" rx="10" fill="#0F172A"/>
                      <!-- Micro-Pulse Oscilloscope Waves -->
                      <path d="M 45 80 L 70 80 L 70 60 L 75 60 L 75 80 L 95 80 L 95 60 L 100 60 L 100 80 L 120 80 L 120 60 L 125 60 L 125 80 L 145 80 L 145 60 L 150 60 L 150 80 L 195 80" stroke="#38BDF8" stroke-width="2" fill="none"/>
                      <!-- Restored Hand Stability Graphic -->
                      <circle cx="170" cy="80" r="14" fill="#10B981" opacity="0.4"/>
                      <text x="170" y="83" font-size="7" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Calm</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Midbrain Cross-Section -->
                      <path d="M 60 45 Q 120 25 180 45 Q 190 95 160 115 Q 120 125 80 115 Q 50 95 60 45 Z" fill="#FCE7F3" stroke="#F43F5E" stroke-width="2"/>
                      <!-- Cerebral Peduncles -->
                      <ellipse cx="85" cy="80" rx="15" ry="25" fill="#FBCFE8"/>
                      <ellipse cx="155" cy="80" rx="15" ry="25" fill="#FBCFE8"/>
                      <!-- Pigment Strips Depleted -->
                      <path d="M 85 75 Q 95 85 105 75" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
                      <path d="M 135 75 Q 145 85 155 75" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
                      <text x="120" y="60" font-size="7.5" font-weight="bold" fill="#881337" text-anchor="middle">Dopaminergic Deficit</text>
                    </g>
                    
      
    `;
  }
}

function renderStrokeHaemorrhage(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 40 40 Q 120 20 200 40 Q 210 110 120 120 Q 30 110 40 40 Z" fill="url(#${p}-brain)" opacity="0.5"/>
                      <!-- Middle Cerebral Artery Branching -->
                      <path d="M 90 95 L 120 75 L 155 60" stroke="#EF4444" stroke-width="5" fill="none"/>
                      <!-- Clot blocking branch -->
                      <circle cx="125" cy="72" r="7" fill="url(#${p}-clot)"/>
                      <!-- Pale Ischemic Penumbra -->
                      <ellipse cx="160" cy="55" rx="22" ry="16" fill="#64748B" opacity="0.5"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 40 40 Q 120 20 200 40 Q 210 110 120 120 Q 30 110 40 40 Z" fill="url(#${p}-brain)" opacity="0.5"/>
                      <!-- Large Hemorrhagic Hematoma -->
                      <circle cx="140" cy="75" r="26" fill="url(#${p}-clot)"/>
                      <!-- Midline Shift Curve -->
                      <path d="M 120 30 Q 95 75 120 120" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="4 2" fill="none"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 20 80 L 220 80" stroke="url(#${p}-lumen)" stroke-width="24"/>
                      <!-- Stent Retriever Mesh trapping clot -->
                      <rect x="90" y="71" width="70" height="18" rx="4" fill="none" stroke="url(#${p}-titanium)" stroke-width="2"/>
                      <circle cx="125" cy="80" r="9" fill="url(#${p}-clot)"/>
                      <!-- Micro-Catheter Sheath Retracting -->
                      <rect x="30" y="75" width="60" height="10" fill="#334155"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 40 40 Q 120 20 200 40 Q 210 110 120 120 Q 30 110 40 40 Z" fill="url(#${p}-brain)" opacity="0.7"/>
                      <!-- Rich Capillary Reperfusion Tree -->
                      <path d="M 80 95 Q 120 70 160 55 M 120 70 L 135 95 M 140 63 L 165 78" stroke="#EF4444" stroke-width="3" fill="none"/>
                      <circle cx="160" cy="55" r="14" fill="#FEF08A" opacity="0.3"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 40 40 Q 120 20 200 40 Q 210 110 120 120 Q 30 110 40 40 Z" fill="url(#${p}-brain)" opacity="0.5"/>
                      <!-- Middle Cerebral Artery Branching -->
                      <path d="M 90 95 L 120 75 L 155 60" stroke="#EF4444" stroke-width="5" fill="none"/>
                      <!-- Clot blocking branch -->
                      <circle cx="125" cy="72" r="7" fill="url(#${p}-clot)"/>
                      <!-- Pale Ischemic Penumbra -->
                      <ellipse cx="160" cy="55" rx="22" ry="16" fill="#64748B" opacity="0.5"/>
                    </g>
                    
      
    `;
  }
}

function renderHipComponents(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Pelvic Bone Socket -->
                      <path d="M 40 40 Q 80 50 120 40 Q 140 70 115 110 L 40 110 Z" fill="url(#${p}-bone)" opacity="0.6"/>
                      <!-- Hemispherical Titanium Cup Shell -->
                      <path d="M 120 45 A 40 40 0 0 1 120 115 Z" fill="url(#${p}-titanium)" stroke="#0F172A" stroke-width="2"/>
                      <!-- Trabecular Metal Porous Holes -->
                      <circle cx="132" cy="62" r="3" fill="#0F172A"/>
                      <circle cx="140" cy="80" r="3" fill="#0F172A"/>
                      <circle cx="132" cy="98" r="3" fill="#0F172A"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 120 45 A 40 40 0 0 1 120 115 Z" fill="url(#${p}-titanium)" opacity="0.4"/>
                      <!-- Ceramic/Polyethylene Liner Insert -->
                      <path d="M 115 50 A 34 34 0 0 1 115 110 Z" fill="url(#${p}-ceramic)" stroke="#0D9488" stroke-width="2"/>
                      <text x="75" y="83" font-size="7.5" font-weight="bold" fill="#0D9488" text-anchor="middle">Ultra-Smooth</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Highly Polished Ceramic Ball -->
                      <circle cx="120" cy="80" r="28" fill="url(#${p}-ceramic)" stroke="#94A3B8" stroke-width="2"/>
                      <!-- Glancing Specular Reflection -->
                      <ellipse cx="110" cy="68" rx="8" ry="4" fill="#FFFFFF" opacity="0.8" transform="rotate(-30 110 68)"/>
                      <!-- Morse Taper Core -->
                      <rect x="110" y="85" width="20" height="20" fill="#475569" rx="2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Femur Shaft Silhouette -->
                      <path d="M 90 30 Q 150 40 150 140 L 90 140 Z" fill="url(#${p}-bone)" opacity="0.4"/>
                      <!-- Tapered Wedge Stem -->
                      <path d="M 105 45 Q 130 50 135 60 L 125 130 L 115 130 L 105 70 Z" fill="url(#${p}-titanium)" stroke="#0F172A" stroke-width="2"/>
                      <!-- Neck and Trunnion -->
                      <path d="M 105 70 L 85 50 L 92 42 L 112 55 Z" fill="#94A3B8"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Pelvic Bone Socket -->
                      <path d="M 40 40 Q 80 50 120 40 Q 140 70 115 110 L 40 110 Z" fill="url(#${p}-bone)" opacity="0.6"/>
                      <!-- Hemispherical Titanium Cup Shell -->
                      <path d="M 120 45 A 40 40 0 0 1 120 115 Z" fill="url(#${p}-titanium)" stroke="#0F172A" stroke-width="2"/>
                      <!-- Trabecular Metal Porous Holes -->
                      <circle cx="132" cy="62" r="3" fill="#0F172A"/>
                      <circle cx="140" cy="80" r="3" fill="#0F172A"/>
                      <circle cx="132" cy="98" r="3" fill="#0F172A"/>
                    </g>
                    
      
    `;
  }
}

function renderKneeReplacement(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Distal Femur -->
                      <path d="M 70 30 L 70 70 Q 95 85 120 75 Q 145 85 170 70 L 170 30 Z" fill="url(#${p}-bone)"/>
                      <!-- Proximal Tibia -->
                      <path d="M 65 95 Q 120 85 175 95 L 165 140 L 75 140 Z" fill="url(#${p}-bone)"/>
                      <!-- Bone-on-Bone Friction with Osteophytes -->
                      <path d="M 80 73 L 105 92" stroke="#EF4444" stroke-width="4"/>
                      <circle cx="70" cy="74" r="5" fill="#E2E8F0" stroke="#CBD5E1"/>
                      <circle cx="170" cy="74" r="5" fill="#E2E8F0" stroke="#CBD5E1"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 70 30 L 70 65 L 170 65 L 170 30 Z" fill="url(#${p}-bone)"/>
                      <path d="M 70 100 L 170 100 L 165 140 L 75 140 Z" fill="url(#${p}-bone)"/>
                      <!-- Resection Cut Lines -->
                      <line x1="50" y1="65" x2="190" y2="65" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 2"/>
                      <line x1="50" y1="100" x2="190" y2="100" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Femoral Metallic Shield -->
                      <path d="M 75 55 Q 120 78 165 55 L 165 72 Q 120 90 75 72 Z" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <!-- Tibial Tray -->
                      <rect x="75" y="98" width="90" height="14" rx="2" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <!-- Space Gauge -->
                      <rect x="80" y="82" width="80" height="14" fill="#BAE6FD" opacity="0.6"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 75 50 Q 120 75 165 50 L 165 68 Q 120 88 75 68 Z" fill="url(#${p}-titanium)"/>
                      <!-- Polyethylene High-Grade Spacer -->
                      <path d="M 78 70 Q 120 86 162 70 L 162 94 Q 120 98 78 94 Z" fill="url(#${p}-ceramic)" stroke="#94A3B8"/>
                      <!-- Tibial Baseplate & Stem -->
                      <rect x="75" y="96" width="90" height="12" fill="url(#${p}-titanium)"/>
                      <rect x="114" y="108" width="12" height="25" fill="url(#${p}-titanium)"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Distal Femur -->
                      <path d="M 70 30 L 70 70 Q 95 85 120 75 Q 145 85 170 70 L 170 30 Z" fill="url(#${p}-bone)"/>
                      <!-- Proximal Tibia -->
                      <path d="M 65 95 Q 120 85 175 95 L 165 140 L 75 140 Z" fill="url(#${p}-bone)"/>
                      <!-- Bone-on-Bone Friction with Osteophytes -->
                      <path d="M 80 73 L 105 92" stroke="#EF4444" stroke-width="4"/>
                      <circle cx="70" cy="74" r="5" fill="#E2E8F0" stroke="#CBD5E1"/>
                      <circle cx="170" cy="74" r="5" fill="#E2E8F0" stroke="#CBD5E1"/>
                    </g>
                    
      
    `;
  }
}

function renderLumbarDiscHerniation(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Superior Vertebra -->
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#${p}-bone)" stroke="#CBD5E1"/>
                      <!-- Intact Concentric Annular Rings -->
                      <ellipse cx="120" cy="78" rx="50" ry="16" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                      <!-- Central Hydrated Nucleus -->
                      <ellipse cx="120" cy="78" rx="22" ry="8" fill="#38BDF8"/>
                      <!-- Inferior Vertebra -->
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#${p}-bone)" stroke="#CBD5E1"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#${p}-bone)"/>
                      <ellipse cx="120" cy="78" rx="50" ry="16" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                      <!-- Posterior Fissure / Tear -->
                      <path d="M 155 74 L 170 78 L 155 82" stroke="#EF4444" stroke-width="3" fill="none"/>
                      <ellipse cx="130" cy="78" rx="22" ry="8" fill="#FACC15"/>
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#${p}-bone)"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#${p}-bone)"/>
                      <ellipse cx="115" cy="78" rx="45" ry="16" fill="#BAE6FD"/>
                      <!-- Herniated Protrusion Fragment -->
                      <path d="M 155 68 Q 185 78 155 88 Z" fill="#EF4444"/>
                      <!-- Compressed Spinal Nerve Root -->
                      <path d="M 175 40 Q 180 78 175 120" stroke="#EAB308" stroke-width="5" fill="none"/>
                      <circle cx="178" cy="78" r="6" fill="#DC2626"/>
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#${p}-bone)"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#${p}-bone)"/>
                      <ellipse cx="115" cy="78" rx="45" ry="16" fill="#BAE6FD"/>
                      <!-- Excised Hernia Void -->
                      <circle cx="160" cy="78" r="6" fill="#F8FAFC" stroke="#94A3B8" stroke-dasharray="2 2"/>
                      <!-- Decompressed, Free Nerve Root -->
                      <path d="M 175 40 Q 175 78 175 120" stroke="#22C55E" stroke-width="5" fill="none"/>
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#${p}-bone)"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Superior Vertebra -->
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#${p}-bone)" stroke="#CBD5E1"/>
                      <!-- Intact Concentric Annular Rings -->
                      <ellipse cx="120" cy="78" rx="50" ry="16" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                      <!-- Central Hydrated Nucleus -->
                      <ellipse cx="120" cy="78" rx="22" ry="8" fill="#38BDF8"/>
                      <!-- Inferior Vertebra -->
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#${p}-bone)" stroke="#CBD5E1"/>
                    </g>
                    
      
    `;
  }
}

function renderScoliosisDualRod(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- S-curved Vertebral Bodies -->
                      <path d="M 120 25 Q 75 75 135 105 T 120 145" stroke="#CBD5E1" stroke-width="22" stroke-linecap="round" fill="none"/>
                      <path d="M 120 25 Q 75 75 135 105 T 120 145" stroke="#94A3B8" stroke-width="4" stroke-dasharray="6 4" fill="none"/>
                      <text x="60" y="70" font-size="8" font-weight="bold" fill="#DC2626">Cobb 48°</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 120 25 Q 75 75 135 105 T 120 145" stroke="#CBD5E1" stroke-width="22" stroke-linecap="round" fill="none"/>
                      <!-- Dual Bilateral Titanium Pedicle Screws -->
                      <circle cx="95" cy="50" r="4.5" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <circle cx="115" cy="50" r="4.5" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <circle cx="80" cy="75" r="4.5" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <circle cx="100" cy="75" r="4.5" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <circle cx="110" cy="105" r="4.5" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <circle cx="130" cy="105" r="4.5" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Dual Titanium Pre-Contoured Rods -->
                      <path d="M 108 25 Q 95 85 108 145" stroke="url(#${p}-titanium)" stroke-width="5" fill="none"/>
                      <path d="M 132 25 Q 145 85 132 145" stroke="url(#${p}-titanium)" stroke-width="5" fill="none"/>
                      <!-- Derotation Directional Force Arrows -->
                      <path d="M 75 80 L 100 80" stroke="#0284C7" stroke-width="2.5" marker-end="url(#${p}-arrow)"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Perfectly Straightened Spine Column -->
                      <path d="M 120 25 L 120 145" stroke="url(#${p}-bone)" stroke-width="24" stroke-linecap="round" fill="none"/>
                      <!-- Parallel Locked Titanium Rods -->
                      <line x1="106" y1="25" x2="106" y2="145" stroke="url(#${p}-titanium)" stroke-width="4"/>
                      <line x1="134" y1="25" x2="134" y2="145" stroke="url(#${p}-titanium)" stroke-width="4"/>
                      <text x="120" y="85" font-size="8" font-weight="bold" fill="#15803D" text-anchor="middle">Corrected</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- S-curved Vertebral Bodies -->
                      <path d="M 120 25 Q 75 75 135 105 T 120 145" stroke="#CBD5E1" stroke-width="22" stroke-linecap="round" fill="none"/>
                      <path d="M 120 25 Q 75 75 135 105 T 120 145" stroke="#94A3B8" stroke-width="4" stroke-dasharray="6 4" fill="none"/>
                      <text x="60" y="70" font-size="8" font-weight="bold" fill="#DC2626">Cobb 48°</text>
                    </g>
                    
      
    `;
  }
}

function renderHairTransplantFUE(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Scalp Dermis Layer -->
                      <rect x="25" y="75" width="190" height="60" fill="url(#${p}-skin)"/>
                      <!-- Follicular Unit Root -->
                      <path d="M 120 40 L 120 115" stroke="url(#${p}-follicle)" stroke-width="4"/>
                      <circle cx="120" cy="115" r="5" fill="#334155"/>
                      <!-- Cylindrical Titanium Punch -->
                      <rect x="114" y="30" width="12" height="45" fill="none" stroke="url(#${p}-titanium)" stroke-width="2"/>
                      <polygon points="112,75 120,80 128,75" fill="#64748B"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="25" y="75" width="190" height="60" fill="url(#${p}-skin)"/>
                      <!-- Tiny empty 0.8mm extraction pore -->
                      <circle cx="120" cy="75" r="3" fill="#DC2626"/>
                      <!-- Extracted Graft held in Micro-Forceps -->
                      <path d="M 100 35 L 120 50 L 100 65" stroke="url(#${p}-titanium)" stroke-width="3" fill="none"/>
                      <path d="M 120 50 L 145 35" stroke="url(#${p}-follicle)" stroke-width="3"/>
                      <circle cx="120" cy="50" r="4" fill="#F8FAFC" stroke="#64748B"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="25" y="75" width="190" height="60" fill="url(#${p}-skin)"/>
                      <!-- Angled Sapphire Blade -->
                      <polygon points="120,25 132,75 108,75" fill="#38BDF8" opacity="0.85" stroke="#0284C7"/>
                      <!-- 40-degree Recipient Slit -->
                      <line x1="120" y1="75" x2="140" y2="105" stroke="#EF4444" stroke-width="2"/>
                      <text x="160" y="65" font-size="7.5" font-weight="bold" fill="#0369A1">40° Angle</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="25" y="75" width="190" height="60" fill="url(#${p}-skin)"/>
                      <!-- Densely Transplanted Follicles -->
                      <path d="M 60 40 L 75 110" stroke="url(#${p}-follicle)" stroke-width="3"/>
                      <path d="M 95 38 L 110 110" stroke="url(#${p}-follicle)" stroke-width="3"/>
                      <path d="M 130 38 L 145 110" stroke="url(#${p}-follicle)" stroke-width="3"/>
                      <path d="M 165 40 L 180 110" stroke="url(#${p}-follicle)" stroke-width="3"/>
                      <circle cx="75" cy="110" r="4" fill="#334155"/>
                      <circle cx="110" cy="110" r="4" fill="#334155"/>
                      <circle cx="145" cy="110" r="4" fill="#334155"/>
                      <circle cx="180" cy="110" r="4" fill="#334155"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Scalp Dermis Layer -->
                      <rect x="25" y="75" width="190" height="60" fill="url(#${p}-skin)"/>
                      <!-- Follicular Unit Root -->
                      <path d="M 120 40 L 120 115" stroke="url(#${p}-follicle)" stroke-width="4"/>
                      <circle cx="120" cy="115" r="5" fill="#334155"/>
                      <!-- Cylindrical Titanium Punch -->
                      <rect x="114" y="30" width="12" height="45" fill="none" stroke="url(#${p}-titanium)" stroke-width="2"/>
                      <polygon points="112,75 120,80 128,75" fill="#64748B"/>
                    </g>
                    
      
    `;
  }
}

function renderBariatricSleeve(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Full Stomach Silhouette -->
                      <path d="M 105 30 L 105 50 Q 60 55 55 90 Q 50 135 110 135 Q 165 135 175 105 Q 180 80 145 75 L 145 30 Z" fill="url(#${p}-stomach)" stroke="#BE123C" stroke-width="2"/>
                      <circle cx="85" cy="80" r="22" fill="#FDA4AF" opacity="0.4"/>
                      <text x="85" y="83" font-size="7.5" font-weight="bold" fill="#881337" text-anchor="middle">Fundus</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 105 30 L 105 50 Q 60 55 55 90 Q 50 135 110 135 Q 165 135 175 105 Q 180 80 145 75 L 145 30 Z" fill="url(#${p}-stomach)" opacity="0.6"/>
                      <!-- Calibrating Bougie Tube -->
                      <path d="M 125 25 Q 125 80 145 105" stroke="#3B82F6" stroke-width="12" stroke-linecap="round" fill="none"/>
                      <text x="145" y="60" font-size="7.5" font-weight="bold" fill="#1D4ED8">36-Fr Bougie</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 105 30 L 105 50 Q 60 55 55 90 Q 50 135 110 135 Q 165 135 175 105 Q 180 80 145 75 L 145 30 Z" fill="url(#${p}-stomach)" opacity="0.4"/>
                      <!-- Staple Line Cut -->
                      <line x1="120" y1="50" x2="140" y2="125" stroke="#EF4444" stroke-width="3" stroke-dasharray="4 2"/>
                      <!-- Resected Fundus Specimen Separating -->
                      <path d="M 60 55 Q 50 90 60 120" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 3" fill="none"/>
                      <text x="75" y="90" font-size="7.5" font-weight="bold" fill="#991B1B">Resected 80%</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Banana-shaped narrow stomach sleeve -->
                      <path d="M 115 30 L 115 50 Q 120 85 140 125 Q 165 125 165 105 Q 165 80 135 75 L 135 30 Z" fill="url(#${p}-stomach)" stroke="#BE123C" stroke-width="2"/>
                      <!-- Titanium Double Staple Line -->
                      <path d="M 115 50 Q 120 85 140 125" stroke="url(#${p}-titanium)" stroke-width="4" fill="none"/>
                      <text x="145" y="85" font-size="7.5" font-weight="bold" fill="#BE123C" text-anchor="middle">100ml Sleeve</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Full Stomach Silhouette -->
                      <path d="M 105 30 L 105 50 Q 60 55 55 90 Q 50 135 110 135 Q 165 135 175 105 Q 180 80 145 75 L 145 30 Z" fill="url(#${p}-stomach)" stroke="#BE123C" stroke-width="2"/>
                      <circle cx="85" cy="80" r="22" fill="#FDA4AF" opacity="0.4"/>
                      <text x="85" y="83" font-size="7.5" font-weight="bold" fill="#881337" text-anchor="middle">Fundus</text>
                    </g>
                    
      
    `;
  }
}

function renderIvfCycle(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Ovary Outline -->
                      <ellipse cx="120" cy="80" rx="60" ry="40" fill="#FCE7F3" stroke="#F43F5E" stroke-width="2"/>
                      <!-- Maturing Antral Follicles (18-20mm) -->
                      <circle cx="90" cy="70" r="14" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
                      <circle cx="90" cy="70" r="4" fill="#F8FAFC"/>
                      <circle cx="140" cy="65" r="16" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
                      <circle cx="140" cy="65" r="5" fill="#F8FAFC"/>
                      <circle cx="125" cy="95" r="15" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
                      <circle cx="125" cy="95" r="4" fill="#F8FAFC"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <ellipse cx="105" cy="85" rx="55" ry="38" fill="#FCE7F3" opacity="0.6"/>
                      <circle cx="125" cy="80" r="18" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                      <!-- Oocyte with Corona Radiata -->
                      <circle cx="125" cy="80" r="7" fill="#F8FAFC" stroke="#E2E8F0"/>
                      <!-- 17-Gauge Aspiration Needle -->
                      <line x1="210" y1="30" x2="128" y2="78" stroke="url(#${p}-titanium)" stroke-width="3"/>
                      <polygon points="125,78 135,74 133,83" fill="#64748B"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Mature Oocyte with Zona Pellucida -->
                      <circle cx="130" cy="80" r="38" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
                      <circle cx="130" cy="80" r="28" fill="#FDE68A"/>
                      <!-- Holding Pipette on Right -->
                      <rect x="175" y="68" width="50" height="24" fill="#94A3B8" opacity="0.6"/>
                      <!-- Micro-Injection Pipette piercing Zona -->
                      <line x1="30" y1="80" x2="125" y2="80" stroke="url(#${p}-titanium)" stroke-width="2.5"/>
                      <polygon points="125,80 115,76 115,84" fill="#38BDF8"/>
                      <!-- Single Immobilized Spermatozoon -->
                      <circle cx="120" cy="80" r="2" fill="#0284C7"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Uterine Cavity Endometrium -->
                      <path d="M 40 40 Q 120 20 200 40 L 190 120 Q 120 135 50 120 Z" fill="#FFE4E6" stroke="#FB7185" stroke-width="2"/>
                      <!-- Soft Transfer Catheter -->
                      <path d="M 30 110 Q 80 90 120 75" stroke="#38BDF8" stroke-width="3.5" fill="none"/>
                      <!-- Day 5 Blastocyst (ICM and Trophectoderm) -->
                      <circle cx="135" cy="70" r="14" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/>
                      <circle cx="132" cy="68" r="5" fill="#E11D48"/>
                      <text x="135" y="98" font-size="7.5" font-weight="bold" fill="#0F2340" text-anchor="middle">Day-5 Blastocyst</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Ovary Outline -->
                      <ellipse cx="120" cy="80" rx="60" ry="40" fill="#FCE7F3" stroke="#F43F5E" stroke-width="2"/>
                      <!-- Maturing Antral Follicles (18-20mm) -->
                      <circle cx="90" cy="70" r="14" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
                      <circle cx="90" cy="70" r="4" fill="#F8FAFC"/>
                      <circle cx="140" cy="65" r="16" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
                      <circle cx="140" cy="65" r="5" fill="#F8FAFC"/>
                      <circle cx="125" cy="95" r="15" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
                      <circle cx="125" cy="95" r="4" fill="#F8FAFC"/>
                    </g>
                    
      
    `;
  }
}

function renderBoneMarrowTransplant(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Bone Cortical Shaft & Marrow Cavity -->
                      <rect x="40" y="45" width="160" height="70" rx="8" fill="url(#${p}-bone)" stroke="#CBD5E1"/>
                      <rect x="50" y="55" width="140" height="50" rx="6" fill="#881337" opacity="0.6"/>
                      <!-- Chemotherapy Eradication Particles -->
                      <circle cx="80" cy="80" r="4" fill="#38BDF8"/>
                      <circle cx="110" cy="72" r="4" fill="#38BDF8"/>
                      <circle cx="140" cy="85" r="4" fill="#38BDF8"/>
                      <circle cx="165" cy="75" r="4" fill="#38BDF8"/>
                      <text x="120" y="35" font-size="7.5" font-weight="bold" fill="#0284C7" text-anchor="middle">Marrow Clearance</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Continuous Flow Centrifuge -->
                      <circle cx="120" cy="80" r="38" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
                      <!-- Stratified Buffy Coat Layer -->
                      <circle cx="120" cy="80" r="28" fill="#E2E8F0" opacity="0.8"/>
                      <circle cx="120" cy="80" r="16" fill="#EF4444"/>
                      <!-- CD34+ Stem Cells Collected -->
                      <circle cx="112" cy="75" r="3.5" fill="#10B981"/>
                      <circle cx="128" cy="82" r="3.5" fill="#10B981"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Central Venous Line (Hickman / PICC) -->
                      <path d="M 30 40 Q 90 60 120 80" stroke="#38BDF8" stroke-width="4" fill="none"/>
                      <path d="M 120 80 Q 150 95 210 100" stroke="url(#${p}-artery-wall)" stroke-width="12" fill="none"/>
                      <!-- Inflowing Golden Stem Cells -->
                      <circle cx="95" cy="65" r="4" fill="#FDE047"/>
                      <circle cx="115" cy="77" r="4" fill="#FDE047"/>
                      <circle cx="145" cy="90" r="4" fill="#FDE047"/>
                      <circle cx="175" cy="97" r="4" fill="#FDE047"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <rect x="40" y="45" width="160" height="70" rx="8" fill="url(#${p}-bone)"/>
                      <rect x="50" y="55" width="140" height="50" rx="6" fill="#881337"/>
                      <!-- Newly Produced Healthy Blood Cells -->
                      <ellipse cx="80" cy="75" rx="6" ry="4" fill="url(#${p}-rbc)"/>
                      <ellipse cx="140" cy="72" rx="6" ry="4" fill="url(#${p}-rbc)"/>
                      <circle cx="105" cy="85" r="5" fill="#67E8F9"/>
                      <circle cx="160" cy="85" r="3" fill="#FDE047"/>
                      <text x="120" y="35" font-size="8" font-weight="bold" fill="#15803D" text-anchor="middle">Engraftment Confirmed</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Bone Cortical Shaft & Marrow Cavity -->
                      <rect x="40" y="45" width="160" height="70" rx="8" fill="url(#${p}-bone)" stroke="#CBD5E1"/>
                      <rect x="50" y="55" width="140" height="50" rx="6" fill="#881337" opacity="0.6"/>
                      <!-- Chemotherapy Eradication Particles -->
                      <circle cx="80" cy="80" r="4" fill="#38BDF8"/>
                      <circle cx="110" cy="72" r="4" fill="#38BDF8"/>
                      <circle cx="140" cy="85" r="4" fill="#38BDF8"/>
                      <circle cx="165" cy="75" r="4" fill="#38BDF8"/>
                      <text x="120" y="35" font-size="7.5" font-weight="bold" fill="#0284C7" text-anchor="middle">Marrow Clearance</text>
                    </g>
                    
      
    `;
  }
}

function renderKidneyTransplant(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Pelvic Bone & Iliac Vessels -->
                      <path d="M 40 40 Q 70 90 60 135 L 25 135" stroke="url(#${p}-bone)" stroke-width="16" fill="none"/>
                      <path d="M 100 35 L 100 135" stroke="#1D4ED8" stroke-width="8"/>
                      <path d="M 120 35 L 120 135" stroke="#DC2626" stroke-width="8"/>
                      <text x="165" y="85" font-size="7.5" font-weight="bold" fill="#475569" text-anchor="middle">Retroperitoneal Bed</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Recipient External Iliac Vein -->
                      <path d="M 75 35 L 75 135" stroke="#1D4ED8" stroke-width="10"/>
                      <!-- Donor Kidney Silhouette -->
                      <path d="M 140 50 C 185 50 185 110 140 110 C 120 110 120 50 140 50 Z" fill="url(#${p}-kidney)"/>
                      <!-- End-to-Side Venous Suture Line -->
                      <path d="M 125 72 L 75 72" stroke="#3B82F6" stroke-width="6"/>
                      <circle cx="75" cy="72" r="3.5" fill="#FFFFFF"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 70 35 L 70 135" stroke="#1D4ED8" stroke-width="8"/>
                      <path d="M 90 35 L 90 135" stroke="#DC2626" stroke-width="8"/>
                      <path d="M 150 50 C 195 50 195 110 150 110 C 130 110 130 50 150 50 Z" fill="url(#${p}-kidney)"/>
                      <!-- Arterial Anastomosis with Vascular Clamps -->
                      <path d="M 135 85 L 90 85" stroke="#EF4444" stroke-width="5"/>
                      <rect x="85" y="78" width="10" height="14" fill="#94A3B8"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Bright Pink Well-Perfused Kidney -->
                      <path d="M 140 45 C 190 45 190 110 140 110 C 120 110 120 45 140 45 Z" fill="#DC2626"/>
                      <!-- Bladder Dome on bottom left -->
                      <ellipse cx="65" cy="115" rx="35" ry="25" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
                      <!-- Donor Ureter tunneling into Bladder -->
                      <path d="M 130 85 Q 95 95 75 105" stroke="#FACC15" stroke-width="4.5" fill="none"/>
                      <circle cx="75" cy="105" r="3.5" fill="#10B981"/>
                      <text x="65" y="118" font-size="7" font-weight="bold" fill="#B45309" text-anchor="middle">Urine Flow</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Pelvic Bone & Iliac Vessels -->
                      <path d="M 40 40 Q 70 90 60 135 L 25 135" stroke="url(#${p}-bone)" stroke-width="16" fill="none"/>
                      <path d="M 100 35 L 100 135" stroke="#1D4ED8" stroke-width="8"/>
                      <path d="M 120 35 L 120 135" stroke="#DC2626" stroke-width="8"/>
                      <text x="165" y="85" font-size="7.5" font-weight="bold" fill="#475569" text-anchor="middle">Retroperitoneal Bed</text>
                    </g>
                    
      
    `;
  }
}

function renderLiverTransplant(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Shrunken Nodular Cirrhotic Liver -->
                      <path d="M 60 45 C 90 35 155 40 185 65 C 190 95 160 115 110 115 C 70 115 50 85 60 45 Z" fill="#78350F" stroke="#451A03" stroke-width="2"/>
                      <!-- Fibrotic Regenerative Nodules -->
                      <circle cx="85" cy="65" r="5" fill="#92400E"/>
                      <circle cx="115" cy="60" r="6" fill="#92400E"/>
                      <circle cx="150" cy="75" r="6" fill="#92400E"/>
                      <circle cx="105" cy="88" r="7" fill="#92400E"/>
                      <!-- Excision Cut Plane -->
                      <line x1="45" y1="35" x2="195" y2="125" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="4 3"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Preserved Recipient IVC -->
                      <path d="M 120 25 L 120 135" stroke="#1D4ED8" stroke-width="14"/>
                      <!-- Donor Graft Hepatic Veins -->
                      <path d="M 75 75 Q 100 80 120 80" stroke="#3B82F6" stroke-width="8" fill="none"/>
                      <circle cx="120" cy="80" r="4.5" fill="#FFFFFF"/>
                      <text x="60" y="65" font-size="7.5" font-weight="bold" fill="#1E3A8A">Graft IVC</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Healthy Donor Liver Graft -->
                      <path d="M 65 45 C 95 30 160 35 185 65 C 195 95 165 115 110 115 C 65 115 45 80 65 45 Z" fill="url(#${p}-liver)"/>
                      <!-- Portal Vein (Wide Blue) -->
                      <path d="M 110 110 L 110 135" stroke="#2563EB" stroke-width="8"/>
                      <!-- Hepatic Artery (Red Microvascular) -->
                      <path d="M 125 110 L 125 135" stroke="#EF4444" stroke-width="4"/>
                      <text x="145" y="130" font-size="7" font-weight="bold" fill="#DC2626">Dual Inflow</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 65 45 C 95 30 160 35 185 65 C 195 95 165 115 110 115 C 65 115 45 80 65 45 Z" fill="#DC2626"/>
                      <!-- Common Bile Duct with Golden-Green Bile Flow -->
                      <path d="M 120 110 L 120 138" stroke="url(#${p}-gallbladder)" stroke-width="5"/>
                      <circle cx="120" cy="122" r="3" fill="#FFFFFF"/>
                      <!-- Golden Bile Droplet -->
                      <circle cx="120" cy="142" r="4" fill="#FACC15"/>
                      <text x="120" y="75" font-size="8" font-weight="bold" fill="#FEF08A" text-anchor="middle">Vibrant Reperfusion</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Shrunken Nodular Cirrhotic Liver -->
                      <path d="M 60 45 C 90 35 155 40 185 65 C 190 95 160 115 110 115 C 70 115 50 85 60 45 Z" fill="#78350F" stroke="#451A03" stroke-width="2"/>
                      <!-- Fibrotic Regenerative Nodules -->
                      <circle cx="85" cy="65" r="5" fill="#92400E"/>
                      <circle cx="115" cy="60" r="6" fill="#92400E"/>
                      <circle cx="150" cy="75" r="6" fill="#92400E"/>
                      <circle cx="105" cy="88" r="7" fill="#92400E"/>
                      <!-- Excision Cut Plane -->
                      <line x1="45" y1="35" x2="195" y2="125" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="4 3"/>
                    </g>
                    
      
    `;
  }
}

function renderDentalAllOn4(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Edentulous Jaw Ridge Curve -->
                      <path d="M 40 100 Q 120 40 200 100 L 190 125 Q 120 70 50 125 Z" fill="url(#${p}-bone)" stroke="#CBD5E1"/>
                      <!-- Inferior Alveolar Nerve Safety Zone -->
                      <path d="M 45 115 Q 120 60 195 115" stroke="#EAB308" stroke-width="2.5" stroke-dasharray="4 2" fill="none"/>
                      <!-- Virtual Planned Fixture Trajectories -->
                      <line x1="90" y1="58" x2="90" y2="88" stroke="#0284C7" stroke-width="2"/>
                      <line x1="150" y1="58" x2="150" y2="88" stroke="#0284C7" stroke-width="2"/>
                      <line x1="65" y1="88" x2="52" y2="114" stroke="#0284C7" stroke-width="2"/>
                      <line x1="175" y1="88" x2="188" y2="114" stroke="#0284C7" stroke-width="2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 40 100 Q 120 40 200 100 L 190 125 Q 120 70 50 125 Z" fill="url(#${p}-bone)"/>
                      <!-- Two Vertical Anterior Implants -->
                      <rect x="98" y="55" width="8" height="26" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <rect x="134" y="55" width="8" height="26" fill="url(#${p}-titanium)" stroke="#0F172A"/>
                      <!-- Two 45-degree Tilted Posterior Implants -->
                      <rect x="62" y="70" width="8" height="28" fill="url(#${p}-titanium)" stroke="#0F172A" transform="rotate(-35 62 70)"/>
                      <rect x="170" y="70" width="8" height="28" fill="url(#${p}-titanium)" stroke="#0F172A" transform="rotate(35 170 70)"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 40 100 Q 120 40 200 100 L 190 125 Q 120 70 50 125 Z" fill="url(#${p}-bone)"/>
                      <!-- Angled Abutment Collars Correcting Tilt -->
                      <polygon points="56,76 66,76 63,64 59,64" fill="url(#${p}-titanium)"/>
                      <polygon points="98,55 106,55 104,45 100,45" fill="url(#${p}-titanium)"/>
                      <polygon points="134,55 142,55 140,45 136,45" fill="url(#${p}-titanium)"/>
                      <polygon points="174,76 184,76 181,64 177,64" fill="url(#${p}-titanium)"/>
                      <!-- Parallel Path Line -->
                      <line x1="50" y1="45" x2="190" y2="45" stroke="#22C55E" stroke-dasharray="4 2" stroke-width="1.5"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Beautiful Full Dentition Arch -->
                      <path d="M 45 75 Q 120 35 195 75 L 190 55 Q 120 20 50 55 Z" fill="url(#${p}-dental-zirconia)" stroke="#CBD5E1" stroke-width="1.5"/>
                      <!-- Individual Tooth Crowns Highlighted -->
                      <path d="M 112 30 L 112 55 M 128 30 L 128 55 M 96 36 L 96 60 M 144 36 L 144 60" stroke="#94A3B8" stroke-width="1"/>
                      <!-- Screw Retention Holes -->
                      <circle cx="62" cy="65" r="2" fill="#0F172A"/>
                      <circle cx="102" cy="48" r="2" fill="#0F172A"/>
                      <circle cx="138" cy="48" r="2" fill="#0F172A"/>
                      <circle cx="178" cy="65" r="2" fill="#0F172A"/>
                      <text x="120" y="85" font-size="8" font-weight="bold" fill="#15803D" text-anchor="middle">Fixed Same-Day Smile</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Edentulous Jaw Ridge Curve -->
                      <path d="M 40 100 Q 120 40 200 100 L 190 125 Q 120 70 50 125 Z" fill="url(#${p}-bone)" stroke="#CBD5E1"/>
                      <!-- Inferior Alveolar Nerve Safety Zone -->
                      <path d="M 45 115 Q 120 60 195 115" stroke="#EAB308" stroke-width="2.5" stroke-dasharray="4 2" fill="none"/>
                      <!-- Virtual Planned Fixture Trajectories -->
                      <line x1="90" y1="58" x2="90" y2="88" stroke="#0284C7" stroke-width="2"/>
                      <line x1="150" y1="58" x2="150" y2="88" stroke="#0284C7" stroke-width="2"/>
                      <line x1="65" y1="88" x2="52" y2="114" stroke="#0284C7" stroke-width="2"/>
                      <line x1="175" y1="88" x2="188" y2="114" stroke="#0284C7" stroke-width="2"/>
                    </g>
                    
      
    `;
  }
}

function renderAyushPanchakarma(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Droni Healing Bed -->
                      <rect x="40" y="80" width="160" height="25" rx="4" fill="#78350F" stroke="#451A03"/>
                      <!-- Reclined Figure under Warm Medicated Oil -->
                      <ellipse cx="120" cy="74" rx="45" ry="12" fill="url(#${p}-skin)"/>
                      <!-- Golden Ayurvedic Herbal Oil Drops -->
                      <circle cx="95" cy="50" r="4" fill="url(#${p}-ayush-gold)"/>
                      <circle cx="120" cy="42" r="5" fill="url(#${p}-ayush-gold)"/>
                      <circle cx="145" cy="52" r="4" fill="url(#${p}-ayush-gold)"/>
                      <!-- Aromatic Herbal Steam Vapours -->
                      <path d="M 80 35 Q 90 20 85 10 M 120 30 Q 130 15 125 5 M 160 35 Q 170 20 165 10" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" fill="none"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Digestive Tract Core -->
                      <path d="M 120 30 L 120 60 Q 95 65 90 85 Q 90 110 120 115 Q 150 110 150 85 Q 145 65 120 60 Z" fill="#FED7AA" stroke="#FB923C" stroke-width="2"/>
                      <!-- Ama Endotoxins Dislodging & Evacuating -->
                      <circle cx="108" cy="85" r="4" fill="#92400E"/>
                      <circle cx="132" cy="85" r="4" fill="#92400E"/>
                      <circle cx="120" cy="98" r="4.5" fill="#92400E"/>
                      <path d="M 120 115 L 120 135" stroke="#16A34A" stroke-width="3" marker-end="url(#${p}-arrow)"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Colon / Large Intestine Outline -->
                      <path d="M 70 120 L 70 60 Q 120 40 170 60 L 170 120" stroke="#FDBA74" stroke-width="18" stroke-linecap="round" fill="none"/>
                      <!-- Nourishing Herbal Oil Infusion (Vata pacification) -->
                      <path d="M 70 120 L 70 60 Q 120 40 170 60 L 170 120" stroke="url(#${p}-ayush-gold)" stroke-width="8" stroke-dasharray="8 4" stroke-linecap="round" fill="none"/>
                      <text x="120" y="75" font-size="8" font-weight="bold" fill="#78350F" text-anchor="middle">Vata Balancing</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Sacred Clay Bowl of Nourishing Peya (Rice Broth) -->
                      <ellipse cx="120" cy="90" rx="45" ry="18" fill="#FDE68A" stroke="#B45309" stroke-width="2"/>
                      <path d="M 75 90 Q 120 125 165 90 Z" fill="#92400E"/>
                      <!-- Kindle Digestive Fire (Agni Flame) -->
                      <path d="M 120 45 Q 110 65 115 75 Q 120 80 125 75 Q 130 65 120 45 Z" fill="#EA580C"/>
                      <circle cx="120" cy="70" r="4" fill="#FDE047"/>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Droni Healing Bed -->
                      <rect x="40" y="80" width="160" height="25" rx="4" fill="#78350F" stroke="#451A03"/>
                      <!-- Reclined Figure under Warm Medicated Oil -->
                      <ellipse cx="120" cy="74" rx="45" ry="12" fill="url(#${p}-skin)"/>
                      <!-- Golden Ayurvedic Herbal Oil Drops -->
                      <circle cx="95" cy="50" r="4" fill="url(#${p}-ayush-gold)"/>
                      <circle cx="120" cy="42" r="5" fill="url(#${p}-ayush-gold)"/>
                      <circle cx="145" cy="52" r="4" fill="url(#${p}-ayush-gold)"/>
                      <!-- Aromatic Herbal Steam Vapours -->
                      <path d="M 80 35 Q 90 20 85 10 M 120 30 Q 130 15 125 5 M 160 35 Q 170 20 165 10" stroke="#E2E8F0" stroke-width="2" stroke-linecap="round" fill="none"/>
                    </g>
                    
      
    `;
  }
}

function renderGeneralSurgery(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Abdominal Wall Dome under Pneumoperitoneum -->
                      <path d="M 30 115 Q 120 40 210 115" stroke="#FDBA74" stroke-width="16" fill="none"/>
                      <!-- 4 Surgical Trocars inserted -->
                      <rect x="75" y="60" width="6" height="28" fill="url(#${p}-titanium)" transform="rotate(25 75 60)"/>
                      <rect x="117" y="45" width="6" height="32" fill="url(#${p}-titanium)"/>
                      <rect x="155" y="60" width="6" height="28" fill="url(#${p}-titanium)" transform="rotate(-25 155 60)"/>
                      <rect x="180" y="80" width="6" height="24" fill="url(#${p}-titanium)" transform="rotate(-40 180 80)"/>
                      <text x="120" y="32" font-size="7.5" font-weight="bold" fill="#0284C7" text-anchor="middle">14 mmHg CO₂</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Gallbladder infundibulum elevated -->
                      <path d="M 90 40 C 130 35 150 70 135 95 C 120 95 105 85 90 40 Z" fill="url(#${p}-gallbladder)"/>
                      <!-- Cystic Duct isolated -->
                      <path d="M 130 95 L 155 115" stroke="#059669" stroke-width="5"/>
                      <!-- Cystic Artery isolated -->
                      <path d="M 120 85 L 140 100" stroke="#EF4444" stroke-width="3"/>
                      <!-- Window of clear space between -->
                      <circle cx="132" cy="100" r="5" fill="#FFFFFF" opacity="0.8"/>
                      <text x="70" y="85" font-size="7" font-weight="bold" fill="#064E3B">Critical View</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <path d="M 90 40 C 130 35 150 70 135 95 C 120 95 105 85 90 40 Z" fill="url(#${p}-gallbladder)" opacity="0.6"/>
                      <path d="M 130 95 L 160 120" stroke="#059669" stroke-width="6"/>
                      <!-- Titanium Hem-o-lok Clips (2 proximal, 1 distal) -->
                      <rect x="140" y="98" width="6" height="8" fill="url(#${p}-titanium)" transform="rotate(-45 140 98)"/>
                      <rect x="148" y="106" width="6" height="8" fill="url(#${p}-titanium)" transform="rotate(-45 148 106)"/>
                      <rect x="132" y="90" width="6" height="8" fill="url(#${p}-titanium)" transform="rotate(-45 132 90)"/>
                      <!-- Cut division line -->
                      <line x1="135" y1="102" x2="145" y2="92" stroke="#EF4444" stroke-width="2"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Umbilical Port Ring -->
                      <ellipse cx="120" cy="55" rx="35" ry="16" fill="none" stroke="#FDBA74" stroke-width="6"/>
                      <!-- Sterile Extraction Pouch (Endobag) -->
                      <path d="M 95 60 C 85 105 155 105 145 60 Z" fill="#BAE6FD" opacity="0.75" stroke="#0284C7" stroke-width="2"/>
                      <!-- Gallbladder Safely Encapsulated Inside -->
                      <ellipse cx="120" cy="80" rx="16" ry="12" fill="url(#${p}-gallbladder)"/>
                      <text x="120" y="125" font-size="7.5" font-weight="bold" fill="#0284C7" text-anchor="middle">Spill-Free Removal</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Abdominal Wall Dome under Pneumoperitoneum -->
                      <path d="M 30 115 Q 120 40 210 115" stroke="#FDBA74" stroke-width="16" fill="none"/>
                      <!-- 4 Surgical Trocars inserted -->
                      <rect x="75" y="60" width="6" height="28" fill="url(#${p}-titanium)" transform="rotate(25 75 60)"/>
                      <rect x="117" y="45" width="6" height="32" fill="url(#${p}-titanium)"/>
                      <rect x="155" y="60" width="6" height="28" fill="url(#${p}-titanium)" transform="rotate(-25 155 60)"/>
                      <rect x="180" y="80" width="6" height="24" fill="url(#${p}-titanium)" transform="rotate(-40 180 80)"/>
                      <text x="120" y="32" font-size="7.5" font-weight="bold" fill="#0284C7" text-anchor="middle">14 mmHg CO₂</text>
                    </g>
                    
      
    `;
  }
}

function renderCosmeticSurgery(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Nasal Base & Nostril Anatomy -->
                      <path d="M 60 95 C 75 75 95 65 120 65 C 145 65 165 75 180 95 C 160 115 80 115 60 95 Z" fill="url(#${p}-skin)"/>
                      <!-- Bilateral Nostrils -->
                      <ellipse cx="90" cy="90" rx="14" ry="8" fill="#451A03" transform="rotate(-25 90 90)"/>
                      <ellipse cx="150" cy="90" rx="14" ry="8" fill="#451A03" transform="rotate(25 150 90)"/>
                      <!-- Precise Stair-Step Inverted-V Incision -->
                      <path d="M 112 95 L 116 88 L 120 92 L 124 88 L 128 95" stroke="#EF4444" stroke-width="2" fill="none"/>
                      <text x="120" y="52" font-size="7.5" font-weight="bold" fill="#0F2340" text-anchor="middle">Inverted-V Cut</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '2') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Lateral Profile of Nose -->
                      <path d="M 50 120 L 95 90 L 140 45 Q 165 60 160 85 L 180 100 L 175 120 Z" fill="url(#${p}-skin)"/>
                      <!-- Dorsal Bony / Cartilaginous Hump being sculpted -->
                      <path d="M 115 70 Q 140 50 150 75" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="3 2" fill="none"/>
                      <!-- Piezo Ultrasonic Sculpting Tip -->
                      <rect x="130" y="30" width="8" height="24" fill="url(#${p}-titanium)" transform="rotate(45 130 30)"/>
                      <circle cx="145" cy="50" r="4" fill="#38BDF8" opacity="0.6"/>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '3') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Nasal Cartilage Framework -->
                      <path d="M 120 40 L 120 115" stroke="url(#${p}-cartilage)" stroke-width="12" fill="none"/>
                      <!-- Bilateral Spreader Grafts for Airway Valve -->
                      <rect x="100" y="60" width="8" height="32" fill="#38BDF8" rx="2"/>
                      <rect x="132" y="60" width="8" height="32" fill="#38BDF8" rx="2"/>
                      <!-- Columellar Strut at Tip -->
                      <rect x="114" y="95" width="12" height="24" fill="#0284C7" rx="2"/>
                      <text x="120" y="30" font-size="7.5" font-weight="bold" fill="#0369A1" text-anchor="middle">Structural Cartilage Support</text>
                    </g>
                    
      
    `;
  }
  else if (stepNumber === '4') {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Healed Symmetrical Nose Frontal View -->
                      <path d="M 85 30 L 105 85 Q 120 95 135 85 L 155 30" stroke="#FDBA74" stroke-width="3" fill="none"/>
                      <ellipse cx="120" cy="90" rx="12" ry="8" fill="#FED7AA"/>
                      <!-- Rigid Protective Thermoplastic Splint Cast -->
                      <polygon points="95,40 145,40 140,80 100,80" fill="url(#${p}-titanium)" opacity="0.85" stroke="#475569" stroke-width="2"/>
                      <text x="120" y="62" font-size="7.5" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Cast Splint</text>
                    </g>
                    
      
    `;
  }
  else {
    return `
      
      
                    <g filter="url(#${p}-shadow)">
                      <!-- Nasal Base & Nostril Anatomy -->
                      <path d="M 60 95 C 75 75 95 65 120 65 C 145 65 165 75 180 95 C 160 115 80 115 60 95 Z" fill="url(#${p}-skin)"/>
                      <!-- Bilateral Nostrils -->
                      <ellipse cx="90" cy="90" rx="14" ry="8" fill="#451A03" transform="rotate(-25 90 90)"/>
                      <ellipse cx="150" cy="90" rx="14" ry="8" fill="#451A03" transform="rotate(25 150 90)"/>
                      <!-- Precise Stair-Step Inverted-V Incision -->
                      <path d="M 112 95 L 116 88 L 120 92 L 124 88 L 128 95" stroke="#EF4444" stroke-width="2" fill="none"/>
                      <text x="120" y="52" font-size="7.5" font-weight="bold" fill="#0F2340" text-anchor="middle">Inverted-V Cut</text>
                    </g>
                    
      
    `;
  }
}



function renderHeartAttackAction(p: string, stepNumber: string): string {
  if (stepNumber === '1') {
    // Stop and rest - Sit down, do not exert yourself
    return `
      <!-- Ambient Calm Glow -->
      <radialGradient id="${p}-rest-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </radialGradient>
      <ellipse cx="120" cy="80" rx="95" ry="65" fill="url(#${p}-rest-glow)"/>

      <!-- Armchair Outline -->
      <path d="M 60 115 L 75 75 C 78 68, 86 64, 94 66 L 146 66 C 154 64, 162 68, 165 75 L 180 115" stroke="#94A3B8" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M 50 100 L 190 100" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
      <rect x="70" y="85" width="100" height="35" rx="6" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>

      <!-- Resting Human Figure (Calm posture) -->
      <circle cx="120" cy="42" r="14" fill="#FDBA74" stroke="#EA580C" stroke-width="1.5"/>
      <path d="M 120 56 L 120 88 M 120 68 L 100 80 M 120 68 L 140 80 M 120 88 L 104 112 M 120 88 L 136 112" stroke="#0F2340" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Heart with Relaxing Waves -->
      <g transform="translate(108, 62) scale(0.65)" filter="drop-shadow(0 2px 4px rgba(225,29,72,0.3))">
        <path d="M 12 21.35 l -1.45 -1.32 C 5.4 15.36 2 12.28 2 8.5 C 2 5.42 4.42 3 7.5 3 c 1.74 0 3.41 0.81 4.5 2.09 C 13.09 3.81 14.76 3 16.5 3 C 19.58 3 22 5.42 22 8.5 c 0 3.78 -3.4 6.86 -8.55 11.54 L 12 21.35 z" fill="#EF4444"/>
      </g>

      <!-- Calming Heart Rate Baseline (ECG stabilizing) -->
      <path d="M 30 135 L 75 135 L 85 135 L 90 120 L 95 145 L 100 135 L 140 135 L 145 125 L 150 142 L 155 135 L 210 135" stroke="#059669" stroke-width="2.5" fill="none" stroke-linecap="round"/>

      <!-- Rest Badge -->
      <rect x="80" y="14" width="80" height="18" rx="9" fill="#E0F2FE" stroke="#38BDF8" stroke-width="1"/>
      <text x="120" y="26" text-anchor="middle" font-size="9" font-weight="700" fill="#0369A1">ZERO EXERTION</text>
    `;
  }
  else if (stepNumber === '2') {
    // Call for help - Dial 108 or 112
    return `
      <!-- Emergency Radial Pulsing Signal -->
      <radialGradient id="${p}-alert-pulse" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FEE2E2" stop-opacity="0.9"/>
        <stop offset="60%" stop-color="#FEF2F2" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </radialGradient>
      <ellipse cx="120" cy="80" rx="95" ry="65" fill="url(#${p}-alert-pulse)"/>

      <!-- Radio / Cellular Transmission Arcs -->
      <circle cx="120" cy="75" r="45" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="6 4" fill="none" opacity="0.6"/>
      <circle cx="120" cy="75" r="60" stroke="#EF4444" stroke-width="1.2" stroke-dasharray="4 4" fill="none" opacity="0.4"/>

      <!-- Smartphone Device -->
      <g filter="drop-shadow(0 6px 12px rgba(15,35,64,0.25))">
        <rect x="85" y="25" width="70" height="110" rx="12" fill="#0F2340" stroke="#334155" stroke-width="2.5"/>
        <rect x="90" y="36" width="60" height="85" rx="6" fill="#1E293B"/>
        <!-- Screen Speaker & Home Bar -->
        <line x1="110" y1="31" x2="130" y2="31" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
        <line x1="112" y1="126" x2="128" y2="126" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>

        <!-- Screen Content: 108 / 112 Emergency Call -->
        <rect x="94" y="44" width="52" height="30" rx="4" fill="#B91C1C"/>
        <text x="120" y="58" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF" letter-spacing="1">108</text>
        <text x="120" y="69" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FECDD3">EMERGENCY</text>

        <!-- Green Call Button -->
        <circle cx="120" cy="98" r="14" fill="#10B981" stroke="#059669" stroke-width="1.5"/>
        <path d="M 115 94 C 115 94, 117 92, 119 94 L 121 96 C 122 97, 122 98, 121 99 L 120 100 C 122 103, 124 104, 126 104 L 127 103 C 128 102, 129 102, 130 103 L 132 105 C 134 107, 132 109, 132 109 C 130 111, 126 110, 121 106 C 116 102, 114 97, 115 94 Z" fill="#FFFFFF"/>
      </g>
    `;
  }
  else if (stepNumber === '3') {
    // Do not drive yourself - Wait for an ambulance
    return `
      <!-- Street / Road Perspective -->
      <path d="M 20 135 L 220 135" stroke="#64748B" stroke-width="3"/>
      <path d="M 40 148 L 200 148" stroke="#CBD5E1" stroke-dasharray="10 8" stroke-width="2"/>

      <!-- Ambulance Body -->
      <g filter="drop-shadow(0 6px 12px rgba(15,35,64,0.2))">
        <!-- Main Cabin -->
        <path d="M 50 115 L 50 55 C 50 50, 54 46, 60 46 L 140 46 L 165 70 L 185 75 C 188 76, 190 79, 190 82 L 190 115 Z" fill="#FFFFFF" stroke="#0F2340" stroke-width="2"/>
        
        <!-- Red Cross & Emergency Stripe -->
        <rect x="50" y="82" width="140" height="12" fill="#DC2626"/>
        <rect x="90" y="58" width="22" height="6" fill="#DC2626"/>
        <rect x="98" y="50" width="6" height="22" fill="#DC2626"/>

        <!-- Cabin Window -->
        <path d="M 144 52 L 160 52 L 160 70 L 144 70 Z" fill="#38BDF8" stroke="#0F2340" stroke-width="1.5"/>

        <!-- Wheels -->
        <circle cx="80" cy="118" r="14" fill="#1E293B" stroke="#475569" stroke-width="3"/>
        <circle cx="80" cy="118" r="5" fill="#E2E8F0"/>
        <circle cx="160" cy="118" r="14" fill="#1E293B" stroke="#475569" stroke-width="3"/>
        <circle cx="160" cy="118" r="5" fill="#E2E8F0"/>

        <!-- Flashing Emergency Beacon -->
        <rect x="95" y="38" width="16" height="8" rx="2" fill="#0284C7"/>
        <path d="M 85 34 L 103 40 M 121 34 L 103 40" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- No Personal Driving Warning Badge (No Car Wheel) -->
      <g transform="translate(180, 24)">
        <circle cx="16" cy="16" r="14" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
        <circle cx="16" cy="16" r="8" fill="none" stroke="#DC2626" stroke-width="2"/>
        <line x1="6" y1="26" x2="26" y2="6" stroke="#DC2626" stroke-width="2.5"/>
      </g>
    `;
  }
  else if (stepNumber === '4') {
    // Reach a cath-lab hospital - Fast treatment saves heart muscle
    return `
      <!-- Hospital Building & Cath Lab C-Arm System -->
      <rect x="35" y="35" width="85" height="100" rx="6" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
      <!-- Hospital Windows Grid -->
      <rect x="45" y="48" width="14" height="14" fill="#BAE6FD" rx="2"/>
      <rect x="68" y="48" width="14" height="14" fill="#BAE6FD" rx="2"/>
      <rect x="92" y="48" width="14" height="14" fill="#BAE6FD" rx="2"/>
      <rect x="45" y="70" width="14" height="14" fill="#BAE6FD" rx="2"/>
      <rect x="68" y="70" width="14" height="14" fill="#BAE6FD" rx="2"/>
      <rect x="92" y="70" width="14" height="14" fill="#BAE6FD" rx="2"/>

      <!-- Red Hospital Cross Emblem on Top -->
      <rect x="68" y="22" width="20" height="6" fill="#DC2626" rx="1"/>
      <rect x="75" y="15" width="6" height="20" fill="#DC2626" rx="1"/>

      <!-- C-Arm Fluoroscopy Cath-Lab Symbol on the Right -->
      <g filter="drop-shadow(0 4px 8px rgba(15,35,64,0.15))">
        <!-- C-Arm Arc -->
        <path d="M 180 45 C 145 45, 145 115, 180 115" stroke="#475569" stroke-width="6" fill="none" stroke-linecap="round"/>
        <!-- X-ray emitter & detector heads -->
        <rect x="175" y="38" width="20" height="14" rx="2" fill="#0F2340"/>
        <rect x="175" y="108" width="20" height="14" rx="2" fill="#0F2340"/>
        <!-- Patient Table -->
        <rect x="140" y="80" width="75" height="6" rx="2" fill="#0284C7"/>
      </g>

      <!-- Revascularized Heart with Restored Arterial Flow -->
      <g transform="translate(160, 60) scale(0.65)" filter="drop-shadow(0 2px 4px rgba(16,185,129,0.3))">
        <path d="M 12 21.35 l -1.45 -1.32 C 5.4 15.36 2 12.28 2 8.5 C 2 5.42 4.42 3 7.5 3 c 1.74 0 3.41 0.81 4.5 2.09 C 13.09 3.81 14.76 3 16.5 3 C 19.58 3 22 5.42 22 8.5 c 0 3.78 -3.4 6.86 -8.55 11.54 L 12 21.35 z" fill="#10B981"/>
      </g>

      <!-- Golden Hour Badge -->
      <rect x="135" y="125" width="85" height="18" rx="9" fill="#DCFCE7" stroke="#22C55E" stroke-width="1"/>
      <text x="177" y="137" text-anchor="middle" font-size="8" font-weight="700" fill="#15803D">GOLDEN HOUR PCI</text>
    `;
  }
  return '';
}


export function getMedicalSvg(options: MedicalSvgOptions): string {
  const { key, title = '', stepNumber = '1', statusType = 'info', specialty = 'cardiology' } = options;
  const p = `p-${Math.random().toString(36).substring(2, 7)}`;
  const defs = getCommonDefs(p);

  const k = key.toLowerCase();
  const t = title.toLowerCase();
  let content = '';

  // 1. CARDIOLOGY SUITES
  if (k.includes('heart-attack') || t.includes('suspected heart attack') || t.includes('stop and rest') || t.includes('call for help') || t.includes('do not drive') || t.includes('cath-lab hospital')) {
    content = renderHeartAttackAction(p, stepNumber);
  }
  else   if (k.includes('cabg') || (specialty === 'cardiology' && (k.includes('bypass') || t.includes('bypass') || t.includes('graft')))) {
    content = renderCabgBypass(p, stepNumber);
  }
  else if (k.includes('pci') || k.includes('stent') || k.includes('angioplasty') || (specialty === 'cardiology' && (t.includes('stent') || t.includes('balloon')))) {
    content = renderAngioplastyStenting(p, stepNumber);
  }
  else if (k.includes('valve') || (specialty === 'cardiology' && t.includes('valve'))) {
    content = renderHeartValve(p, stepNumber);
  }
  else if (k.includes('pm') || k.includes('pacemaker') || k.includes('aicd') || (specialty === 'cardiology' && (t.includes('pacemaker') || t.includes('aicd')))) {
    content = renderPacemakerAicd(p, stepNumber);
  }
  else if (specialty === 'cardiology' || k.includes('cad') || k.includes('artery') || k.includes('heart')) {
    content = renderCadAtherosclerosis(p, stepNumber);
  }

  // 2. ONCOLOGY SUITES
  else if (k.includes('car-t') || t.includes('car-t')) {
    content = renderCarTTherapy(p, stepNumber);
  }
  else if (k.includes('radiation') || k.includes('cyberknife') || (specialty === 'oncology' && (t.includes('radiation') || t.includes('cyberknife')))) {
    content = renderRadiationCyberknife(p, stepNumber);
  }
  else if (specialty === 'oncology' || k.includes('cancer') || t.includes('cancer') || t.includes('tumour') || t.includes('chemo') || t.includes('leukaemia')) {
    content = renderCarcinogenesis(p, stepNumber);
  }

  // 3. NEUROLOGY SUITES
  else if (k.includes('parkinson') || (specialty === 'neurology' && (t.includes('parkinson') || k.includes('dbs') || t.includes('dbs')))) {
    content = renderNeuromodulationParkinsons(p, stepNumber);
  }
  else if (specialty === 'neurology' || k.includes('stroke') || k.includes('haemorrhage') || t.includes('stroke') || t.includes('haemorrhage') || t.includes('brain')) {
    content = renderStrokeHaemorrhage(p, stepNumber);
  }

  // 4. ORTHOPEDICS & SPINE SUITES
  else if (k.includes('hip') || (specialty === 'orthopedics' && t.includes('hip'))) {
    content = renderHipComponents(p, stepNumber);
  }
  else if (k.includes('scoliosis') || (specialty === 'spine-surgery' && t.includes('scoliosis'))) {
    content = renderScoliosisDualRod(p, stepNumber);
  }
  else if (specialty === 'spine-surgery' || k.includes('disc') || k.includes('sciatica') || k.includes('spine') || t.includes('disc') || t.includes('spine')) {
    content = renderLumbarDiscHerniation(p, stepNumber);
  }
  else if (specialty === 'orthopedics' || k.includes('knee') || t.includes('knee') || t.includes('joint') || t.includes('shoulder')) {
    content = renderKneeReplacement(p, stepNumber);
  }

  // 5. HAIR TRANSPLANTATION & BARIATRIC SUITES
  else if (specialty === 'hair-transplantation' || k.includes('hair') || t.includes('hair') || t.includes('fue') || t.includes('follic')) {
    content = renderHairTransplantFUE(p, stepNumber);
  }
  else if (specialty === 'weight-loss-surgery' || k.includes('sleeve') || k.includes('bariatric') || t.includes('bariatric') || t.includes('obesity') || t.includes('weight')) {
    content = renderBariatricSleeve(p, stepNumber);
  }

  // 6. IVF, BMT & KIDNEY TRANSPLANT SUITES
  else if (specialty === 'ivf' || k.includes('ivf') || t.includes('fertility') || t.includes('embryo') || t.includes('egg') || t.includes('oocyte')) {
    content = renderIvfCycle(p, stepNumber);
  }
  else if (specialty === 'bone-marrow-transplant' || k.includes('bmt') || t.includes('bone marrow') || t.includes('stem cell')) {
    content = renderBoneMarrowTransplant(p, stepNumber);
  }
  else if (specialty === 'kidney-transplant' || k.includes('kidney') || t.includes('kidney') || t.includes('renal')) {
    content = renderKidneyTransplant(p, stepNumber);
  }

  // 7. LIVER TRANSPLANT & DENTAL CARE SUITES
  else if (specialty === 'liver-transplant' || k.includes('liver') || t.includes('liver') || t.includes('cirrhosis')) {
    content = renderLiverTransplant(p, stepNumber);
  }
  else if (specialty === 'dental-care' || k.includes('dental') || t.includes('dental') || t.includes('implant') || t.includes('tooth') || t.includes('jaw') || t.includes('veneer') || t.includes('all-on')) {
    content = renderDentalAllOn4(p, stepNumber);
  }

  // 8. AYUSH WELLNESS & GENERAL SURGERY SUITES
  else if (specialty === 'ayush-wellness' || k.includes('ayush') || t.includes('panchakarma') || t.includes('ayurveda') || t.includes('yoga') || t.includes('shirodhara')) {
    content = renderAyushPanchakarma(p, stepNumber);
  }
  else if (specialty === 'general-surgery' || k.includes('chole') || k.includes('hernia') || t.includes('gallbladder') || t.includes('append') || t.includes('laparoscop') || t.includes('surgery')) {
    content = renderGeneralSurgery(p, stepNumber);
  }

  // 9. COSMETIC & PLASTIC SURGERY SUITES
  else if (specialty === 'cosmetic-surgery' || k.includes('rhino') || t.includes('rhinoplasty') || t.includes('face') || t.includes('cosmetic') || t.includes('lipo') || t.includes('contour') || t.includes('scar')) {
    content = renderCosmeticSurgery(p, stepNumber);
  }

  // Fallback
  else {
    content = renderCadAtherosclerosis(p, stepNumber);
  }

  return `
    <svg viewBox="0 0 240 160" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
      ${defs}
      ${content}
    </svg>
  `;
}
