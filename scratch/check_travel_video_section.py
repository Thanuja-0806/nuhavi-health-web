with open('scratch/preview_source/travel-visa.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
pos = text.find('nh-video')
print('nh-video section context:')
print(text[pos - 50:pos + 700])
