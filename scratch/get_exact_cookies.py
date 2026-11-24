with open('scratch/preview_source/cookies.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
m = re.search(r'(<div class="nh-pg"[^>]*>.*?</section>\s*</div>)', text, re.DOTALL)
print('Exact nh-pg content in cookies.html:')
print(m.group(1))
