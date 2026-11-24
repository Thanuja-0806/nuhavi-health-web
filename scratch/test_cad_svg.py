# Python script to generate the Reference Image 1 CAD Atherosclerosis SVG
def generate_cad_atherosclerosis(p, step):
    if step == '1':
        # Healthy Artery
        return f'''
        <g id="{p}-cad-healthy">
          <!-- Background glow -->
          <radialGradient id="{p}-glow-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FEE2E2" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </radialGradient>
          <ellipse cx="120" cy="85" rx="90" ry="65" fill="url(#{p}-glow-1)"/>

          <!-- Cylindrical Outer Artery Body -->
          <path d="M 45 105 C 40 65, 110 20, 175 35 C 190 38, 205 52, 195 90 C 185 125, 120 155, 65 145 C 50 142, 45 125, 45 105 Z" fill="url(#{p}-artery-wall)" filter="drop-shadow(0 4px 6px rgba(127,29,29,0.25))"/>
          
          <!-- Outer Wall Rim / Cutaway Thickness -->
          <ellipse cx="78" cy="108" rx="34" ry="48" transform="rotate(-30 78 108)" fill="#FDA4AF" stroke="#E11D48" stroke-width="2.5"/>
          <ellipse cx="78" cy="108" rx="28" ry="42" transform="rotate(-30 78 108)" fill="#BE123C"/>

          <!-- Lumen Interior Cavity Extending Back -->
          <path d="M 60 75 Q 115 35 170 48 Q 185 70 165 95 Q 110 135 72 135 Z" fill="url(#{p}-lumen)"/>

          <!-- Smooth Inner Endothelium Highlight -->
          <path d="M 62 76 Q 115 36 168 49" stroke="#FECDD3" stroke-width="2.5" fill="none" opacity="0.9"/>
          <path d="M 72 134 Q 112 133 164 96" stroke="#FECDD3" stroke-width="1.8" fill="none" opacity="0.8"/>

          <!-- Free-flowing Red Blood Cells (Biconcave Discs) -->
          <g filter="drop-shadow(0 2px 3px rgba(0,0,0,0.3))">
            <ellipse cx="78" cy="108" rx="8" ry="5.5" fill="url(#{p}-rbc)" transform="rotate(-20 78 108)"/>
            <ellipse cx="78" cy="108" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-20 78 108)"/>

            <ellipse cx="102" cy="92" rx="8" ry="5.5" fill="url(#{p}-rbc)" transform="rotate(-15 102 92)"/>
            <ellipse cx="102" cy="92" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-15 102 92)"/>

            <ellipse cx="128" cy="78" rx="8" ry="5.5" fill="url(#{p}-rbc)" transform="rotate(-25 128 78)"/>
            <ellipse cx="128" cy="78" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-25 128 78)"/>

            <ellipse cx="152" cy="65" rx="7.5" ry="5" fill="url(#{p}-rbc)" transform="rotate(-30 152 65)"/>
            <ellipse cx="152" cy="65" rx="3" ry="1.8" fill="#B91C1C" transform="rotate(-30 152 65)"/>

            <ellipse cx="90" cy="122" rx="7" ry="4.8" fill="url(#{p}-rbc)" transform="rotate(-10 90 122)"/>
            <ellipse cx="115" cy="108" rx="7.5" ry="5" fill="url(#{p}-rbc)" transform="rotate(-18 115 108)"/>
            <ellipse cx="140" cy="92" rx="7" ry="4.8" fill="url(#{p}-rbc)" transform="rotate(-22 140 92)"/>
          </g>

          <!-- Flow Streamlines -->
          <path d="M 68 98 Q 110 75 160 62" stroke="#FCA5A5" stroke-dasharray="4 4" stroke-width="1.2" opacity="0.6"/>
        </g>
        '''
    elif step == '2':
        # Plaque Builds Up
        return f'''
        <g id="{p}-cad-plaque-early">
          <!-- Background glow -->
          <ellipse cx="120" cy="85" rx="90" ry="65" fill="#FEFCE8" opacity="0.6"/>

          <!-- Cylindrical Outer Artery Body -->
          <path d="M 45 105 C 40 65, 110 20, 175 35 C 190 38, 205 52, 195 90 C 185 125, 120 155, 65 145 C 50 142, 45 125, 45 105 Z" fill="url(#{p}-artery-wall)" filter="drop-shadow(0 4px 6px rgba(127,29,29,0.25))"/>
          
          <!-- Outer Wall Rim / Cutaway Thickness -->
          <ellipse cx="78" cy="108" rx="34" ry="48" transform="rotate(-30 78 108)" fill="#FDA4AF" stroke="#E11D48" stroke-width="2.5"/>
          <ellipse cx="78" cy="108" rx="28" ry="42" transform="rotate(-30 78 108)" fill="#BE123C"/>

          <!-- Lumen Interior Cavity Extending Back -->
          <path d="M 60 75 Q 115 35 170 48 Q 185 70 165 95 Q 110 135 72 135 Z" fill="url(#{p}-lumen)"/>

          <!-- Yellow Plaque Accumulation along upper/inner wall -->
          <path d="M 85 62 Q 130 38 172 52 Q 165 78 140 76 Q 105 78 85 62 Z" fill="url(#{p}-plaque)" stroke="#EAB308" stroke-width="1.5" filter="drop-shadow(0 2px 4px rgba(161,98,7,0.3))"/>
          
          <!-- Plaque Surface Lipid Droplets Texture -->
          <circle cx="115" cy="56" r="3.5" fill="#CA8A04" opacity="0.7"/>
          <circle cx="128" cy="52" r="4.5" fill="#EAB308" opacity="0.8"/>
          <circle cx="142" cy="58" r="3" fill="#CA8A04" opacity="0.7"/>
          <circle cx="102" cy="62" r="2.5" fill="#FEF08A"/>
          <circle cx="155" cy="62" r="3.2" fill="#EAB308"/>

          <!-- Plaque Cutaway on the Rim -->
          <path d="M 72 70 Q 92 85 96 102 C 92 104, 85 95, 72 70 Z" fill="url(#{p}-plaque)"/>

          <!-- Blood cells deflecting around plaque -->
          <g filter="drop-shadow(0 2px 3px rgba(0,0,0,0.3))">
            <ellipse cx="74" cy="115" rx="8" ry="5.5" fill="url(#{p}-rbc)" transform="rotate(-15 74 115)"/>
            <ellipse cx="74" cy="115" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-15 74 115)"/>

            <ellipse cx="98" cy="106" rx="8" ry="5.5" fill="url(#{p}-rbc)" transform="rotate(-12 98 106)"/>
            <ellipse cx="98" cy="106" rx="3.5" ry="2" fill="#B91C1C" transform="rotate(-12 98 106)"/>

            <ellipse cx="124" cy="94" rx="7.5" ry="5" fill="url(#{p}-rbc)" transform="rotate(-20 124 94)"/>
            <ellipse cx="124" cy="94" rx="3" ry="1.8" fill="#B91C1C" transform="rotate(-20 124 94)"/>

            <ellipse cx="148" cy="84" rx="7.5" ry="5" fill="url(#{p}-rbc)" transform="rotate(-28 148 84)"/>
            <ellipse cx="148" cy="84" rx="3" ry="1.8" fill="#B91C1C" transform="rotate(-28 148 84)"/>

            <ellipse cx="112" cy="120" rx="7" ry="4.8" fill="url(#{p}-rbc)" transform="rotate(-10 112 120)"/>
            <ellipse cx="136" cy="108" rx="7" ry="4.8" fill="url(#{p}-rbc)" transform="rotate(-18 136 108)"/>
          </g>
        </g>
        '''
    elif step == '3':
        # Artery Narrows (Critical Stenosis)
        return f'''
        <g id="{p}-cad-plaque-narrow">
          <!-- Background glow -->
          <ellipse cx="120" cy="85" rx="90" ry="65" fill="#FFF7ED" opacity="0.6"/>

          <!-- Cylindrical Outer Artery Body -->
          <path d="M 45 105 C 40 65, 110 20, 175 35 C 190 38, 205 52, 195 90 C 185 125, 120 155, 65 145 C 50 142, 45 125, 45 105 Z" fill="url(#{p}-artery-wall)" filter="drop-shadow(0 4px 6px rgba(127,29,29,0.25))"/>
          
          <!-- Outer Wall Rim / Cutaway Thickness -->
          <ellipse cx="78" cy="108" rx="34" ry="48" transform="rotate(-30 78 108)" fill="#FDA4AF" stroke="#E11D48" stroke-width="2.5"/>
          <ellipse cx="78" cy="108" rx="28" ry="42" transform="rotate(-30 78 108)" fill="#BE123C"/>

          <!-- Lumen Interior Cavity -->
          <path d="M 60 75 Q 115 35 170 48 Q 185 70 165 95 Q 110 135 72 135 Z" fill="url(#{p}-lumen)"/>

          <!-- Massive Stenotic Plaque encroaching from both top and bottom -->
          <path d="M 78 60 Q 125 32 172 50 Q 168 85 135 90 Q 95 86 78 60 Z" fill="url(#{p}-plaque)" stroke="#EAB308" stroke-width="2" filter="drop-shadow(0 3px 6px rgba(161,98,7,0.35))"/>
          <path d="M 75 130 Q 112 118 142 108 Q 148 118 128 132 Q 95 138 75 130 Z" fill="url(#{p}-plaque)" stroke="#EAB308" stroke-width="1.5"/>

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
            <ellipse cx="68" cy="116" rx="7.5" ry="5" fill="url(#{p}-rbc)" transform="rotate(-15 68 116)"/>
            <ellipse cx="88" cy="108" rx="6.5" ry="4" fill="url(#{p}-rbc)" transform="rotate(-10 88 108)"/>
            <ellipse cx="112" cy="98" rx="5.5" ry="3.5" fill="url(#{p}-rbc)" transform="rotate(-5 112 98)"/>
            <ellipse cx="152" cy="95" rx="5.5" ry="3.5" fill="url(#{p}-rbc)" transform="rotate(-15 152 95)"/>
          </g>

          <!-- Warning Pressure Spark -->
          <path d="M 112 85 L 115 89 L 119 86 L 116 93 L 121 95 L 114 97 L 115 102 L 110 98 L 105 101 L 108 94 L 104 92 L 109 90 Z" fill="#EF4444" opacity="0.85"/>
        </g>
        '''
    elif step == '4':
        # Plaque Ruptures (Thrombosis & Complete Occlusion)
        return f'''
        <g id="{p}-cad-rupture-clot">
          <!-- Background alert glow -->
          <ellipse cx="120" cy="85" rx="90" ry="65" fill="#FEF2F2" opacity="0.7"/>

          <!-- Cylindrical Outer Artery Body -->
          <path d="M 45 105 C 40 65, 110 20, 175 35 C 190 38, 205 52, 195 90 C 185 125, 120 155, 65 145 C 50 142, 45 125, 45 105 Z" fill="url(#{p}-artery-wall)" filter="drop-shadow(0 4px 6px rgba(127,29,29,0.35))"/>
          
          <!-- Outer Wall Rim / Cutaway Thickness -->
          <ellipse cx="78" cy="108" rx="34" ry="48" transform="rotate(-30 78 108)" fill="#FDA4AF" stroke="#E11D48" stroke-width="2.5"/>
          <ellipse cx="78" cy="108" rx="28" ry="42" transform="rotate(-30 78 108)" fill="#BE123C"/>

          <!-- Lumen Interior Cavity -->
          <path d="M 60 75 Q 115 35 170 48 Q 185 70 165 95 Q 110 135 72 135 Z" fill="url(#{p}-lumen)"/>

          <!-- Ruptured Plaque Base -->
          <path d="M 78 60 Q 125 32 172 50 Q 168 85 140 85 Q 98 82 78 60 Z" fill="url(#{p}-plaque)" stroke="#EAB308" stroke-width="1.8"/>
          <!-- Rupture tear in fibrous cap -->
          <path d="M 108 80 L 115 88 L 124 82 L 132 90" stroke="#7F1D1D" stroke-width="3" fill="none"/>

          <!-- Large Occlusive Thrombus (Red-Purple Blood Clot) Completely Blocking Lumen -->
          <g filter="drop-shadow(0 4px 8px rgba(0,0,0,0.5))">
            <!-- Irregular clot conglomerate -->
            <ellipse cx="125" cy="98" rx="28" ry="24" fill="url(#{p}-clot)"/>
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
            <ellipse cx="68" cy="115" rx="7.5" ry="5" fill="url(#{p}-rbc)" transform="rotate(-15 68 115)"/>
            <ellipse cx="76" cy="126" rx="7" ry="4.8" fill="url(#{p}-rbc)" transform="rotate(-20 76 126)"/>
            <ellipse cx="88" cy="118" rx="7.5" ry="5" fill="url(#{p}-rbc)" transform="rotate(-10 88 118)"/>
            <ellipse cx="94" cy="128" rx="6.5" ry="4.5" fill="url(#{p}-rbc)" transform="rotate(-5 94 128)"/>
          </g>

          <!-- Blockage Stop Sign Symbol -->
          <circle cx="172" cy="72" r="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
          <line x1="166" y1="72" x2="178" y2="72" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        '''
