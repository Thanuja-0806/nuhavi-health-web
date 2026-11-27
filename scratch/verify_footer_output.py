with open('dist/en/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
pos = html.find('class="site-footer"')
end = html.find('</footer>')
footer_html = html[pos:end]

cols = re.findall(r'class="col-heading"[^>]*>(.*?)</h4>\s*<ul class="footer-link-list"[^>]*>(.*?)</ul>', footer_html, re.DOTALL)
print('Footer Navigation Columns in built dist/en/index.html:')
for h, links_block in cols:
    print(f'\n=== {h.strip()} ===')
    links = re.findall(r'href="([^"]*)"[^>]*>(.*?)</a>', links_block)
    for href, text in links:
        print(f'   {href:35} -> {text.strip()}')

# Check bottom legal row
bottom_m = re.search(r'class="footer-bottom-links"[^>]*>(.*?)</div>', footer_html, re.DOTALL)
if bottom_m:
    print('\n=== Bottom Legal Links ===')
    b_links = re.findall(r'href="([^"]*)"[^>]*>(.*?)</a>', bottom_m.group(1))
    for href, text in b_links:
        print(f'   {href:35} -> {text.strip()}')
