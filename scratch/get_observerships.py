with open(r'scratch\preview\observerships.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
body = re.search(r'(<div class="nh-pg".*?)(?=</main>|<footer|$)', text, re.S).group(1)
print(body)
