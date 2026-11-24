with open('dist/en/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
m = re.search(r'<footer[^>]*>(.*?)</footer>', html, re.DOTALL)
if m:
    # Print all col-headings and their links
    cols = re.findall(r'<div class="footer-nav-col">(.*?)</div>', m.group(1), re.DOTALL)
    for i, c in enumerate(cols):
        h = re.search(r'<h4[^>]*>(.*?)</h4>', c)
        h_text = h.group(1) if h else 'No heading'
        links = re.findall(r'<a[^>]*href="([^"]*)"[^>]*>(.*?)</a>', c)
        print(f'Col {i+1}: {h_text}')
        for href, text in links:
            print(f'   {href} -> {text.strip()}')
