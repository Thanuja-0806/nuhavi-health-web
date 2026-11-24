with open('scratch/preview_source/privacy.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
pos = text.find('<div class="nh-pg"')
main_end = text.find('</main>')
print('privacy.html length:', main_end - pos)
print('First 500 chars:')
print(text[pos:pos + 500])
print('Last 500 chars:')
print(text[main_end - 500:main_end])
