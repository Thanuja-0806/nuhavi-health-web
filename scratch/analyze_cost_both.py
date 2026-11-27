import os, re

with open(r'scratch\preview_zip_v4\cost.html', 'r', encoding='utf-8') as f:
    cost_preview = f.read()

# Extract main content
m_start = cost_preview.find('<main>')
m_end = cost_preview.find('</main>') + 7
cost_preview_main = cost_preview[m_start:m_end]

# remove style
style_end = cost_preview_main.find('</style>')
if style_end != -1:
    cost_preview_clean = cost_preview_main[style_end+8:cost_preview_main.rfind('</main>')].strip()
else:
    cost_preview_clean = cost_preview_main

with open(r'scratch\cost_preview_clean.html', 'w', encoding='utf-8') as out:
    out.write(cost_preview_clean)

print("=== COST PREVIEW SECTIONS & HEADINGS ===")
headings = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', cost_preview_clean, re.DOTALL)
for tag, h in headings:
    clean_h = re.sub(r'<[^>]+>', '', h).strip()
    clean_h = ' '.join(clean_h.split())
    print(f"  <{tag}> {clean_h}")

print("\n=== CURRENT src/pages/en/cost/index.astro ===")
with open(r'src\pages\en\cost\index.astro', 'r', encoding='utf-8') as f:
    current_cost = f.read()

print("Length of current cost/index.astro:", len(current_cost))
c_headings = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', current_cost, re.DOTALL)
for tag, h in c_headings:
    clean_h = re.sub(r'<[^>]+>', '', h).strip()
    clean_h = ' '.join(clean_h.split())
    print(f"  <{tag}> {clean_h}")
