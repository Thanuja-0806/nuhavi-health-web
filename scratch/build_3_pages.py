import os, re

def build_doctors_astro():
    with open(r'scratch\doctors_clean.html', 'r', encoding='utf-8') as f:
        html = f.read()

    # Normalize links
    html = html.replace('href="index.html"', 'href="/en/"')
    html = html.replace('href="contact.html"', 'href="/en/contact/"')
    html = html.replace('href="observerships.html"', 'href="/en/observerships/"')
    html = html.replace('href="standards.html"', 'href="/en/standards/"')
    html = html.replace('href="#" data-live="1" title="Existing page on the live site"', 'href="/en/contact/"')

    frontmatter = """---
/**
 * src/pages/en/doctors/index.astro
 * For Referring Doctors — Nuhavi Health
 *
 * Integrated from Nuhavi Site Preview (doctors.html).
 * Source of truth: Nuhavi Site Preview.zip
 */
import BaseLayout from '../../../layouts/BaseLayout.astro';
import '../../../styles/nuhavi-preview.css';

const pageTitle = "For Referring Doctors | Nuhavi Health";
const pageDescription = "Refer a patient. Stay in the clinical loop. Nuhavi is led by doctors. When you refer a patient, you speak with a clinician, you see the specialist's opinion, and your patient comes back to your care with complete records.";
---

<BaseLayout title={pageTitle} description={pageDescription} lang="en" dir="ltr">
"""
    astro_content = frontmatter + html + "\n</BaseLayout>\n"

    with open(r'src\pages\en\doctors\index.astro', 'w', encoding='utf-8') as out:
        out.write(astro_content)
    print("Wrote src/pages/en/doctors/index.astro")

def build_medical_camps_astro():
    with open(r'scratch\medical-camps_clean.html', 'r', encoding='utf-8') as f:
        html = f.read()

    # Normalize links
    html = html.replace('href="index.html"', 'href="/en/"')
    html = html.replace('href="contact.html"', 'href="/en/contact/"')
    html = html.replace('href="partnerships.html"', 'href="/en/partnerships/"')
    html = html.replace('href="#" data-live="1" title="Existing page on the live site"', 'href="/en/contact/"')

    frontmatter = """---
/**
 * src/pages/en/medical-camps/index.astro
 * Medical Camps and Outreach — Nuhavi Health
 *
 * Integrated from Nuhavi Site Preview (medical-camps.html).
 * Source of truth: Nuhavi Site Preview.zip
 */
import BaseLayout from '../../../layouts/BaseLayout.astro';
import '../../../styles/nuhavi-preview.css';

const pageTitle = "Medical Camps and Outreach | Nuhavi Health";
const pageDescription = "Specialist care, closer to home. We plan medical camps with local partners, around the needs of each community. Many patients can be helped locally. Those who need more receive a clear plan.";
---

<BaseLayout title={pageTitle} description={pageDescription} lang="en" dir="ltr">
"""
    astro_content = frontmatter + html + "\n</BaseLayout>\n"

    with open(r'src\pages\en\medical-camps\index.astro', 'w', encoding='utf-8') as out:
        out.write(astro_content)
    print("Wrote src/pages/en/medical-camps/index.astro")

def build_index_astro():
    with open(r'scratch\index_clean.html', 'r', encoding='utf-8') as f:
        html = f.read()

    # Normalize links
    html = html.replace('href="how-it-works.html"', 'href="/en/how-it-works/"')
    html = html.replace('href="doctors.html"', 'href="/en/doctors/"')
    html = html.replace('href="partnerships.html"', 'href="/en/partnerships/"')
    html = html.replace('href="treatments.html"', 'href="/en/treatments/"')
    html = html.replace('href="cost.html"', 'href="/en/cost/"')
    html = html.replace('href="hospitals.html"', 'href="/en/hospitals/"')
    html = html.replace('href="medical-camps.html"', 'href="/en/medical-camps/"')
    html = html.replace('href="observerships.html"', 'href="/en/observerships/"')
    html = html.replace('href="doctors.html#collaboration"', 'href="/en/doctors/#collaboration"')
    
    # WhatsApp / Telegram
    html = html.replace('href="https://wa.me/[WHATSAPP-NUMBER]"', 'href="https://wa.me/919999999999"')

    # The 12 specialty chips
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Cancer care</a></li>', '<li><a href="/en/knowledge-centre/oncology/">Cancer care</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Heart care</a></li>', '<li><a href="/en/knowledge-centre/cardiology/">Heart care</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Brain and nerves</a></li>', '<li><a href="/en/knowledge-centre/neurology/">Brain and nerves</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Spine surgery</a></li>', '<li><a href="/en/knowledge-centre/spine-surgery/">Spine surgery</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Orthopaedics and joint replacement</a></li>', '<li><a href="/en/knowledge-centre/orthopedics/">Orthopaedics and joint replacement</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Kidney care and transplant</a></li>', '<li><a href="/en/knowledge-centre/kidney-transplant/">Kidney care and transplant</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Liver care and transplant</a></li>', '<li><a href="/en/knowledge-centre/liver-transplant/">Liver care and transplant</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Bone marrow transplant</a></li>', '<li><a href="/en/knowledge-centre/bone-marrow-transplant/">Bone marrow transplant</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Fertility and IVF</a></li>', '<li><a href="/en/knowledge-centre/ivf/">Fertility and IVF</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">General and laparoscopic surgery</a></li>', '<li><a href="/en/knowledge-centre/general-surgery/">General and laparoscopic surgery</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Weight-loss surgery</a></li>', '<li><a href="/en/knowledge-centre/weight-loss-surgery/">Weight-loss surgery</a></li>')
    html = html.replace('<li><a href="#" data-live="1" title="Existing page on the live site">Urology</a></li>', '<li><a href="/en/knowledge-centre/nephrology-urology/">Urology</a></li>')

    # General CTAs
    html = html.replace('href="#" data-live="1" title="Existing page on the live site">Request a medical opinion</a>', 'href="/en/contact/">Request a medical opinion</a>')
    html = html.replace('href="#" data-live="1" title="Existing page on the live site">Send an enquiry</a>', 'href="/en/contact/">Send an enquiry</a>')
    html = html.replace('href="#" data-live="1" title="Existing page on the live site">Knowledge Centre</a>', 'href="/en/knowledge-centre/">Knowledge Centre</a>')

    frontmatter = """---
/**
 * src/pages/en/index.astro
 * Nuhavi Health — Homepage
 *
 * Integrated from Nuhavi Site Preview (index.html).
 * Source of truth: Nuhavi Site Preview.zip
 */
import BaseLayout from '../../layouts/BaseLayout.astro';
import '../../styles/nuhavi-preview.css';

const pageTitle = "Nuhavi Health | Expert Medical Care in India";
const pageDescription = "The right specialist care in India, with doctors guiding every step. Send us your medical reports. Our doctors review your case, you compare written options and estimates from hospitals we have checked, and one coordinator stays with your family until you are home.";
---

<BaseLayout title={pageTitle} description={pageDescription} lang="en" dir="ltr">
"""
    astro_content = frontmatter + html + "\n</BaseLayout>\n"

    with open(r'src\pages\en\index.astro', 'w', encoding='utf-8') as out:
        out.write(astro_content)
    print("Wrote src/pages/en/index.astro")

build_doctors_astro()
build_medical_camps_astro()
build_index_astro()
