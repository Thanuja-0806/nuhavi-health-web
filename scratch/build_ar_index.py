with open('scratch/ar_clean.html', 'r', encoding='utf-8') as f:
    ar_html = f.read()

# Let's normalize links in ar_html:
# WhatsApp link
ar_html = ar_html.replace('https://wa.me/[WHATSAPP-NUMBER]', 'https://wa.me/919999999999')

# Internal links:
# Audience cards
ar_html = ar_html.replace('href="/ar/how-it-works/"', 'href="/en/how-it-works/"')
ar_html = ar_html.replace('href="/ar/doctors/"', 'href="/en/doctors/"')
ar_html = ar_html.replace('href="/ar/partnerships/"', 'href="/en/partnerships/"')

# Specialty chips -> map to knowledge-centre specialties
ar_html = ar_html.replace('href="/ar/treatments/oncology/"', 'href="/en/knowledge-centre/oncology/"')
ar_html = ar_html.replace('href="/ar/treatments/cardiology/"', 'href="/en/knowledge-centre/cardiology/"')
ar_html = ar_html.replace('href="/ar/treatments/neurosciences/"', 'href="/en/knowledge-centre/neurology/"')
ar_html = ar_html.replace('href="/ar/treatments/spine-surgery/"', 'href="/en/knowledge-centre/spine-surgery/"')
ar_html = ar_html.replace('href="/ar/treatments/orthopaedics/"', 'href="/en/knowledge-centre/orthopedics/"')
ar_html = ar_html.replace('href="/ar/treatments/liver-transplant/"', 'href="/en/knowledge-centre/liver-transplant/"')
ar_html = ar_html.replace('href="/ar/treatments/kidney-transplant/"', 'href="/en/knowledge-centre/kidney-transplant/"')
ar_html = ar_html.replace('href="/ar/treatments/bone-marrow-transplant/"', 'href="/en/knowledge-centre/bone-marrow-transplant/"')
ar_html = ar_html.replace('href="/ar/treatments/fertility/"', 'href="/en/knowledge-centre/ivf/"')
ar_html = ar_html.replace('href="/ar/treatments/bariatric-surgery/"', 'href="/en/knowledge-centre/weight-loss-surgery/"')
ar_html = ar_html.replace('href="/ar/treatments/general-surgery/"', 'href="/en/knowledge-centre/general-surgery/"')
ar_html = ar_html.replace('href="/ar/treatments/urology/"', 'href="/en/knowledge-centre/nephrology-urology/"')

# Keep /ar/treatments/ and /ar/request-opinion/ because they exist on the site!
# /ar/knowledge-centre/ -> /en/knowledge-centre/
ar_html = ar_html.replace('href="/ar/knowledge-centre/"', 'href="/en/knowledge-centre/"')

# Section buttons
ar_html = ar_html.replace('href="/ar/cost/"', 'href="/en/cost/"')
ar_html = ar_html.replace('href="/ar/hospitals/"', 'href="/en/hospitals/"')
ar_html = ar_html.replace('href="/ar/medical-camps/"', 'href="/en/medical-camps/"')
ar_html = ar_html.replace('href="/ar/observerships/"', 'href="/en/observerships/"')
ar_html = ar_html.replace('href="/ar/doctors/#collaboration"', 'href="/en/doctors/#collaboration"')

# Wrap with BaseLayout
astro_content = f"""---
/**
 * src/pages/ar/index.astro
 * Arabic language homepage for Nuhavi Health.
 *
 * Integrated from Nuhavi Site Preview (index.ar.html).
 * Source of truth: Nuhavi Site Preview.zip
 */
import BaseLayout from '../../layouts/BaseLayout.astro';
import '../../styles/nuhavi-preview.css';

const pageTitle = "نوهـافي هيلث | رعاية طبية متخصصة في الهند";
const pageDescription = "الرعاية التخصصية المناسبة في الهند، بإرشاد طبي في كل خطوة. أرسل لنا تقاريرك الطبية. يراجع أطباؤنا حالتك، وتقارن خيارات وتقديرات مكتوبة من مستشفيات فحصناها، ويبقى منسق واحد مع عائلتك حتى تعود إلى وطنك.";
---

<BaseLayout title={{pageTitle}} description={{pageDescription}} lang="ar" dir="rtl">
{ar_html}
</BaseLayout>
"""

with open('src/pages/ar/index.astro', 'w', encoding='utf-8') as f:
    f.write(astro_content)

print("Successfully updated src/pages/ar/index.astro")
