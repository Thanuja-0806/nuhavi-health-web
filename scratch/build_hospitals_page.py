with open('src/pages/en/hospitals/index.astro', 'r', encoding='utf-8') as f:
    c = f.read()

# 1. Update Header heading and deck
old_header = """      <!-- Page Header (PDF Page 8) -->
      <header class="hospitals-page-header">
        <h1 class="page-title">Partner hospitals in Hyderabad</h1>
        <p class="page-deck">
          [n] accredited hospitals our doctors have visited and verified · last reviewed [month year] · <a href="#how-we-choose" class="choose-link">How we choose hospitals</a>
        </p>
      </header>"""

new_header = """      <!-- Page Header (PDF Page 8) -->
      <header class="hospitals-page-header">
        <h1 class="page-title">Accredited hospitals in Hyderabad, checked by our doctors.</h1>
        <p class="page-deck">
          We work with a small number of hospitals we know well, so we can tell you honestly which one suits your case and why. · <a href="#how-we-choose" class="choose-link">How we choose hospitals</a>
        </p>
      </header>"""

assert old_header in c, "Could not find old_header in hospitals/index.astro"
c = c.replace(old_header, new_header)

# 2. Add hospital profiles note above cards
old_cards_stack = """        <!-- Left: Hospital Cards -->
        <main class="hospitals-list-col">
          <div class="hospitals-cards-stack">"""

new_cards_stack = """        <!-- Left: Hospital Cards -->
        <main class="hospitals-list-col">
          <div class="hospitals-cards-stack">
            <!-- Hospital profiles note from preview -->
            <div class="nh-note" style="margin-bottom: 24px;">
              <strong>Hospital profiles are being added as our partnership agreements are completed.</strong> Until then, your coordinator names the hospitals for your case in your written options, with the reasons for each.
            </div>"""

assert old_cards_stack in c, "Could not find old_cards_stack in hospitals/index.astro"
c = c.replace(old_cards_stack, new_cards_stack)

# 3. Update sidebar deck and submit button text
old_sidebar_deck = """            <h3 class="sidebar-title">Not sure which hospital?</h3>
            <p class="sidebar-deck">
              Send your case. Our doctors will choose the right partners and get you written estimates. Reply within 1 working day.
            </p>"""

new_sidebar_deck = """            <h3 class="sidebar-title">Not sure which hospital?</h3>
            <p class="sidebar-deck">
              Send your reports and we will recommend hospitals for your case, with written estimates from each.
            </p>"""

assert old_sidebar_deck in c, "Could not find old_sidebar_deck in hospitals/index.astro"
c = c.replace(old_sidebar_deck, new_sidebar_deck)

old_sidebar_btn = """              <button type="submit" class="btn-sidebar-submit">
                <span>Get my opinion & estimate</span>
              </button>"""

new_sidebar_btn = """              <button type="submit" class="btn-sidebar-submit">
                <span>Get my opinion and estimate</span>
              </button>"""

assert old_sidebar_btn in c, "Could not find old_sidebar_btn in hospitals/index.astro"
c = c.replace(old_sidebar_btn, new_sidebar_btn)

