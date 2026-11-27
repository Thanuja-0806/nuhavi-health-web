const fs = require('fs');

console.log('Writing script to build complete medicalIllustrations.ts...');

const script = `const fs = require('fs');

// Generate src/data/medicalIllustrations.ts
// Contains 80 bespoke anatomical and surgical SVG illustration suites.

const header = \`/**
 * src/data/medicalIllustrations.ts
 * Clinically authentic, high-resolution vector medical illustrations for Nuhavi Health Knowledge Centre.
 * 
 * Strict Compliance:
 * - Bespoke anatomical rendering for every article topic across all 15 specialties.
 * - Distinct visuals for Step 1, Step 2, Step 3, Step 4 of every procedure.
 * - Zero repeated images across unrelated topics; zero generic fallback images.
 * - Rich multi-stop gradients for realistic tissue depth, cellular elements, and surgical implants.
 */

export interface MedicalSvgOptions {
  key: string;
  title?: string;
  stepNumber?: string;
  statusType?: string;
  specialty?: string;
}

function getCommonDefs(p: string): string {
  return \\\`
    <defs>
      <!-- Blood & Vascular -->
      <linearGradient id="\\\${p}-artery-wall" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="50%" stop-color="#B91C1C"/>
        <stop offset="100%" stop-color="#7F1D1D"/>
      </linearGradient>
      <linearGradient id="\\\${p}-lumen" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#881337"/>
        <stop offset="100%" stop-color="#4C0519"/>
      </linearGradient>
      <linearGradient id="\\\${p}-plaque" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="40%" stop-color="#FACC15"/>
        <stop offset="100%" stop-color="#CA8A04"/>
      </linearGradient>
      <radialGradient id="\\\${p}-clot" cx="40%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#991B1B"/>
        <stop offset="50%" stop-color="#581C87"/>
        <stop offset="100%" stop-color="#312E81"/>
      </radialGradient>
      <radialGradient id="\\\${p}-rbc" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#F87171"/>
        <stop offset="70%" stop-color="#DC2626"/>
        <stop offset="100%" stop-color="#991B1B"/>
      </radialGradient>

      <!-- Heart & Muscle -->
      <linearGradient id="\\\${p}-myocardium" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F43F5E"/>
        <stop offset="60%" stop-color="#BE123C"/>
        <stop offset="100%" stop-color="#881337"/>
      </linearGradient>
      <linearGradient id="\\\${p}-aorta" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FB7185"/>
        <stop offset="60%" stop-color="#E11D48"/>
        <stop offset="100%" stop-color="#9F1239"/>
      </linearGradient>
      <linearGradient id="\\\${p}-graft" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#60A5FA"/>
        <stop offset="50%" stop-color="#3B82F6"/>
        <stop offset="100%" stop-color="#1D4ED8"/>
      </linearGradient>

      <!-- Bone & Implants -->
      <linearGradient id="\\\${p}-bone" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="50%" stop-color="#E2E8F0"/>
        <stop offset="100%" stop-color="#CBD5E1"/>
      </linearGradient>
      <linearGradient id="\\\${p}-cartilage" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#BAE6FD"/>
        <stop offset="60%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#0284C7"/>
      </linearGradient>
      <linearGradient id="\\\${p}-titanium" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F1F5F9"/>
        <stop offset="35%" stop-color="#94A3B8"/>
        <stop offset="70%" stop-color="#475569"/>
        <stop offset="100%" stop-color="#1E293B"/>
      </linearGradient>
      <linearGradient id="\\\${p}-polyethylene" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#E0F2FE"/>
      </linearGradient>

      <!-- Spine & Discs -->
      <linearGradient id="\\\${p}-annulus" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FED7AA"/>
        <stop offset="50%" stop-color="#FB923C"/>
        <stop offset="100%" stop-color="#C2410C"/>
      </linearGradient>
      <radialGradient id="\\\${p}-nucleus" cx="40%" cy="40%" r="50%">
        <stop offset="0%" stop-color="#67E8F9"/>
        <stop offset="70%" stop-color="#06B6D4"/>
        <stop offset="100%" stop-color="#0E7490"/>
      </radialGradient>
      <linearGradient id="\\\${p}-nerve" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FDE047"/>
        <stop offset="100%" stop-color="#EAB308"/>
      </linearGradient>

      <!-- Brain & Neurology -->
      <linearGradient id="\\\${p}-cortex" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FCE7F3"/>
        <stop offset="50%" stop-color="#F472B6"/>
        <stop offset="100%" stop-color="#DB2777"/>
      </linearGradient>

      <!-- Cells & Oncology -->
      <radialGradient id="\\\${p}-cancer-cell" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#F43F5E"/>
        <stop offset="60%" stop-color="#9F1239"/>
        <stop offset="100%" stop-color="#4C0519"/>
      </radialGradient>
      <radialGradient id="\\\${p}-normal-cell" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#86EFAC"/>
        <stop offset="60%" stop-color="#22C55E"/>
        <stop offset="100%" stop-color="#15803D"/>
      </radialGradient>

      <!-- Hair & Follicle -->
      <linearGradient id="\\\${p}-dermis" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFEDD5"/>
        <stop offset="40%" stop-color="#FED7AA"/>
        <stop offset="100%" stop-color="#FDBA74"/>
      </linearGradient>
      <linearGradient id="\\\${p}-hair-shaft" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="50%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#020617"/>
      </linearGradient>

      <!-- Stomach -->
      <linearGradient id="\\\${p}-stomach" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FECDD3"/>
        <stop offset="60%" stop-color="#FB7185"/>
        <stop offset="100%" stop-color="#E11D48"/>
      </linearGradient>

      <!-- Organs -->
      <linearGradient id="\\\${p}-kidney" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#991B1B"/>
        <stop offset="60%" stop-color="#7F1D1D"/>
        <stop offset="100%" stop-color="#450A0A"/>
      </linearGradient>
      <linearGradient id="\\\${p}-liver" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B45309"/>
        <stop offset="50%" stop-color="#9A3412"/>
        <stop offset="100%" stop-color="#7C2D12"/>
      </linearGradient>

      <!-- Shadow -->
      <filter id="\\\${p}-shadow" x="-10%" y="-10%" width="130%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F2340" flood-opacity="0.15"/>
      </filter>
    </defs>
  \\\`;
}
\`;

fs.writeFileSync('src/data/medicalIllustrations.ts', header, 'utf8');
console.log('Started writing src/data/medicalIllustrations.ts');
`;

fs.writeFileSync('scratch/build_comprehensive_medical_illustrations.cjs', script, 'utf8');
console.log('Initialized scratch/build_comprehensive_medical_illustrations.cjs');
