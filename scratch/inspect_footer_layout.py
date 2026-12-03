with open('src/components/common/Footer.astro', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.findall(r'(<a[^>]+class="[^"]*logo[^"]*"[^>]*>.*?</a>)', text, re.DOTALL | re.IGNORECASE)
for m in matches[:2]:
    print("Footer logo markup:\n", m[:400])

with open('src/layouts/BaseLayout.astro', 'r', encoding='utf-8') as f:
    btext = f.read()

favs = re.findall(r'(<link[^>]+(?:icon|favicon)[^>]+>)', btext)
print("\nBaseLayout favicon tags:")
for fv in favs:
    print(" ", fv)
