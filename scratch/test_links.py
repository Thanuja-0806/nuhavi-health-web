import os, re
from urllib.parse import urlparse

routes = [
    'dist/en/cookies/index.html',
    'dist/en/contact/index.html',
    'dist/en/disclaimer/index.html',
    'dist/en/partnerships/index.html',
    'dist/en/observerships/index.html',
    'dist/en/standards/index.html',
    'dist/en/terms/index.html',
    'dist/en/travel-visa/index.html'
]

broken = []
total_links = 0

for r in routes:
    with open(r, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # find links
    links = re.findall(r'href=[\'"]([^\'"]*)[\'"]', html)
    for l in links:
        total_links += 1
        # Skip external or mailto or tel or anchors
        if l.startswith('http') or l.startswith('mailto:') or l.startswith('tel:') or l.startswith('#') or l.startswith('//'):
            continue
        
        # Internal path
        clean_path = l.split('#')[0].split('?')[0]
        if not clean_path:
            continue
        
        # Test if target file exists in dist
        target = os.path.join('dist', clean_path.lstrip('/'))
        if target.endswith('/') or not os.path.splitext(target)[1]:
            target_file = os.path.join(target, 'index.html')
        else:
            target_file = target
        
        if not os.path.exists(target_file):
            broken.append((r, l, target_file))

print(f"Checked {total_links} links across all 8 pages.")
if broken:
    print(f"Found {len(broken)} broken links:")
    for src, l, tgt in broken:
        print(f"  In {src}: {l} -> {tgt} (MISSING)")
else:
    print("ALL internal links across all 8 pages resolve to existing valid HTML files!")
