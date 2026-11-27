import os, re

PAGES = ['cookies', 'contact', 'disclaimer', 'partnerships', 'observerships', 'standards', 'terms', 'travel-visa', 'privacy', 'grievance']

broken_links = []
for p in PAGES:
    html_path = f'dist/en/{p}/index.html'
    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Find all /en/... links
    links = re.findall(r'href="(/en/[^"#]*)"', html)
    for l in set(links):
        clean = l.rstrip('/')
        # Check if dist file exists
        dist_dest = f'dist{clean}/index.html'
        dist_root = f'dist{clean}.html'
        if not os.path.exists(dist_dest) and not os.path.exists(dist_root):
            broken_links.append((p, l))

print('Broken links count:', len(broken_links))
if broken_links:
    for src, link in broken_links:
        print(f'  {src} -> {link}')
else:
    print('All internal /en/ links resolve perfectly to generated HTML files!')
