import os, re

pages = [
    ('cookies', 'cookies.html'),
    ('contact', 'contact.html'),
    ('disclaimer', 'disclaimer.html'),
    ('partnerships', 'partnerships.html'),
    ('observerships', 'observerships.html'),
    ('standards', 'standards.html'),
    ('terms', 'terms.html'),
    ('travel-visa', 'travel-visa.html'),
    ('privacy', 'privacy.html'),
    ('grievance', 'grievance.html')
]

for route, fname in pages:
    fpath = os.path.join('scratch/preview_source', fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        orig = f.read()
    
    # Extract nh-pg from preview
    # Note: travel-visa also has a script after nh-pg
    m_orig = re.search(r'(<div class="nh-pg"[^>]*>.*?</section>\s*</div>)', orig, re.DOTALL)
    orig_nh = m_orig.group(1).strip() if m_orig else 'NOT FOUND'
    
    astro_path = f'src/pages/en/{route}/index.astro'
    if os.path.exists(astro_path):
        with open(astro_path, 'r', encoding='utf-8') as f:
            astro = f.read()
        m_astro = re.search(r'(<div class="nh-pg"[^>]*>.*?</section>\s*</div>)', astro, re.DOTALL)
        astro_nh = m_astro.group(1).strip() if m_astro else 'NOT FOUND'
    else:
        astro_nh = 'FILE NOT FOUND'
    
    print(f'=== {route} ===')
    print(f'  orig length : {len(orig_nh)}')
    print(f'  astro length: {len(astro_nh)}')
    print(f'  identical content? {orig_nh == astro_nh}')
