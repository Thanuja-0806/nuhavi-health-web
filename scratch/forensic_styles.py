import os, glob, re

preview_dir = r'c:\Users\91818\OneDrive\Desktop\nuhavi-health-web\scratch\preview'

files = [
    'cookies.html',
    'contact.html',
    'disclaimer.html',
    'partnerships.html',
    'observerships.html',
    'standards.html',
    'terms.html',
    'travel-visa.html',
    'privacy.html'
]

for fname in files:
    fpath = os.path.join(preview_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Extract all style blocks
    styles = re.findall(r'<style[^>]*>(.*?)</style>', html, re.S)
    print(f"=== {fname} ===")
    print(f"  Total length: {len(html)}")
    print(f"  Style tags: {len(styles)}")
    for i, s in enumerate(styles):
        print(f"    Style {i}: length {len(s)} chars, first line: {s.strip().splitlines()[0][:60]}")
