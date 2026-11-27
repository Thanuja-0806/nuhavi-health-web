with open('scratch/cost_preview_clean.html', 'r', encoding='utf-8') as f:
    cost_html = f.read()

# Let's check replacements in cost_html:
# 1. <a href="index.html">Home</a> -> <a href="/en/">Home</a>
# 2. <a href="terms.html">Terms of use</a> -> <a href="/en/terms/">Terms of use</a>
# 3. Cancer treatment cost -> <a class="nh-card" href="/en/cost/oncology/">
# 4. Joint replacement cost -> <a class="nh-card" href="/en/knowledge-centre/orthopedics/">
# 5. Get my estimate -> <a class="nh-btn nh-btn-primary" href="/en/contact/">Get my estimate</a>

updated_html = cost_html.replace('href="index.html"', 'href="/en/"')
updated_html = updated_html.replace('href="terms.html"', 'href="/en/terms/"')

# In cost guides:
# <a class="nh-card" href="#" data-live="1" title="Existing page on the live site"><h3 class="nh-h3">Cancer treatment cost</h3>
# <a class="nh-card" href="#" data-live="1" title="Existing page on the live site"><h3 class="nh-h3">Joint replacement cost</h3>
updated_html = updated_html.replace(
    '<a class="nh-card" href="#" data-live="1" title="Existing page on the live site"><h3 class="nh-h3">Cancer treatment cost</h3>',
    '<a class="nh-card" href="/en/cost/oncology/"><h3 class="nh-h3">Cancer treatment cost</h3>'
)
updated_html = updated_html.replace(
    '<a class="nh-card" href="#" data-live="1" title="Existing page on the live site"><h3 class="nh-h3">Joint replacement cost</h3>',
    '<a class="nh-card" href="/en/knowledge-centre/orthopedics/"><h3 class="nh-h3">Joint replacement cost</h3>'
)

# In CTA button:
# <a class="nh-btn nh-btn-primary" href="#" data-live="1" title="Existing page on the live site">Get my estimate</a>
updated_html = updated_html.replace(
    '<a class="nh-btn nh-btn-primary" href="#" data-live="1" title="Existing page on the live site">Get my estimate</a>',
    '<a class="nh-btn nh-btn-primary" href="/en/contact/">Get my estimate</a>'
)

astro_content = f"""---
/**
 * src/pages/en/cost/index.astro
 * Nuhavi Health — Costs Overview
 *
 * Integrated from Nuhavi Site Preview (cost.html).
 * Source of truth: Nuhavi Site Preview.zip
 */
import BaseLayout from '../../../layouts/BaseLayout.astro';
import '../../../styles/nuhavi-preview.css';

const pageTitle = "Costs | Nuhavi Health";
const pageDescription = "Know the full cost before you travel. How hospital estimates are prepared, what usually changes the final bill, and how our own charges are shared with you.";
---

<BaseLayout title={{pageTitle}} description={{pageDescription}} lang="en" dir="ltr">
{updated_html}
</BaseLayout>
"""

with open('src/pages/en/cost/index.astro', 'w', encoding='utf-8') as f:
    f.write(astro_content)

print("Successfully written src/pages/en/cost/index.astro")
