import os, re

with open('scratch/preview_source/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

m = re.search(r'<footer[^>]*>(.*?)</footer>', html, re.DOTALL)
if m:
    print('Preview Footer HTML:')
    print(m.group(1))
