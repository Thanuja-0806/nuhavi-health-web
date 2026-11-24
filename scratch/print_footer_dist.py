with open('dist/en/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
print('Has footer tag:', '<footer' in html)
m = re.search(r'<footer[^>]*>', html)
print('Footer tag:', m.group(0) if m else 'None')
pos = html.find('<footer')
print(html[pos:pos+1500])
