import os, re

files = [
    'cookies.html', 'contact.html', 'disclaimer.html',
    'partnerships.html', 'observerships.html', 'standards.html',
    'terms.html', 'travel-visa.html', 'privacy.html', 'grievance.html'
]
src_dir = 'scratch/preview_source'

for fname in files:
    fpath = os.path.join(src_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # In each file, find where <div class="nh-pg" starts
    pg_start = html.find('<div class="nh-pg"')
    # Find where </main> is
    main_end = html.find('</main>')
    
    body_content = html[pg_start:main_end].strip()
    
    print(f'=== {fname} ===')
    print(f'  Starts with: {body_content[:80]}...')
    print(f'  Ends with: ...{body_content[-80:]}')
    print(f'  Length: {len(body_content)}')
