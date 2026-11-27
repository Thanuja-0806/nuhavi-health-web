with open('scratch/preview_source/travel-visa.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
pos = text.find('nh-video-dur')
print('nh-video-dur context:')
print(text[pos - 100:pos + 200])
