import os, re

PAGES_CONFIG = [
    {
        'route': 'cookies',
        'src_file': 'cookies.html',
        'title': 'Cookie Policy | Nuhavi Health',
        'desc': 'How this website uses cookies and how you can control them.'
    },
    {
        'route': 'contact',
        'src_file': 'contact.html',
        'title': 'Contact Nuhavi Health | Talk to a Care Coordinator',
        'desc': 'A member of our team replies to every message. Talk to a care coordinator, request a medical opinion, or refer a patient.'
    },
    {
        'route': 'disclaimer',
        'src_file': 'disclaimer.html',
        'title': 'Medical Disclaimer | Nuhavi Health',
        'desc': 'What Nuhavi Health does and does not provide. Medical advice, our role, and emergency guidance.'
    },
    {
        'route': 'partnerships',
        'src_file': 'partnerships.html',
        'title': 'Clinical Partnerships & Collaboration | Nuhavi Health',
        'desc': 'Working with hospitals, healthcare institutions, and regional referral partners.'
    },
    {
        'route': 'observerships',
        'src_file': 'observerships.html',
        'title': 'Clinical Observerships in India | Nuhavi Health',
        'desc': 'Structured hospital observerships for doctors and surgeons from Africa, Central Asia and Southeast Asia.'
    },
    {
        'route': 'standards',
        'src_file': 'standards.html',
        'title': 'Clinical Standards & Governance | Nuhavi Health',
        'desc': 'The rules we work by. How we select partner hospitals, ensure transparent pricing, and protect patient safety.'
    },
    {
        'route': 'terms',
        'src_file': 'terms.html',
        'title': 'Terms of Service | Nuhavi Health',
        'desc': 'The terms governing your use of Nuhavi Health services.'
    },
    {
        'route': 'travel-visa',
        'src_file': 'travel-visa.html',
        'title': 'Medical Travel & Visa Support | Nuhavi Health',
        'desc': 'Step-by-step guidance from visa invitation to arrival in India. Airport pickup, accommodation, and stay.'
    },
    {
        'route': 'privacy',
        'src_file': 'privacy.html',
        'title': 'Privacy Notice | Nuhavi Health',
        'desc': 'How Nuhavi Health handles your personal and medical information.'
    },
    {
        'route': 'grievance',
        'src_file': 'grievance.html',
        'title': 'Grievance Policy & Redressal | Nuhavi Health',
        'desc': 'How to raise a concern and how Nuhavi Health resolves it.'
    }
]

SRC_DIR = 'scratch/preview_source'

def transform_html(raw_html, src_file):
    # Extract from <div class="nh-pg" to </main>
    start_pos = raw_html.find('<div class="nh-pg"')
    end_pos = raw_html.find('</main>')
    
    if start_pos == -1 or end_pos == -1:
        raise ValueError(f"Could not find <div class='nh-pg' or </main> in {src_file}")
    
    body = raw_html[start_pos:end_pos].strip()
    
    # 1. Transform general links
    link_map = {
        'index.html': '/en/',
        'about.html': '/en/about/',
        'contact.html': '/en/contact/',
        'cookies.html': '/en/cookies/',
        'cost.html': '/en/contact/',
        'disclaimer.html': '/en/disclaimer/',
        'doctors.html': '/en/doctors/',
        'grievance.html': '/en/grievance/',
        'hospitals.html#how-we-choose': '/en/hospitals/#how-we-choose',
        'hospitals.html': '/en/hospitals/',
        'how-it-works.html': '/en/how-it-works/',
        'medical-camps.html': '/en/contact/',
        'observerships.html': '/en/observerships/',
        'partnerships.html': '/en/partnerships/',
        'privacy.html': '/en/privacy/',
        'standards.html': '/en/standards/',
        'terms.html': '/en/terms/',
        'travel-visa.html': '/en/travel-visa/',
        'treatments.html': '/en/treatments/',
        'mailto:[PARTNERSHIPS-EMAIL]': 'mailto:contact@nuhavihealth.com',
    }
    
    # Replace links
    for old_href, new_href in link_map.items():
        body = body.replace(f'href="{old_href}"', f'href="{new_href}"')
    
    # 2. Page-specific replacements
    if src_file == 'contact.html':
        # Replace data-live link for Request a medical opinion
        body = re.sub(
            r'<a class="nh-card" href="#" data-live="1" title="Existing page on the live site"><p class="nh-card-kicker">Patients and families</p>',
            r'<a class="nh-card" href="/en/request-opinion/" data-live="1" title="Request a medical opinion"><p class="nh-card-kicker">Patients and families</p>',
            body
        )
        # Replace data-live link for Refer a patient
        body = re.sub(
            r'<a class="nh-card" href="#" data-live="1" title="Existing page on the live site"><p class="nh-card-kicker">Doctors</p>',
            r'<a class="nh-card" href="/en/request-opinion/?type=doctor" data-live="1" title="Refer a patient"><p class="nh-card-kicker">Doctors</p>',
            body
        )
        
    elif src_file == 'travel-visa.html':
        # Replace Request a medical opinion button
        body = body.replace(
            '<a class="nh-btn nh-btn-primary" href="#" data-live="1" title="Existing page on the live site">Request a medical opinion</a>',
            '<a class="nh-btn nh-btn-primary" href="/en/request-opinion/" data-live="1" title="Request a medical opinion">Request a medical opinion</a>'
        )
        
    elif src_file == 'standards.html':
        body = body.replace(
            '<a class="nh-btn nh-btn-ghost" href="#">Knowledge Centre</a>',
            '<a class="nh-btn nh-btn-ghost" href="/en/knowledge-centre/">Knowledge Centre</a>'
        )
        
    return body

for cfg in PAGES_CONFIG:
    src_path = os.path.join(SRC_DIR, cfg['src_file'])
    with open(src_path, 'r', encoding='utf-8') as f:
        raw_html = f.read()
    
    body_content = transform_html(raw_html, cfg['src_file'])
    
    target_dir = f"src/pages/en/{cfg['route']}"
    os.makedirs(target_dir, exist_ok=True)
    target_path = os.path.join(target_dir, 'index.astro')
    
    astro_file = f"""---
/**
 * src/pages/en/{cfg['route']}/index.astro
 * {cfg['title']}
 *
 * Integrated from Nuhavi Site Preview ({cfg['src_file']}).
 * Source of truth: Nuhavi Site Preview.zip
 */
import BaseLayout from '../../../layouts/BaseLayout.astro';
import '../../../styles/nuhavi-preview.css';

const pageTitle = "{cfg['title']}";
const pageDescription = "{cfg['desc']}";
---

<BaseLayout title={{pageTitle}} description={{pageDescription}} lang="en" dir="ltr">
{body_content}
</BaseLayout>
"""
    with open(target_path, 'w', encoding='utf-8') as f:
        f.write(astro_file)
        
    print(f"Generated {target_path} (length: {len(astro_file)})")

print("\nAll 10 pages successfully converted!")
