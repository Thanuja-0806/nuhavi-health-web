import re

with open('scratch/preview_source/cookies.html', 'r', encoding='utf-8') as f:
    html = f.read()

s2 = re.findall(r'<style[^>]*>(.*?)</style>', html, re.DOTALL)[2].strip()

# Create clean nuhavi-preview.css
css_content = f"""/* ============================================================
   NUHAVI HEALTH · PREVIEW DESIGN SYSTEM
   Source: Nuhavi Site Preview.zip (Style 2)
   Scoped strictly under .nh-pg
   ============================================================ */

{s2}

/* ============================================================
   HIGH-SPECIFICITY SAFEGUARDS AGAINST global.css
   Ensures Manrope typography, crisp ink colors, and dark-band
   legibility across all preview-integrated pages.
   ============================================================ */

.nh-pg,
.nh-pg * {{
  font-family: var(--font);
}}

.nh-pg h1,
.nh-pg h2,
.nh-pg h3,
.nh-pg h4,
.nh-pg h5,
.nh-pg h6 {{
  font-family: var(--font) !important;
}}

.nh-pg p {{
  font-family: var(--font) !important;
  color: var(--ink);
  font-size: 17px;
  line-height: 1.65;
}}

.nh-pg .nh-lede {{
  color: var(--muted) !important;
  font-size: clamp(18px, 1.6vw, 21px) !important;
}}

.nh-pg .nh-muted {{
  color: var(--muted) !important;
}}

.nh-pg .nh-band p,
.nh-pg .nh-band li,
.nh-pg .nh-band div:not(.nh-card) {{
  color: var(--band-fg) !important;
}}

.nh-pg .nh-band h1,
.nh-pg .nh-band h2,
.nh-pg .nh-band h3,
.nh-pg .nh-band h4 {{
  color: #FFFFFF !important;
}}

.nh-pg .nh-band .nh-lede,
.nh-pg .nh-band .nh-muted {{
  color: var(--band-muted) !important;
}}

.nh-pg .nh-legal-body p,
.nh-pg .nh-legal-body li {{
  font-size: 16px !important;
  line-height: 1.7 !important;
  color: var(--ink) !important;
}}

.nh-pg .nh-legal-body h2 {{
  font-size: 24px !important;
  font-weight: 700 !important;
  color: var(--heading) !important;
}}

.nh-pg .nh-toc {{
  position: sticky !important;
  top: 96px !important;
}}

.nh-pg .nh-toc a {{
  color: var(--muted) !important;
}}

.nh-pg .nh-toc a:hover {{
  color: var(--heading) !important;
  border-inline-start-color: var(--brass) !important;
}}

.nh-pg .nh-card {{
  transition: transform .15s ease, box-shadow .15s ease;
}}
"""

with open('src/styles/nuhavi-preview.css', 'w', encoding='utf-8') as f:
    f.write(css_content)

print('Successfully wrote src/styles/nuhavi-preview.css, length:', len(css_content))
