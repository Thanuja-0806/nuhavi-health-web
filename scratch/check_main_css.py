with open('src/styles/global.css', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.findall(r'(?:#main-content|main)[^{]*\{[^}]*\}', text)
for m in matches:
    print('Found main CSS:')
    print(m)
