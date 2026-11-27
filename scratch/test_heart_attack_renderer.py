# Generator for renderHeartAttackAction
def get_heart_attack_action_code():
    return '''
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
'''
