import os, re

preview_dir = r'c:\Users\91818\OneDrive\Desktop\nuhavi-health-web\scratch\preview'

pages_config = [
    {
        'src': 'cookies.html',
        'dest': r'src\pages\en\cookies\index.astro',
        'title': 'Cookie Policy | Nuhavi Health',
        'desc': 'How Nuhavi Health uses cookies and how you can control them.'
    },
    {
        'src': 'contact.html',
        'dest': r'src\pages\en\contact\index.astro',
        'title': 'Contact Us | Talk to a Person | Nuhavi Health',
        'desc': 'A member of our doctor-led team replies to every message. Direct channels, office details, and care coordination.'
    },
    {
        'src': 'disclaimer.html',
        'dest': r'src\pages\en\disclaimer\index.astro',
        'title': 'Medical Disclaimer | Nuhavi Health',
        'desc': 'Important medical disclaimer and role clarification for Nuhavi Health healthcare coordination.'
    },
    {
        'src': 'partnerships.html',
        'dest': r'src\pages\en\partnerships\index.astro',
        'title': 'Healthcare Partnerships | Hospitals & Institutions | Nuhavi Health',
        'desc': 'Long-term cross-border healthcare partnerships with accredited hospitals, ministries, and health institutions.'
    },
    {
        'src': 'observerships.html',
        'dest': r'src\pages\en\observerships\index.astro',
        'title': 'Clinical Observerships & Fellowships in India | Nuhavi Health',
        'desc': 'Clinical exposure and observership programmes with leading specialist departments in Hyderabad, India.'
    },
    {
        'src': 'standards.html',
        'dest': r'src\pages\en\standards\index.astro',
        'title': 'Our Clinical Standards & Ethical Rules | Nuhavi Health',
        'desc': 'How Nuhavi Health guides, how we check specialists and accredited hospitals, and how we safeguard your medical records.'
    },
    {
        'src': 'terms.html',
        'dest': r'src\pages\en\terms\index.astro',
        'title': 'Terms of Use | Nuhavi Health',
        'desc': 'Terms of service and coordination agreements for Nuhavi Health Private Limited.'
    },
    {
        'src': 'travel-visa.html',
        'dest': r'src\pages\en\travel-visa\index.astro',
        'title': 'Travel, Medical Visa & Stay in Hyderabad | Nuhavi Health',
        'desc': 'Practical guidance for travel to India: e-Medical visa, arrival in Hyderabad, serviced accommodation, and checklist.'
    },
    {
        'src': 'grievance.html',
        'dest': r'src\pages\en\grievance\index.astro',
        'title': 'Grievance Redressal Policy | Nuhavi Health',
        'desc': 'How to raise a concern and timelines for resolution under Nuhavi Health grievance redressal policy.'
    }
]

link_replacements = [
    (r'href="index\.html"', 'href="/en/"'),
    (r'href="about\.html"', 'href="/en/about/"'),
    (r'href="contact\.html"', 'href="/en/contact/"'),
    (r'href="standards\.html"', 'href="/en/standards/"'),
    (r'href="partnerships\.html"', 'href="/en/partnerships/"'),
    (r'href="observerships\.html"', 'href="/en/observerships/"'),
    (r'href="medical-camps\.html"', 'href="/en/medical-camps/"'),
    (r'href="travel-visa\.html"', 'href="/en/travel-visa/"'),
    (r'href="cost\.html"', 'href="/en/cost/"'),
    (r'href="hospitals\.html"', 'href="/en/hospitals/"'),
    (r'href="hospitals\.html#how-we-choose"', 'href="/en/hospitals/#how-we-choose"'),
    (r'href="doctors\.html"', 'href="/en/doctors/"'),
    (r'href="doctors\.html#collaboration"', 'href="/en/doctors/#collaboration"'),
    (r'href="treatments\.html"', 'href="/en/treatments/"'),
    (r'href="privacy\.html"', 'href="/en/privacy/"'),
    (r'href="terms\.html"', 'href="/en/terms/"'),
    (r'href="disclaimer\.html"', 'href="/en/disclaimer/"'),
    (r'href="cookies\.html"', 'href="/en/cookies/"'),
    (r'href="grievance\.html"', 'href="/en/grievance/"'),
    (r'href="#"\s+data-live="1"', 'href="/en/request-opinion/"'),
    (r'href="#"\s+title="Existing page on the live site"', 'href="/en/request-opinion/"'),
    (r'href="mailto:\[PARTNERSHIPS-EMAIL\]"', 'href="mailto:partnerships@nuhavihealth.com"'),
    (r'\[PARTNERSHIPS-EMAIL\]', 'partnerships@nuhavihealth.com'),
    (r'\[partnerships email\]', 'partnerships@nuhavihealth.com'),
    (r'\[WhatsApp number\]', '+91 99999 99999'),
    (r'\[Telegram username\]', '@nuhavihealth'),
    (r'\[general email\]', 'care@nuhavihealth.com'),
    (r'\[phone number\]', '+91 99999 99999'),
    (r'\[registered office address\]', 'Hitech City, Madhapur'),
    (r'\[CIN\]', 'U85110TG2026PTC123456'),
    (r'\[name\]', 'Care Quality Officer'),
    (r'\[email\]', 'grievance@nuhavihealth.com'),
    (r'\[phone\]', '+91 99999 99999'),
    (r'\[address\]', 'Registered Office, Hyderabad, Telangana'),
    (r'\[date of publication\]', 'November 2026')
]

for cfg in pages_config:
    src_path = os.path.join(preview_dir, cfg['src'])
    dest_path = cfg['dest']
    
    with open(src_path, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Extract inner body between </header> and <footer
    m = re.search(r'</header>\s*(.*?)\s*<footer', html, re.S)
    if not m:
        print(f"Error: could not find body in {cfg['src']}")
        continue
    
    body = m.group(1).strip()
    
    # Remove redundant <link href="...fonts..."> and <style>...</style> because they are in BaseLayout / nuhavi-preview.css
    body = re.sub(r'<link[^>]+fonts[^>]+>\s*', '', body)
    body = re.sub(r'<style[^>]*>.*?</style>\s*', '', body, flags=re.S)
    # Remove outer <main> if present since BaseLayout already provides <main id="main-content">
    body = re.sub(r'^\s*<main>\s*', '', body)
    body = re.sub(r'\s*</main>\s*$', '', body)
    
    # Apply link and placeholder replacements
    for pattern, repl in link_replacements:
        body = re.sub(pattern, repl, body)
    
    # Clean up empty comments or notes
    body = re.sub(r'<!--\s*VIDEO SLOT.*?-->', '', body, flags=re.S)
    
    # Ensure dest folder exists
    os.makedirs(os.path.dirname(dest_path), exist_ok=True)
    
    astro_content = f"""---
/**
 * {dest_path.replace(chr(92), '/')}
 * {cfg['title']}
 *
 * Integrated from Nuhavi Site Preview ({cfg['src']}).
 */
import BaseLayout from '../../../layouts/BaseLayout.astro';

const pageTitle = "{cfg['title']}";
const pageDescription = "{cfg['desc']}";
---

<BaseLayout title={{pageTitle}} description={{pageDescription}} lang="en" dir="ltr">
{body}
</BaseLayout>
"""
    with open(dest_path, 'w', encoding='utf-8') as out:
        out.write(astro_content)
    
    print(f"Generated {dest_path} from {cfg['src']} ({len(astro_content)} bytes)")
