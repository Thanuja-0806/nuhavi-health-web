import os, re

files = [
    'cookies.html', 'contact.html', 'disclaimer.html',
    'partnerships.html', 'observerships.html', 'standards.html',
    'terms.html', 'travel-visa.html', 'privacy.html', 'grievance.html'
]
src_dir = 'scratch/preview_source'

all_hrefs = set()
for fname in files:
    fpath = os.path.join(src_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    pg_start = html.find('<div class="nh-pg"')
    main_end = html.find('</main>')
    body = html[pg_start:main_end]
    
    hrefs = re.findall(r'href="([^"]*)"', body)
    for h in hrefs:
        all_hrefs.add((h, fname))

for h, f in sorted(all_hrefs):
    print(f'{h:35} (in {f})')
