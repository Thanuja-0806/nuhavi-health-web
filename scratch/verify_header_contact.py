with open('dist/en/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re

# Find desktop nav
desktop_m = re.search(r'<nav class="desktop-nav"[^>]*>(.*?)</nav>', html, re.DOTALL)
if desktop_m:
    links = re.findall(r'<a\s+[^>]*href="([^"]*)"[^>]*>(.*?)</a>', desktop_m.group(1))
    print('Desktop Nav links in built HTML:')
    for h, t in links:
        t_clean = re.sub(r'<[^>]+>', '', t).strip()
        print(f'  {h:30} -> {t_clean}')

# Find mobile nav
mobile_m = re.search(r'<nav class="mobile-nav-links"[^>]*>(.*?)</nav>', html, re.DOTALL)
if mobile_m:
    m_links = re.findall(r'<a\s+[^>]*href="([^"]*)"[^>]*>(.*?)</a>', mobile_m.group(1))
    print('\nMobile Nav links in built HTML:')
    for h, t in m_links:
        t_clean = re.sub(r'<[^>]+>', '', t).strip()
        print(f'  {h:30} -> {t_clean}')