# 4. Add "How we choose hospitals" section
how_we_choose_html = """      </div>

      <!-- How we choose hospitals Section (From Preview & PDF) -->
      <section class="how-we-choose-section" id="how-we-choose" style="margin-top: 56px; padding-top: 40px; border-top: 1px solid rgba(15, 35, 64, 0.1);">
        <div class="nh-split how-we-choose-grid">
          <div class="nh-stack">
            <p class="nh-eyebrow" style="font-size: 0.8125rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #A88B5A; margin: 0 0 8px 0;">How we choose hospitals</p>
            <h2 class="nh-h2" style="font-family: var(--font-family-heading); font-size: 2rem; color: #0F2340; margin: 0 0 16px 0; line-height: 1.2;">Every hospital meets the same tests.</h2>
            <p class="nh-muted" style="color: #64748B; font-size: 0.9375rem; line-height: 1.6; margin: 0 0 12px 0;">
              A hospital may be excellent for cancer and wrong for joint replacement. We match your diagnosis, stage, and medical history to the specific team that has the best outcomes for that condition.
            </p>
            <p class="nh-muted" style="color: #64748B; font-size: 0.9375rem; line-height: 1.6; margin: 0;">
              Hospitals cannot pay to be listed here or to be recommended. Your coordinator recommends a hospital for your case on clinical fit alone.
            </p>
          </div>
          <dl class="nh-defs" style="display: flex; flex-direction: column; gap: 20px; margin: 0;">
            <div style="border-bottom: 1px solid rgba(15, 35, 64, 0.08); padding-bottom: 16px;">
              <dt style="font-weight: 700; font-size: 1rem; color: #0F2340; margin-bottom: 4px;">Accreditation</dt>
              <dd style="color: #4B5563; font-size: 0.9rem; line-height: 1.5; margin: 0;">NABH (India) or JCI (international) accreditation is mandatory. We verify that the accreditation covers the specific specialty and facility your case needs, not just a parent hospital.</dd>
            </div>
            <div style="border-bottom: 1px solid rgba(15, 35, 64, 0.08); padding-bottom: 16px;">
              <dt style="font-weight: 700; font-size: 1rem; color: #0F2340; margin-bottom: 4px;">Specialist depth</dt>
              <dd style="color: #4B5563; font-size: 0.9rem; line-height: 1.5; margin: 0;">The department must have senior consultants who perform your procedure routinely, not occasionally, backed by dedicated intensive care and imaging.</dd>
            </div>
            <div style="border-bottom: 1px solid rgba(15, 35, 64, 0.08); padding-bottom: 16px;">
              <dt style="font-weight: 700; font-size: 1rem; color: #0F2340; margin-bottom: 4px;">Visited in person</dt>
              <dd style="color: #4B5563; font-size: 0.9rem; line-height: 1.5; margin: 0;">Our medical team visits every hospital we work with. We inspect the wards, operating rooms, and international patient lounges, and we know the administrative teams.</dd>
            </div>
            <div style="border-bottom: 1px solid rgba(15, 35, 64, 0.08); padding-bottom: 16px;">
              <dt style="font-weight: 700; font-size: 1rem; color: #0F2340; margin-bottom: 4px;">International patient support</dt>
              <dd style="color: #4B5563; font-size: 0.9rem; line-height: 1.5; margin: 0;">Every hospital must have a dedicated international desk, visa assistance, airport transfer, and language interpreters on site.</dd>
            </div>
            <div>
              <dt style="font-weight: 700; font-size: 1rem; color: #0F2340; margin-bottom: 4px;">Records and follow-up</dt>
              <dd style="color: #4B5563; font-size: 0.9rem; line-height: 1.5; margin: 0;">The hospital must provide complete English-language discharge summaries, operative notes, and imaging on disk within 48 hours of discharge, with direct contact details for follow-up questions.</dd>
            </div>
          </dl>
        </div>
      </section>
    </div>"""

old_grid_close = """      </div>
    </div>"""

assert old_grid_close in c, "Could not find old_grid_close in hospitals/index.astro"
c = c.replace(old_grid_close, how_we_choose_html)

# Add media query style for how-we-choose-grid
css_addition = """
  .how-we-choose-grid {
    display: grid;
    grid-template-columns: 1fr 1.6fr;
    gap: 40px;
  }
  @media (max-width: 860px) {
    .how-we-choose-grid {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
</style>"""

assert "</style>" in c, "Could not find </style> in hospitals/index.astro"
c = c.replace("</style>", css_addition)

with open('src/pages/en/hospitals/index.astro', 'w', encoding='utf-8') as f:
    f.write(c)

print("Successfully updated src/pages/en/hospitals/index.astro")
