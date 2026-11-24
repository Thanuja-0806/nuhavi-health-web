# scratch/suite_hair_bariatric.py

def get_hair_bariatric_suites():
    return [
        {
            "func": "renderHairTransplantFUE",
            "steps": [
                {
                    "label": "Motorized 0.8mm Micro-Punch Coring",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Scalp Dermis Layer -->
                      <rect x="25" y="75" width="190" height="60" fill="url(#{p}-skin)"/>
                      <!-- Follicular Unit Root -->
                      <path d="M 120 40 L 120 115" stroke="url(#{p}-follicle)" stroke-width="4"/>
                      <circle cx="120" cy="115" r="5" fill="#334155"/>
                      <!-- Cylindrical Titanium Punch -->
                      <rect x="114" y="30" width="12" height="45" fill="none" stroke="url(#{p}-titanium)" stroke-width="2"/>
                      <polygon points="112,75 120,80 128,75" fill="#64748B"/>
                    </g>
                    '''
                },
                {
                    "label": "Intact Follicular Unit Extraction",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="25" y="75" width="190" height="60" fill="url(#{p}-skin)"/>
                      <!-- Tiny empty 0.8mm extraction pore -->
                      <circle cx="120" cy="75" r="3" fill="#DC2626"/>
                      <!-- Extracted Graft held in Micro-Forceps -->
                      <path d="M 100 35 L 120 50 L 100 65" stroke="url(#{p}-titanium)" stroke-width="3" fill="none"/>
                      <path d="M 120 50 L 145 35" stroke="url(#{p}-follicle)" stroke-width="3"/>
                      <circle cx="120" cy="50" r="4" fill="#F8FAFC" stroke="#64748B"/>
                    </g>
                    '''
                },
                {
                    "label": "Sapphire Blade Recipient Slits",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="25" y="75" width="190" height="60" fill="url(#{p}-skin)"/>
                      <!-- Angled Sapphire Blade -->
                      <polygon points="120,25 132,75 108,75" fill="#38BDF8" opacity="0.85" stroke="#0284C7"/>
                      <!-- 40-degree Recipient Slit -->
                      <line x1="120" y1="75" x2="140" y2="105" stroke="#EF4444" stroke-width="2"/>
                      <text x="160" y="65" font-size="7.5" font-weight="bold" fill="#0369A1">40° Angle</text>
                    </g>
                    '''
                },
                {
                    "label": "Dense Graft Seating & Regrowth",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="25" y="75" width="190" height="60" fill="url(#{p}-skin)"/>
                      <!-- Densely Transplanted Follicles -->
                      <path d="M 60 40 L 75 110" stroke="url(#{p}-follicle)" stroke-width="3"/>
                      <path d="M 95 38 L 110 110" stroke="url(#{p}-follicle)" stroke-width="3"/>
                      <path d="M 130 38 L 145 110" stroke="url(#{p}-follicle)" stroke-width="3"/>
                      <path d="M 165 40 L 180 110" stroke="url(#{p}-follicle)" stroke-width="3"/>
                      <circle cx="75" cy="110" r="4" fill="#334155"/>
                      <circle cx="110" cy="110" r="4" fill="#334155"/>
                      <circle cx="145" cy="110" r="4" fill="#334155"/>
                      <circle cx="180" cy="110" r="4" fill="#334155"/>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderBariatricSleeve",
            "steps": [
                {
                    "label": "Normal Gastric Anatomy & Fundus",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Full Stomach Silhouette -->
                      <path d="M 105 30 L 105 50 Q 60 55 55 90 Q 50 135 110 135 Q 165 135 175 105 Q 180 80 145 75 L 145 30 Z" fill="url(#{p}-stomach)" stroke="#BE123C" stroke-width="2"/>
                      <circle cx="85" cy="80" r="22" fill="#FDA4AF" opacity="0.4"/>
                      <text x="85" y="83" font-size="7.5" font-weight="bold" fill="#881337" text-anchor="middle">Fundus</text>
                    </g>
                    '''
                },
                {
                    "label": "36-Fr Calibrating Bougie Placement",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 105 30 L 105 50 Q 60 55 55 90 Q 50 135 110 135 Q 165 135 175 105 Q 180 80 145 75 L 145 30 Z" fill="url(#{p}-stomach)" opacity="0.6"/>
                      <!-- Calibrating Bougie Tube -->
                      <path d="M 125 25 Q 125 80 145 105" stroke="#3B82F6" stroke-width="12" stroke-linecap="round" fill="none"/>
                      <text x="145" y="60" font-size="7.5" font-weight="bold" fill="#1D4ED8">36-Fr Bougie</text>
                    </g>
                    '''
                },
                {
                    "label": "Linear Stapler Gastric Resection",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 105 30 L 105 50 Q 60 55 55 90 Q 50 135 110 135 Q 165 135 175 105 Q 180 80 145 75 L 145 30 Z" fill="url(#{p}-stomach)" opacity="0.4"/>
                      <!-- Staple Line Cut -->
                      <line x1="120" y1="50" x2="140" y2="125" stroke="#EF4444" stroke-width="3" stroke-dasharray="4 2"/>
                      <!-- Resected Fundus Specimen Separating -->
                      <path d="M 60 55 Q 50 90 60 120" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 3" fill="none"/>
                      <text x="75" y="90" font-size="7.5" font-weight="bold" fill="#991B1B">Resected 80%</text>
                    </g>
                    '''
                },
                {
                    "label": "Calibrated 100ml Tubular Sleeve",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Banana-shaped narrow stomach sleeve -->
                      <path d="M 115 30 L 115 50 Q 120 85 140 125 Q 165 125 165 105 Q 165 80 135 75 L 135 30 Z" fill="url(#{p}-stomach)" stroke="#BE123C" stroke-width="2"/>
                      <!-- Titanium Double Staple Line -->
                      <path d="M 115 50 Q 120 85 140 125" stroke="url(#{p}-titanium)" stroke-width="4" fill="none"/>
                      <text x="145" y="85" font-size="7.5" font-weight="bold" fill="#BE123C" text-anchor="middle">100ml Sleeve</text>
                    </g>
                    '''
                }
            ]
        }
    ]

print("suite_hair_bariatric loaded")
