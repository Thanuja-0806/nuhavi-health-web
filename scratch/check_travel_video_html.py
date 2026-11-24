with open('scratch/preview_source/travel-visa.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
pos = text.find('<figure class="nh-video"')
print('nh-video HTML markup:')
print(text[pos - 50:pos + 700])
