with open('scratch/preview_source/travel-visa.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
pos = text.find('cost.html')
print('cost.html context:')
print(text[pos - 100:pos + 200])
