import os, re

files = [
    'cookies.html', 'contact.html', 'disclaimer.html',
    'partnerships.html', 'observerships.html', 'standards.html',
    'terms.html', 'travel-visa.html', 'privacy.html', 'grievance.html'
]
src_dir = 'scratch/preview_source'

with open(os.path.join(src_dir, 'cookies.html'), 'r', encoding='utf-8') as f:
    s2 = re.findall(r'<style[^>]*>(.*?)</style>', f.read(), re.DOTALL)[2]

all_classes = set()
for fname in files:
    fpath = os.path.join(src_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    m_main = re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
    if m_main:
        classes = re.findall(r'class="([^"]*)"', m_main.group(1))
        for c in classes:
            for item in c.split():
                all_classes.add(item)

print(f'Total unique classes in main across all 10 pages: {len(all_classes)}')
missing_in_s2 = []
for c in sorted(all_classes):
    if f'.{c}' not in s2:
        missing_in_s2.append(c)

print('Classes not found as .class in Style 2:', missing_in_s2)
