# scratch/suite_orthopedics_spine.py

def get_ortho_spine_suites():
    return [
        {
            "func": "renderHipComponents",
            "steps": [
                {
                    "label": "1. Titanium Acetabular Cup",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Pelvic Bone Socket -->
                      <path d="M 40 40 Q 80 50 120 40 Q 140 70 115 110 L 40 110 Z" fill="url(#{p}-bone)" opacity="0.6"/>
                      <!-- Hemispherical Titanium Cup Shell -->
                      <path d="M 120 45 A 40 40 0 0 1 120 115 Z" fill="url(#{p}-titanium)" stroke="#0F172A" stroke-width="2"/>
                      <!-- Trabecular Metal Porous Holes -->
                      <circle cx="132" cy="62" r="3" fill="#0F172A"/>
                      <circle cx="140" cy="80" r="3" fill="#0F172A"/>
                      <circle cx="132" cy="98" r="3" fill="#0F172A"/>
                    </g>
                    '''
                },
                {
                    "label": "2. High-Density Articular Liner",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 120 45 A 40 40 0 0 1 120 115 Z" fill="url(#{p}-titanium)" opacity="0.4"/>
                      <!-- Ceramic/Polyethylene Liner Insert -->
                      <path d="M 115 50 A 34 34 0 0 1 115 110 Z" fill="url(#{p}-ceramic)" stroke="#0D9488" stroke-width="2"/>
                      <text x="75" y="83" font-size="7.5" font-weight="bold" fill="#0D9488" text-anchor="middle">Ultra-Smooth</text>
                    </g>
                    '''
                },
                {
                    "label": "3. Spherical Ceramic Femoral Head",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Highly Polished Ceramic Ball -->
                      <circle cx="120" cy="80" r="28" fill="url(#{p}-ceramic)" stroke="#94A3B8" stroke-width="2"/>
                      <!-- Glancing Specular Reflection -->
                      <ellipse cx="110" cy="68" rx="8" ry="4" fill="#FFFFFF" opacity="0.8" transform="rotate(-30 110 68)"/>
                      <!-- Morse Taper Core -->
                      <rect x="110" y="85" width="20" height="20" fill="#475569" rx="2"/>
                    </g>
                    '''
                },
                {
                    "label": "4. Tapered Titanium Femoral Stem",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Femur Shaft Silhouette -->
                      <path d="M 90 30 Q 150 40 150 140 L 90 140 Z" fill="url(#{p}-bone)" opacity="0.4"/>
                      <!-- Tapered Wedge Stem -->
                      <path d="M 105 45 Q 130 50 135 60 L 125 130 L 115 130 L 105 70 Z" fill="url(#{p}-titanium)" stroke="#0F172A" stroke-width="2"/>
                      <!-- Neck and Trunnion -->
                      <path d="M 105 70 L 85 50 L 92 42 L 112 55 Z" fill="#94A3B8"/>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderKneeReplacement",
            "steps": [
                {
                    "label": "End-Stage Trimesial Arthritic Wear",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Distal Femur -->
                      <path d="M 70 30 L 70 70 Q 95 85 120 75 Q 145 85 170 70 L 170 30 Z" fill="url(#{p}-bone)"/>
                      <!-- Proximal Tibia -->
                      <path d="M 65 95 Q 120 85 175 95 L 165 140 L 75 140 Z" fill="url(#{p}-bone)"/>
                      <!-- Bone-on-Bone Friction with Osteophytes -->
                      <path d="M 80 73 L 105 92" stroke="#EF4444" stroke-width="4"/>
                      <circle cx="70" cy="74" r="5" fill="#E2E8F0" stroke="#CBD5E1"/>
                      <circle cx="170" cy="74" r="5" fill="#E2E8F0" stroke="#CBD5E1"/>
                    </g>
                    '''
                },
                {
                    "label": "Navigated Femoral & Tibial Bone Cuts",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 70 30 L 70 65 L 170 65 L 170 30 Z" fill="url(#{p}-bone)"/>
                      <path d="M 70 100 L 170 100 L 165 140 L 75 140 Z" fill="url(#{p}-bone)"/>
                      <!-- Resection Cut Lines -->
                      <line x1="50" y1="65" x2="190" y2="65" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 2"/>
                      <line x1="50" y1="100" x2="190" y2="100" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 2"/>
                    </g>
                    '''
                },
                {
                    "label": "Trial Component Seating & Balance",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Femoral Metallic Shield -->
                      <path d="M 75 55 Q 120 78 165 55 L 165 72 Q 120 90 75 72 Z" fill="url(#{p}-titanium)" stroke="#0F172A"/>
                      <!-- Tibial Tray -->
                      <rect x="75" y="98" width="90" height="14" rx="2" fill="url(#{p}-titanium)" stroke="#0F172A"/>
                      <!-- Space Gauge -->
                      <rect x="80" y="82" width="80" height="14" fill="#BAE6FD" opacity="0.6"/>
                    </g>
                    '''
                },
                {
                    "label": "Gliding Ultra-Smooth Knee Joint",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 75 50 Q 120 75 165 50 L 165 68 Q 120 88 75 68 Z" fill="url(#{p}-titanium)"/>
                      <!-- Polyethylene High-Grade Spacer -->
                      <path d="M 78 70 Q 120 86 162 70 L 162 94 Q 120 98 78 94 Z" fill="url(#{p}-ceramic)" stroke="#94A3B8"/>
                      <!-- Tibial Baseplate & Stem -->
                      <rect x="75" y="96" width="90" height="12" fill="url(#{p}-titanium)"/>
                      <rect x="114" y="108" width="12" height="25" fill="url(#{p}-titanium)"/>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderLumbarDiscHerniation",
            "steps": [
                {
                    "label": "Healthy Hydrated Lumbar Disc",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Superior Vertebra -->
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#{p}-bone)" stroke="#CBD5E1"/>
                      <!-- Intact Concentric Annular Rings -->
                      <ellipse cx="120" cy="78" rx="50" ry="16" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                      <!-- Central Hydrated Nucleus -->
                      <ellipse cx="120" cy="78" rx="22" ry="8" fill="#38BDF8"/>
                      <!-- Inferior Vertebra -->
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#{p}-bone)" stroke="#CBD5E1"/>
                    </g>
                    '''
                },
                {
                    "label": "Annular Tear & Stress Weakening",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#{p}-bone)"/>
                      <ellipse cx="120" cy="78" rx="50" ry="16" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                      <!-- Posterior Fissure / Tear -->
                      <path d="M 155 74 L 170 78 L 155 82" stroke="#EF4444" stroke-width="3" fill="none"/>
                      <ellipse cx="130" cy="78" rx="22" ry="8" fill="#FACC15"/>
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#{p}-bone)"/>
                    </g>
                    '''
                },
                {
                    "label": "Extruded Disc Herniation & Pinched Nerve",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#{p}-bone)"/>
                      <ellipse cx="115" cy="78" rx="45" ry="16" fill="#BAE6FD"/>
                      <!-- Herniated Protrusion Fragment -->
                      <path d="M 155 68 Q 185 78 155 88 Z" fill="#EF4444"/>
                      <!-- Compressed Spinal Nerve Root -->
                      <path d="M 175 40 Q 180 78 175 120" stroke="#EAB308" stroke-width="5" fill="none"/>
                      <circle cx="178" cy="78" r="6" fill="#DC2626"/>
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#{p}-bone)"/>
                    </g>
                    '''
                },
                {
                    "label": "Microdiscectomy Decompression",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="65" y="30" width="110" height="30" rx="6" fill="url(#{p}-bone)"/>
                      <ellipse cx="115" cy="78" rx="45" ry="16" fill="#BAE6FD"/>
                      <!-- Excised Hernia Void -->
                      <circle cx="160" cy="78" r="6" fill="#F8FAFC" stroke="#94A3B8" stroke-dasharray="2 2"/>
                      <!-- Decompressed, Free Nerve Root -->
                      <path d="M 175 40 Q 175 78 175 120" stroke="#22C55E" stroke-width="5" fill="none"/>
                      <rect x="65" y="96" width="110" height="30" rx="6" fill="url(#{p}-bone)"/>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderScoliosisDualRod",
            "steps": [
                {
                    "label": "48° Coronal Thoracic Scoliosis",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- S-curved Vertebral Bodies -->
                      <path d="M 120 25 Q 75 75 135 105 T 120 145" stroke="#CBD5E1" stroke-width="22" stroke-linecap="round" fill="none"/>
                      <path d="M 120 25 Q 75 75 135 105 T 120 145" stroke="#94A3B8" stroke-width="4" stroke-dasharray="6 4" fill="none"/>
                      <text x="60" y="70" font-size="8" font-weight="bold" fill="#DC2626">Cobb 48°</text>
                    </g>
                    '''
                },
                {
                    "label": "Segmental Pedicle Screw Fixation",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 120 25 Q 75 75 135 105 T 120 145" stroke="#CBD5E1" stroke-width="22" stroke-linecap="round" fill="none"/>
                      <!-- Dual Bilateral Titanium Pedicle Screws -->
                      <circle cx="95" cy="50" r="4.5" fill="url(#{p}-titanium)" stroke="#0F172A"/>
                      <circle cx="115" cy="50" r="4.5" fill="url(#{p}-titanium)" stroke="#0F172A"/>
                      <circle cx="80" cy="75" r="4.5" fill="url(#{p}-titanium)" stroke="#0F172A"/>
                      <circle cx="100" cy="75" r="4.5" fill="url(#{p}-titanium)" stroke="#0F172A"/>
                      <circle cx="110" cy="105" r="4.5" fill="url(#{p}-titanium)" stroke="#0F172A"/>
                      <circle cx="130" cy="105" r="4.5" fill="url(#{p}-titanium)" stroke="#0F172A"/>
                    </g>
                    '''
                },
                {
                    "label": "Titanium Rod Capture & Derotation",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Dual Titanium Pre-Contoured Rods -->
                      <path d="M 108 25 Q 95 85 108 145" stroke="url(#{p}-titanium)" stroke-width="5" fill="none"/>
                      <path d="M 132 25 Q 145 85 132 145" stroke="url(#{p}-titanium)" stroke-width="5" fill="none"/>
                      <!-- Derotation Directional Force Arrows -->
                      <path d="M 75 80 L 100 80" stroke="#0284C7" stroke-width="2.5" marker-end="url(#{p}-arrow)"/>
                    </g>
                    '''
                },
                {
                    "label": "Balanced Straightened Coronal Spine",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Perfectly Straightened Spine Column -->
                      <path d="M 120 25 L 120 145" stroke="url(#{p}-bone)" stroke-width="24" stroke-linecap="round" fill="none"/>
                      <!-- Parallel Locked Titanium Rods -->
                      <line x1="106" y1="25" x2="106" y2="145" stroke="url(#{p}-titanium)" stroke-width="4"/>
                      <line x1="134" y1="25" x2="134" y2="145" stroke="url(#{p}-titanium)" stroke-width="4"/>
                      <text x="120" y="85" font-size="8" font-weight="bold" fill="#15803D" text-anchor="middle">Corrected</text>
                    </g>
                    '''
                }
            ]
        }
    ]

print("suite_orthopedics_spine loaded")
