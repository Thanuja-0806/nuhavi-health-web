import re

with open('scratch/preview_source/travel-visa.html', 'r', encoding='utf-8') as f:
    html = f.read()

scripts = re.findall(r'<script[^>]*>(.*?)</script>', html, re.DOTALL)
print('Scripts in travel-visa.html:', len(scripts))
for i, s in enumerate(scripts):
    print(f'--- Script {i} ---')
    print(s)

svgs = re.findall(r'<svg[^>]*>.*?</svg>', html, re.DOTALL)
print('SVGs in travel-visa.html:', len(svgs))
for i, s in enumerate(svgs):
    print(f'--- SVG {i} len {len(s)} ---')
    print(s[:200])
