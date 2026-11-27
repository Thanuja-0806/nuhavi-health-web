import os, re

target_files = [
    'cookies.html', 'contact.html', 'disclaimer.html',
    'partnerships.html', 'observerships.html', 'standards.html',
    'terms.html', 'travel-visa.html', 'privacy.html', 'grievance.html'
]
src_dir = r'c:\Users\91818\OneDrive\Desktop\nuhavi-health-web\scratch\preview_source'

for fname in target_files:
    fpath = os.path.join(src_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    m_main = re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
    m_pg = re.search(r'<div class="nh-pg"[^>]*>', html)
    
    main_len = len(m_main.group(1)) if m_main else -1
    pg_start = m_pg.start() if m_pg else -1
    
    # Find the footer
    footer_pos = html.find('<footer')
    
    print(f'{fname:18} : main_found={bool(m_main)}, pg_start={pg_start}, footer_pos={footer_pos}')
