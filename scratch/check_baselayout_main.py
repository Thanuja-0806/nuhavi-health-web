with open('src/layouts/BaseLayout.astro', 'r', encoding='utf-8') as f:
    text = f.read()

import re
pos = text.find('id="main-content"')
print('Around main-content:')
print(text[pos - 150:pos + 300])
