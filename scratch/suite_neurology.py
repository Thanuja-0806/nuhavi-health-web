# scratch/suite_neurology.py

def get_neurology_suites():
    return [
        {
            "func": "renderNeuromodulationParkinsons",
            "steps": [
                {
                    "label": "Substantia Nigra Dopamine Loss",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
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
                    '''
                },
                {
                    "label": "Basal Ganglia Hyper-Oscillation",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <circle cx="85" cy="65" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
                      <text x="85" y="68" font-size="7" font-weight="bold" fill="#0369A1" text-anchor="middle">STN</text>
                      <circle cx="155" cy="65" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
                      <text x="155" y="68" font-size="7" font-weight="bold" fill="#0369A1" text-anchor="middle">GPi</text>
                      <!-- Chaotic Feedback Wave -->
                      <path d="M 85 95 L 95 110 L 105 85 L 115 115 L 125 80 L 135 120 L 145 90 L 155 105" stroke="#EF4444" stroke-width="2.5" fill="none"/>
                      <text x="120" y="132" font-size="7.5" font-weight="bold" fill="#B91C1C" text-anchor="middle">Resting Tremor Bursting</text>
                    </g>
                    '''
                },
                {
                    "label": "Stereotactic STN Lead Placement",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <!-- Brain Coronal Cutaway -->
                      <path d="M 40 40 Q 120 20 200 40 L 200 120 Q 120 135 40 120 Z" fill="url(#{p}-brain)" opacity="0.4"/>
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
                    '''
                },
                {
                    "label": "130 Hz High-Frequency Tremor Control",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <rect x="35" y="45" width="170" height="70" rx="10" fill="#0F172A"/>
                      <!-- Micro-Pulse Oscilloscope Waves -->
                      <path d="M 45 80 L 70 80 L 70 60 L 75 60 L 75 80 L 95 80 L 95 60 L 100 60 L 100 80 L 120 80 L 120 60 L 125 60 L 125 80 L 145 80 L 145 60 L 150 60 L 150 80 L 195 80" stroke="#38BDF8" stroke-width="2" fill="none"/>
                      <!-- Restored Hand Stability Graphic -->
                      <circle cx="170" cy="80" r="14" fill="#10B981" opacity="0.4"/>
                      <text x="170" y="83" font-size="7" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Calm</text>
                    </g>
                    '''
                }
            ]
        },
        {
            "func": "renderStrokeHaemorrhage",
            "steps": [
                {
                    "label": "Acute M1 MCA Ischemic Occlusion",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 40 40 Q 120 20 200 40 Q 210 110 120 120 Q 30 110 40 40 Z" fill="url(#{p}-brain)" opacity="0.5"/>
                      <!-- Middle Cerebral Artery Branching -->
                      <path d="M 90 95 L 120 75 L 155 60" stroke="#EF4444" stroke-width="5" fill="none"/>
                      <!-- Clot blocking branch -->
                      <circle cx="125" cy="72" r="7" fill="url(#{p}-clot)"/>
                      <!-- Pale Ischemic Penumbra -->
                      <ellipse cx="160" cy="55" rx="22" ry="16" fill="#64748B" opacity="0.5"/>
                    </g>
                    '''
                },
                {
                    "label": "Intraparenchymal Mass Effect",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 40 40 Q 120 20 200 40 Q 210 110 120 120 Q 30 110 40 40 Z" fill="url(#{p}-brain)" opacity="0.5"/>
                      <!-- Large Hemorrhagic Hematoma -->
                      <circle cx="140" cy="75" r="26" fill="url(#{p}-clot)"/>
                      <!-- Midline Shift Curve -->
                      <path d="M 120 30 Q 95 75 120 120" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="4 2" fill="none"/>
                    </g>
                    '''
                },
                {
                    "label": "Mechanical Stent Thrombectomy",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 20 80 L 220 80" stroke="url(#{p}-lumen)" stroke-width="24"/>
                      <!-- Stent Retriever Mesh trapping clot -->
                      <rect x="90" y="71" width="70" height="18" rx="4" fill="none" stroke="url(#{p}-titanium)" stroke-width="2"/>
                      <circle cx="125" cy="80" r="9" fill="url(#{p}-clot)"/>
                      <!-- Micro-Catheter Sheath Retracting -->
                      <rect x="30" y="75" width="60" height="10" fill="#334155"/>
                    </g>
                    '''
                },
                {
                    "label": "Restored Cerebral Perfusion",
                    "svg": lambda p: f'''
                    <g filter="url(#{p}-shadow)">
                      <path d="M 40 40 Q 120 20 200 40 Q 210 110 120 120 Q 30 110 40 40 Z" fill="url(#{p}-brain)" opacity="0.7"/>
                      <!-- Rich Capillary Reperfusion Tree -->
                      <path d="M 80 95 Q 120 70 160 55 M 120 70 L 135 95 M 140 63 L 165 78" stroke="#EF4444" stroke-width="3" fill="none"/>
                      <circle cx="160" cy="55" r="14" fill="#FEF08A" opacity="0.3"/>
                    </g>
                    '''
                }
            ]
        }
    ]

print("suite_neurology loaded")
