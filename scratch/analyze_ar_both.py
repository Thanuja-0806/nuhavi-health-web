with open(r'scratch\preview_zip_v4\index.ar.html', 'r', encoding='utf-8') as f:
    ar_preview = f.read()

# Extract main content
m_start = ar_preview.find('<main>')
m_end = ar_preview.find('</main>') + 7
ar_preview_main = ar_preview[m_start:m_end]

style_end = ar_preview_main.find('</style>')
if style_end != -1:
    ar_clean = ar_preview_main[style_end+8:ar_preview_main.rfind('</main>')].strip()
else:
    ar_clean = ar_preview_main

with open(r'scratch\ar_clean.html', 'w', encoding='utf-8') as out:
    out.write(ar_clean)

print("AR clean length:", len(ar_clean))
print(ar_clean[:1200])

print("\n--- CURRENT src/pages/ar/index.astro ---")
with open(r'src\pages\ar\index.astro', 'r', encoding='utf-8') as f:
    cur_ar = f.read()
print("Current ar/index.astro length:", len(cur_ar))
print(cur_ar[:1000])
