import os

def get_defs_code():
    return '''
function getCommonDefs(prefix: string): string {
  return `
    <defs>
      <!-- Background subtle grid -->
      <pattern id="${prefix}-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" stroke-width="0.5" opacity="0.4"/>
      </pattern>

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
      <linearGradient id="${prefix}-copper" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FDBA74"/>
        <stop offset="50%" stop-color="#EA580C"/>
        <stop offset="100%" stop-color="#9A3412"/>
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
'''

print("get_defs_code ready")
