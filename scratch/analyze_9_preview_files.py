import os, re
from html.parser import HTMLParser

target_files = [
    'cookies.html', 'contact.html', 'disclaimer.html',
    'partnerships.html', 'observerships.html', 'standards.html',
    'terms.html', 'travel-visa.html', 'privacy.html', 'grievance.html'
]
preview_dir = r'c:\Users\91818\OneDrive\Desktop\nuhavi-health-web\scratch\preview_latest'

for fname in target_files:
    fpath = os.path.join(preview_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    title_m = re.search(r'<title>(.*?)</title>', html, re.DOTALL)
    title = title_m.group(1).strip() if title_m else 'No title'
    
    scripts = re.findall(r'<script[^>]*>(.*?)</script>', html, re.DOTALL)
    forms = re.findall(r'<form[^>]*>(.*?)</form>', html, re.DOTALL)
    svgs = re.findall(r'<svg[^>]*>', html)
    
    # Find start and end of .nh-pg
    nh_pg_m = re.search(r'<div class="nh-pg"[^>]*>', html)
    if nh_pg_m:
        nh_pg_start = nh_pg_m.start()
        # Find closing tag before </main> or <footer>
        footer_pos = html.find('<footer')
        nh_pg_content = html[nh_pg_start:footer_pos] if footer_pos != -1 else html[nh_pg_start:]
    else:
        nh_pg_content = ''
        
    # Count sections in nh-pg
    sections = re.findall(r'<(?:section|header)[^>]*class="([^"]*)"', nh_pg_content)
    
    print(f'=== {fname} ===')
    print(f'  Title: {title}')
    print(f'  nh-pg found: {bool(nh_pg_m)}, len: {len(nh_pg_content)}')
    print(f'  Sections/Headers: {sections}')
    print(f'  Scripts: {len(scripts)}, Forms: {len(forms)}, SVGs: {len(svgs)}')
