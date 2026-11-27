import re

with open('scratch/preview_zip_v4/index.ar.html', 'r', encoding='utf-8') as f:
    c = f.read()
    matches = [m.start() for m in re.finditer(r'nh-chip', c)]
    for idx in matches:
        print(c[idx-50:idx+300])
        print('='*50)
