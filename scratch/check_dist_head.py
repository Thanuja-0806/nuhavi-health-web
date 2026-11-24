with open('dist/en/cookies/index.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
links = re.findall(r'<link[^>]*>', text)
for l in links[:6]:
    print('Link in dist:', l)
