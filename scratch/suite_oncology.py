# scratch/suite_oncology.py

def get_oncology_suites():
    return [
        {
            "func": "renderCarcinogenesis",
            "steps": [
                {
                    "label": "Controlled Mitosis & DNA Replication",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="80" cy="80" r="28" fill="url(#{p}-cell)"/>
                      <circle cx="80" cy="80" r="14" fill="url(#{p}-nucleus)"/>
                      <circle cx="160" cy="80" r="28" fill="url(#{p}-cell)"/>
                      <circle cx="160" cy="80" r="14" fill="url(#{p}-nucleus)"/>
                      <path d="M 80 52 L 160 52" stroke="#10B981" stroke-dasharray="4 3" stroke-width="2"/>
                    </g>
                    '''
                },
                {
                    "label": "Oncogenic Mutation & DNA Damage",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Double Helix Strand with Break -->
                      <path d="M 40 60 Q 80 100 120 60 Q 160 20 200 60" stroke="url(#{p}-dna)" stroke-width="5" fill="none"/>
                      <path d="M 40 100 Q 80 60 120 100 Q 160 140 200 100" stroke="url(#{p}-dna)" stroke-width="5" fill="none"/>
                      <!-- Mutation Rupture Site -->
                      <circle cx="120" cy="80" r="14" fill="#EF4444" opacity="0.3"/>
                      <circle cx="120" cy="80" r="6" fill="#DC2626"/>
                      <path d="M 112 72 L 128 88 M 112 88 L 128 72" stroke="#FFFFFF" stroke-width="2"/>
                    </g>
                    '''
                },
                {
                    "label": "Uncontrolled Cellular Proliferation",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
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
                    '''
                },
                {
                    "label": "Angiogenesis & Invasive Carcinoma",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="120" cy="80" r="34" fill="#BE123C"/>
                      <circle cx="120" cy="80" r="18" fill="#4C0519"/>
                      <!-- Sprouting Capillary Angiogenesis -->
                      <path d="M 30 50 Q 80 65 95 75" stroke="#DC2626" stroke-width="3" fill="none"/>
                      <path d="M 210 50 Q 160 65 145 75" stroke="#DC2626" stroke-width="3" fill="none"/>
                      <path d="M 120 114 Q 120 135 150 145" stroke="#DC2626" stroke-width="3" fill="none"/>
                      <circle cx="95" cy="75" r="4" fill="#B91C1C"/>
                      <circle cx="145" cy="75" r="4" fill="#B91C1C"/>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderCarTTherapy",
            "steps": [
                {
                    "label": "Patient Leukapheresis Harvest",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Blood Line & Centrifuge Chamber -->
                      <rect x="70" y="45" width="100" height="70" rx="10" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
                      <circle cx="120" cy="80" r="22" fill="#0284C7" stroke="#BAE6FD" stroke-dasharray="6 3"/>
                      <!-- T-Cells Separating -->
                      <circle cx="112" cy="74" r="5" fill="#67E8F9"/>
                      <circle cx="128" cy="86" r="5" fill="#67E8F9"/>
                      <path d="M 30 80 L 70 80 M 170 80 L 210 80" stroke="#EF4444" stroke-width="4"/>
                    </g>
                    '''
                },
                {
                    "label": "Lentiviral CAR Gene Insertion",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- T-Cell Body -->
                      <circle cx="120" cy="80" r="32" fill="#0284C7"/>
                      <circle cx="120" cy="80" r="16" fill="#082F49"/>
                      <!-- Viral Vector Docking -->
                      <polygon points="65,80 50,70 50,90" fill="#8B5CF6"/>
                      <circle cx="45" cy="80" r="10" fill="#A855F7"/>
                      <!-- Gene Injection Beam -->
                      <line x1="65" y1="80" x2="104" y2="80" stroke="#FDE047" stroke-width="2.5" stroke-dasharray="3 2"/>
                    </g>
                    '''
                },
                {
                    "label": "Ex-Vivo Bioreactor Expansion",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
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
                    '''
                },
                {
                    "label": "Targeted CD19 Tumor Cell Lysis",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- CAR-T Cell on left -->
                      <circle cx="80" cy="80" r="26" fill="#0284C7"/>
                      <!-- Malignant CD19 B-Cell on right Rupturing -->
                      <circle cx="150" cy="80" r="26" fill="#BE123C" stroke="#EF4444" stroke-dasharray="4 2"/>
                      <!-- Receptor Binding -->
                      <rect x="106" y="74" width="18" height="12" rx="2" fill="#EAB308"/>
                      <!-- Perforin/Granzyme Lytic Blast -->
                      <circle cx="130" cy="80" r="8" fill="#FDE047" opacity="0.6"/>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderRadiationCyberknife",
            "steps": [
                {
                    "label": "Stereotactic 3D Target Contouring",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Axial Brain CT Outline -->
                      <ellipse cx="120" cy="80" rx="65" ry="48" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2"/>
                      <!-- 3D Target Volume -->
                      <circle cx="135" cy="75" r="18" fill="#FDE047" fill-opacity="0.3" stroke="#EAB308" stroke-width="2"/>
                      <circle cx="135" cy="75" r="10" fill="#EF4444"/>
                      <!-- Crosshair Reticle -->
                      <line x1="135" y1="45" x2="135" y2="105" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="4 2"/>
                      <line x1="105" y1="75" x2="165" y2="75" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="4 2"/>
                    </g>
                    '''
                },
                {
                    "label": "Robotic Multi-Angle Trajectories",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="120" cy="80" r="20" fill="#EF4444"/>
                      <!-- Articulated Robotic Linac Head -->
                      <rect x="25" y="30" width="30" height="20" rx="4" fill="url(#{p}-titanium)"/>
                      <rect x="185" y="30" width="30" height="20" rx="4" fill="url(#{p}-titanium)"/>
                      <rect x="185" y="110" width="30" height="20" rx="4" fill="url(#{p}-titanium)"/>
                      <!-- Angle vectors pointing to center -->
                      <line x1="55" y1="45" x2="105" y2="70" stroke="#F59E0B" stroke-dasharray="4 2" stroke-width="2"/>
                      <line x1="185" y1="45" x2="135" y2="70" stroke="#F59E0B" stroke-dasharray="4 2" stroke-width="2"/>
                      <line x1="185" y1="115" x2="135" y2="90" stroke="#F59E0B" stroke-dasharray="4 2" stroke-width="2"/>
                    </g>
                    '''
                },
                {
                    "label": "Sub-Millimeter Beam Intersection",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <ellipse cx="120" cy="80" rx="70" ry="50" fill="#0F172A"/>
                      <!-- Glowing Photon Beams Intersecting -->
                      <line x1="30" y1="30" x2="210" y2="130" stroke="#38BDF8" stroke-width="2"/>
                      <line x1="210" y1="30" x2="30" y2="130" stroke="#38BDF8" stroke-width="2"/>
                      <line x1="120" y1="20" x2="120" y2="140" stroke="#38BDF8" stroke-width="2"/>
                      <!-- Lethal Core Intersection Glow -->
                      <circle cx="120" cy="80" r="14" fill="#FDE047"/>
                      <circle cx="120" cy="80" r="6" fill="#FFFFFF"/>
                    </g>
                    '''
                },
                {
                    "label": "Tumor DNA Double-Strand Breaks",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="120" cy="80" r="32" fill="#475569" stroke="#94A3B8" stroke-dasharray="4 4"/>
                      <!-- Apoptotic Fragmented Nucleus -->
                      <circle cx="110" cy="75" r="6" fill="#334155"/>
                      <circle cx="128" cy="72" r="5" fill="#334155"/>
                      <circle cx="118" cy="88" r="7" fill="#334155"/>
                      <text x="120" y="32" font-size="8" font-weight="bold" fill="#059669" text-anchor="middle">Tumor Cell Senescence</text>
                    </g>
                    '''
                }
            ]
        }
    ]

print("suite_oncology loaded")
