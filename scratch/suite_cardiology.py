# scratch/suite_cardiology.py

def get_cardiology_suites():
    return [
        {
            "func": "renderCadAtherosclerosis",
            "steps": [
                {
                    "label": "Smooth Endothelium - Free Flow",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Longitudinal Artery Wall Cutaway -->
                      <path d="M 20 40 Q 120 30 220 40 L 220 115 Q 120 125 20 115 Z" fill="url(#{p}-artery-wall)"/>
                      <!-- Clean Lumen Interior -->
                      <path d="M 25 48 Q 120 38 215 48 L 215 107 Q 120 117 25 107 Z" fill="url(#{p}-lumen)"/>
                      <!-- Intact Endothelial Border -->
                      <path d="M 25 48 Q 120 38 215 48" stroke="#FCA5A5" stroke-width="1.5" fill="none"/>
                      <path d="M 25 107 Q 120 117 215 107" stroke="#FCA5A5" stroke-width="1.5" fill="none"/>
                      <!-- Flowing Red Blood Cells -->
                      <ellipse cx="60" cy="76" rx="9" ry="6" fill="url(#{p}-rbc)" transform="rotate(-15 60 76)"/>
                      <ellipse cx="95" cy="68" rx="9" ry="6" fill="url(#{p}-rbc)" transform="rotate(10 95 68)"/>
                      <ellipse cx="130" cy="82" rx="9" ry="6" fill="url(#{p}-rbc)" transform="rotate(-5 130 82)"/>
                      <ellipse cx="165" cy="72" rx="9" ry="6" fill="url(#{p}-rbc)" transform="rotate(20 165 72)"/>
                      <ellipse cx="195" cy="79" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <!-- Velocity Streamlines -->
                      <path d="M 35 77 L 180 77" stroke="#FCA5A5" stroke-dasharray="8 6" stroke-width="1" opacity="0.6"/>
                    </g>
                    '''
                },
                {
                    "label": "Sub-Endothelial Lipid Core",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 20 40 Q 120 30 220 40 L 220 115 Q 120 125 20 115 Z" fill="url(#{p}-artery-wall)"/>
                      <path d="M 25 48 Q 120 38 215 48 L 215 107 Q 120 117 25 107 Z" fill="url(#{p}-lumen)"/>
                      <!-- Early Plaque Elevation -->
                      <path d="M 70 109 Q 120 75 170 108 Z" fill="url(#{p}-plaque)"/>
                      <path d="M 70 109 Q 120 75 170 108" stroke="#FDE047" stroke-width="1.5" fill="none"/>
                      <circle cx="120" cy="98" r="4" fill="#CA8A04"/>
                      <circle cx="108" cy="102" r="3" fill="#CA8A04"/>
                      <circle cx="132" cy="101" r="3" fill="#CA8A04"/>
                      <!-- RBCs deviating over elevation -->
                      <ellipse cx="55" cy="76" rx="9" ry="6" fill="url(#{p}-rbc)"/>
                      <ellipse cx="100" cy="64" rx="9" ry="6" fill="url(#{p}-rbc)" transform="rotate(-15 100 64)"/>
                      <ellipse cx="145" cy="66" rx="9" ry="6" fill="url(#{p}-rbc)" transform="rotate(15 145 66)"/>
                      <ellipse cx="190" cy="77" rx="9" ry="6" fill="url(#{p}-rbc)"/>
                    </g>
                    '''
                },
                {
                    "label": "Fibrous Cap - 75% Occlusion",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 20 40 Q 120 30 220 40 L 220 115 Q 120 125 20 115 Z" fill="url(#{p}-artery-wall)"/>
                      <path d="M 25 48 Q 120 38 215 48 L 215 107 Q 120 117 25 107 Z" fill="url(#{p}-lumen)"/>
                      <!-- Dual Atheroma Bulges Narrowing Channel -->
                      <path d="M 60 47 Q 120 80 180 47 Z" fill="url(#{p}-plaque)"/>
                      <path d="M 50 110 Q 120 68 190 108 Z" fill="url(#{p}-plaque)"/>
                      <!-- Smooth Fibrous Cap Barrier -->
                      <path d="M 60 47 Q 120 80 180 47" stroke="#FEF08A" stroke-width="1.5" fill="none"/>
                      <path d="M 50 110 Q 120 68 190 108" stroke="#FEF08A" stroke-width="1.5" fill="none"/>
                      <!-- Squeezed, Single-File RBCs -->
                      <ellipse cx="45" cy="77" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <ellipse cx="120" cy="74" rx="6" ry="3.5" fill="url(#{p}-rbc)"/>
                      <ellipse cx="195" cy="77" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <text x="120" y="32" font-size="8" font-weight="bold" fill="#B91C1C" text-anchor="middle">Severe Stenosis</text>
                    </g>
                    '''
                },
                {
                    "label": "Plaque Rupture & Thrombus",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 20 40 Q 120 30 220 40 L 220 115 Q 120 125 20 115 Z" fill="url(#{p}-artery-wall)"/>
                      <path d="M 25 48 Q 120 38 215 48 L 215 107 Q 120 117 25 107 Z" fill="url(#{p}-lumen)"/>
                      <!-- Ruptured Cap with Jagged Fissure -->
                      <path d="M 55 110 Q 95 65 115 72 L 122 80 L 130 68 Q 155 75 185 108 Z" fill="url(#{p}-plaque)"/>
                      <!-- Expanding Red Thrombus Blood Clot -->
                      <circle cx="120" cy="74" r="16" fill="url(#{p}-clot)"/>
                      <circle cx="132" cy="70" r="11" fill="url(#{p}-clot)"/>
                      <circle cx="110" cy="68" r="12" fill="url(#{p}-clot)"/>
                      <!-- Trapped Platelets & Fibrin Strands -->
                      <path d="M 105 65 L 138 78 M 112 82 L 132 64" stroke="#DC2626" stroke-width="1.5"/>
                      <!-- Blocked Stagnant Flow on Left -->
                      <ellipse cx="40" cy="76" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <ellipse cx="65" cy="70" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <!-- Zero Flow on Right -->
                      <circle cx="180" cy="77" r="4" fill="#991B1B" opacity="0.4"/>
                      <text x="120" y="32" font-size="8.5" font-weight="bold" fill="#7F1D1D" text-anchor="middle">100% Total Occlusion</text>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderCabgBypass",
            "steps": [
                {
                    "label": "Blocked LAD Coronary Artery",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Heart Muscle Background -->
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="url(#{p}-myocardium)"/>
                      <!-- Native Coronary Artery -->
                      <path d="M 40 50 Q 90 75 140 80 T 205 90" stroke="url(#{p}-artery-wall)" stroke-width="12" fill="none" stroke-linecap="round"/>
                      <!-- Plaque Blockage -->
                      <circle cx="135" cy="80" r="8" fill="url(#{p}-plaque)"/>
                      <!-- Ischemic Distal Tissue -->
                      <path d="M 145 75 Q 175 75 205 90 L 205 115 Q 160 115 145 95 Z" fill="#6B21A8" opacity="0.35"/>
                      <text x="175" y="112" font-size="7.5" font-weight="bold" fill="#F3E8FF">Ischemic Zone</text>
                    </g>
                    '''
                },
                {
                    "label": "Harvested Saphenous / LIMA Graft",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="#F1F5F9" stroke="#CBD5E1"/>
                      <!-- Forceps holding delicate vessel -->
                      <path d="M 20 60 L 70 75 L 20 90" stroke="url(#{p}-titanium)" stroke-width="4" fill="none"/>
                      <!-- Harvested Graft Vessel -->
                      <path d="M 70 75 Q 120 50 170 75" stroke="url(#{p}-graft)" stroke-width="10" fill="none" stroke-linecap="round"/>
                      <circle cx="70" cy="75" r="5" fill="#1D4ED8"/>
                      <circle cx="170" cy="75" r="5" fill="#1D4ED8"/>
                      <text x="120" y="105" font-size="8" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Viable Bypass Graft Conduit</text>
                    </g>
                    '''
                },
                {
                    "label": "Aorto-Coronary Graft Attached",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="url(#{p}-myocardium)"/>
                      <!-- Aorta Section at top left -->
                      <path d="M 25 35 Q 70 35 70 65 L 25 65 Z" fill="url(#{p}-aorta)"/>
                      <!-- Native Artery with Blockage -->
                      <path d="M 40 85 Q 110 85 205 95" stroke="url(#{p}-artery-wall)" stroke-width="10" fill="none"/>
                      <circle cx="110" cy="85" r="7" fill="url(#{p}-plaque)"/>
                      <!-- Arching Blue/Red Bypass Conduit -->
                      <path d="M 60 55 Q 110 40 160 90" stroke="url(#{p}-graft)" stroke-width="8" fill="none"/>
                      <!-- Micro-Suture Marks -->
                      <circle cx="60" cy="55" r="3.5" fill="#FFFFFF"/>
                      <circle cx="160" cy="90" r="3.5" fill="#FFFFFF"/>
                    </g>
                    '''
                },
                {
                    "label": "Restored Myocardial Blood Flow",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="25" y="35" width="190" height="90" rx="12" fill="url(#{p}-myocardium)"/>
                      <path d="M 25 35 Q 70 35 70 65 L 25 65 Z" fill="url(#{p}-aorta)"/>
                      <path d="M 40 85 Q 110 85 205 95" stroke="url(#{p}-artery-wall)" stroke-width="10" fill="none"/>
                      <circle cx="110" cy="85" r="7" fill="url(#{p}-plaque)"/>
                      <!-- Active Flowing Graft -->
                      <path d="M 60 55 Q 110 40 160 90" stroke="url(#{p}-graft)" stroke-width="8" fill="none"/>
                      <!-- Vibrant Oxygenated Glow Downstream -->
                      <circle cx="185" cy="95" r="14" fill="#FEF08A" opacity="0.3"/>
                      <circle cx="185" cy="95" r="7" fill="#EF4444"/>
                      <path d="M 160 90 L 205 95" stroke="#F87171" stroke-width="8" fill="none"/>
                      <text x="180" y="118" font-size="7.5" font-weight="bold" fill="#FEF08A" text-anchor="middle">Reperfused</text>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderAngioplastyStenting",
            "steps": [
                {
                    "label": "Trans-Radial Guidewire Access",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#{p}-lumen)"/>
                      <!-- Plaque Stenosis -->
                      <path d="M 80 44 Q 130 75 180 44 Z" fill="url(#{p}-plaque)"/>
                      <path d="M 80 116 Q 130 85 180 116 Z" fill="url(#{p}-plaque)"/>
                      <!-- Micro-Guidewire crossing lesion -->
                      <path d="M 15 80 L 225 80" stroke="#94A3B8" stroke-width="2"/>
                      <circle cx="215" cy="80" r="3" fill="#F59E0B"/>
                      <text x="130" y="30" font-size="8" font-weight="bold" fill="#0369A1" text-anchor="middle">0.014" Hydrophilic Wire</text>
                    </g>
                    '''
                },
                {
                    "label": "Deflated Balloon Positioned",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#{p}-lumen)"/>
                      <path d="M 80 44 Q 130 75 180 44 Z" fill="url(#{p}-plaque)"/>
                      <path d="M 80 116 Q 130 85 180 116 Z" fill="url(#{p}-plaque)"/>
                      <path d="M 15 80 L 225 80" stroke="#94A3B8" stroke-width="2"/>
                      <!-- Deflated Profile Balloon -->
                      <rect x="95" y="74" width="70" height="12" rx="4" fill="#E2E8F0" stroke="#64748B" stroke-width="1.5"/>
                      <rect x="105" y="72" width="50" height="16" fill="none" stroke="#3B82F6" stroke-width="1" stroke-dasharray="3 3"/>
                    </g>
                    '''
                },
                {
                    "label": "High-Pressure Balloon Expansion",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#{p}-lumen)"/>
                      <!-- Plaque compressed flat against wall -->
                      <path d="M 80 45 Q 130 55 180 45 Z" fill="url(#{p}-plaque)"/>
                      <path d="M 80 115 Q 130 105 180 115 Z" fill="url(#{p}-plaque)"/>
                      <!-- High Pressure Inflated Balloon -->
                      <rect x="90" y="55" width="80" height="50" rx="8" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
                      <!-- Embedded Stent Mesh -->
                      <path d="M 95 60 L 165 100 M 95 100 L 165 60 M 115 55 L 145 105 M 145 55 L 115 105" stroke="#1E293B" stroke-width="1.5"/>
                      <text x="130" y="30" font-size="8" font-weight="bold" fill="#0284C7" text-anchor="middle">16 Atmospheres Pressure</text>
                    </g>
                    '''
                },
                {
                    "label": "Deployed Drug-Eluting Stent Scaffold",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 20 45 Q 120 35 220 45 L 220 115 Q 120 125 20 115 Z" fill="url(#{p}-lumen)"/>
                      <!-- Wide Open Stent Scaffold -->
                      <rect x="85" y="50" width="90" height="60" rx="6" fill="none" stroke="url(#{p}-titanium)" stroke-width="3"/>
                      <!-- Stent Diamond Struts -->
                      <path d="M 90 60 L 110 80 L 90 100 M 110 60 L 130 80 L 110 100 M 130 60 L 150 80 L 130 100 M 150 60 L 170 80 L 150 100" stroke="#475569" stroke-width="2" fill="none"/>
                      <!-- Free Flowing RBCs -->
                      <ellipse cx="50" cy="80" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <ellipse cx="110" cy="80" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <ellipse cx="150" cy="80" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <ellipse cx="195" cy="80" rx="8" ry="5" fill="url(#{p}-rbc)"/>
                      <text x="130" y="32" font-size="8" font-weight="bold" fill="#15803D" text-anchor="middle">Wide Open Lumen</text>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderHeartValve",
            "steps": [
                {
                    "label": "Normal Trileaflet Valve Opening",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="120" cy="80" r="42" fill="url(#{p}-lumen)" stroke="url(#{p}-aorta)" stroke-width="6"/>
                      <!-- 3 Thin Flexible Leaflets -->
                      <path d="M 120 80 L 120 42 M 120 80 L 85 105 M 120 80 L 155 105" stroke="#FFFFFF" stroke-width="3"/>
                      <circle cx="120" cy="80" r="14" fill="#DC2626"/>
                    </g>
                    '''
                },
                {
                    "label": "Calcified Aortic Stenosis",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="120" cy="80" r="42" fill="url(#{p}-lumen)" stroke="url(#{p}-aorta)" stroke-width="6"/>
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
                    '''
                },
                {
                    "label": "Transcatheter TAVI Deployment",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="120" cy="80" r="45" fill="#0F172A" stroke="url(#{p}-aorta)" stroke-width="4"/>
                      <!-- Expanded Metallic Valve Frame -->
                      <circle cx="120" cy="80" r="36" fill="none" stroke="url(#{p}-titanium)" stroke-width="4" stroke-dasharray="6 3"/>
                      <!-- Balloon Catheter in Core -->
                      <circle cx="120" cy="80" r="24" fill="#BAE6FD" opacity="0.6"/>
                      <text x="120" y="83" font-size="7.5" font-weight="bold" fill="#0F2340" text-anchor="middle">TAVI Stent</text>
                    </g>
                    '''
                },
                {
                    "label": "Functioning Bio-Prosthetic Valve",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="120" cy="80" r="45" fill="url(#{p}-lumen)" stroke="url(#{p}-aorta)" stroke-width="4"/>
                      <circle cx="120" cy="80" r="38" fill="none" stroke="url(#{p}-titanium)" stroke-width="4"/>
                      <!-- Bovine Pericardial Leaflets Open -->
                      <path d="M 120 46 Q 100 80 120 114 Q 140 80 120 46" fill="#F8FAFC" opacity="0.85" stroke="#94A3B8"/>
                      <circle cx="120" cy="80" r="16" fill="#EF4444"/>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderPacemakerAicd",
            "steps": [
                {
                    "label": "Sub-Clavicular Pocket Access",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Chest Anatomy & Clavicle -->
                      <path d="M 20 45 Q 120 55 220 45" stroke="url(#{p}-bone)" stroke-width="12" fill="none"/>
                      <rect x="50" y="65" width="70" height="55" rx="8" fill="#F1F5F9" stroke="#94A3B8" stroke-dasharray="4 3"/>
                      <text x="85" y="96" font-size="7.5" font-weight="bold" fill="#475569" text-anchor="middle">Pocket</text>
                    </g>
                    '''
                },
                {
                    "label": "Endocardial Lead Anchoring",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Heart Silhouette -->
                      <path d="M 90 55 C 70 30 25 50 45 90 C 65 120 120 135 120 135 C 120 135 175 120 195 90 C 215 50 170 30 150 55 C 135 40 105 40 90 55 Z" fill="url(#{p}-myocardium)" opacity="0.65"/>
                      <!-- Flexible Lead Wires -->
                      <path d="M 50 40 Q 90 50 115 80" stroke="#1E293B" stroke-width="3" fill="none"/>
                      <path d="M 50 40 Q 110 50 135 115" stroke="#1E293B" stroke-width="3" fill="none"/>
                      <!-- Active Fixation Screw Tips -->
                      <circle cx="115" cy="80" r="4" fill="#F59E0B"/>
                      <circle cx="135" cy="115" r="4" fill="#F59E0B"/>
                    </g>
                    '''
                },
                {
                    "label": "ECG Rhythm Sensing",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="25" y="40" width="190" height="80" rx="8" fill="#0F172A"/>
                      <!-- ECG Wave Grid -->
                      <path d="M 30 80 L 70 80 L 78 60 L 88 105 L 98 45 L 108 90 L 116 80 L 150 80 L 158 60 L 168 105 L 178 45 L 188 90 L 196 80 L 210 80" stroke="#22C55E" stroke-width="2.5" fill="none"/>
                      <circle cx="98" cy="45" r="4" fill="#FDE047"/>
                    </g>
                    '''
                },
                {
                    "label": "Titanium Pulse Generator / AICD",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Titanium Device Header -->
                      <rect x="75" y="45" width="90" height="70" rx="14" fill="url(#{p}-titanium)" stroke="#334155" stroke-width="2"/>
                      <path d="M 85 45 L 155 45 L 145 32 L 95 32 Z" fill="#E2E8F0" stroke="#94A3B8"/>
                      <!-- Lead Connectors -->
                      <circle cx="110" cy="40" r="3" fill="#0F172A"/>
                      <circle cx="130" cy="40" r="3" fill="#0F172A"/>
                      <text x="120" y="85" font-size="9" font-weight="bold" fill="#0F2340" text-anchor="middle">AICD / PACER</text>
                      <!-- Electric Shock Wave Lines -->
                      <path d="M 120 120 L 115 130 L 125 132 L 120 142" stroke="#EAB308" stroke-width="2" fill="none"/>
                    </g>
                    '''
                }
            ]
        }
    ]

print("suite_cardiology loaded")
