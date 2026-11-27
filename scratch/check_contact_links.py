with open(r'scratch\preview_zip_latest\contact.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
print("WhatsApp/Telegram in contact.html:")
for m in re.finditer(r'(https?://(?:wa\.me|t\.me)[^"\']*)', c):
    print(" ", m.group(1))

with open(r'src\pages\en\contact\index.astro', 'r', encoding='utf-8') as f:
    c2 = f.read()
print("WhatsApp/Telegram in existing contact/index.astro:")
for m in re.finditer(r'(https?://(?:wa\.me|t\.me)[^"\']*)', c2):
    print(" ", m.group(1))
