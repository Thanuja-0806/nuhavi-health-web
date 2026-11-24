with open('dist/en/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
pos = html.find('class="site-footer"')
end = html.find('</footer>')
footer_html = html[pos:end]

cols = re.findall(r'class="col-heading"[^>]*>(.*?)</h4>\s*<ul class="footer-link-list"[^>]*>(.*?)</ul>', footer_html, re.DOTALL)
for h, links_block in cols:
    print('=== Heading:', h.strip())
    links = re.findall(r'href="([^"]*)"[^>]*>(.*?)</a>', links_block)
    for href, text in links:
        print(f'   {href:35} -> {text.strip()}')
