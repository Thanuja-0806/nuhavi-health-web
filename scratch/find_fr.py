with open('dist/en/cookies/index.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.findall(r'href=[\'"][^\'"]*\/fr\/[^\'"]*[\'"]', text)
print('Matches with /fr/:', set(matches))
