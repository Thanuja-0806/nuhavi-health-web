with open('src/styles/nuhavi-preview.css', 'r', encoding='utf-8') as f:
    c = f.read()

import re
print("Matches for font-family or rtl:")
for line in c.split('\n'):
    if 'rtl' in line.lower() or 'arabic' in line.lower() or 'bengali' in line.lower() or 'lang=' in line.lower():
        print(line[:120])
