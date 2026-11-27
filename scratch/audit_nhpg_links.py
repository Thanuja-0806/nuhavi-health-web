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
    
    pg_m = re.search(r'<div class="nh-pg"[^>]*>(.*?)</div>\s*</main>', html, re.DOTALL)
    if not pg_m:
        print(f'{fname}: nh-pg regex failed')
        continue
    pg_html = pg_m.group(1)
    
    links = re.findall(r'<a\s+[^>]*href="([^"]*)"[^>]*>(.*?)</a>', pg_html)
    print(f'=== {fname} ===')
    for h, t in links:
        t_clean = re.sub(r'<[^>]+>', '', t).strip()
        print(f'   {h:25} -> {t_clean[:40]}')
