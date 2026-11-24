import re

with open(r'scratch\preview_zip_v4\index.bn.html', 'r', encoding='utf-8') as f:
    bn_preview = f.read()

# Extract main content
m_start = bn_preview.find('<main>')
m_end = bn_preview.find('</main>') + 7
bn_preview_main = bn_preview[m_start:m_end]

style_end = bn_preview_main.find('</style>')
if style_end != -1:
    bn_clean = bn_preview_main[style_end+8:bn_preview_main.rfind('</main>')].strip()
else:
    bn_clean = bn_preview_main

with open(r'scratch\bn_clean.html', 'w', encoding='utf-8') as out:
    out.write(bn_clean)

print("BN clean length:", len(bn_clean))
print(bn_clean[:1200])

headings = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', bn_clean, re.DOTALL)
print(f"\nTotal headings in Bangla: {len(headings)}")
for tag, h in headings:
    clean = re.sub(r'<[^>]+>', '', h).strip()
    clean = ' '.join(clean.split())
    print(f"  <{tag}> {clean}")
