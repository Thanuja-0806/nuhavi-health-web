import re

with open('scratch/preview_source/contact.html', 'r', encoding='utf-8') as f:
    html = f.read()

m_main = re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
main_html = m_main.group(1).strip()
pg_pos = main_html.find('<div class="nh-pg"')
content_html = main_html[pg_pos:]

print('contact content length:', len(content_html))
print('Sections in contact.html:')
for s in re.findall(r'<section[^>]*>.*?</section>', content_html, re.DOTALL):
    s_class = re.search(r'class="([^"]*)"', s).group(1) if 'class=' in s else 'no-class'
    h2 = re.search(r'<h[1-3][^>]*>(.*?)</h[1-3]>', s)
    h_text = h2.group(1) if h2 else 'no heading'
    print(f'  Section: class="{s_class}" | heading: {h_text}')
    
forms = re.findall(r'<form[^>]*>', content_html)
print('Forms in contact.html:', forms)
links = re.findall(r'<a\s+[^>]*href="([^"]*)"[^>]*>(.*?)</a>', content_html)
print('Links in contact.html:')
for href, text in links:
    print(f'  {href:30} -> {text.strip()[:40]}')
