import os, re

with open(r'scratch\preview_zip_v4\hospitals.html', 'r', encoding='utf-8') as f:
    hosp_preview = f.read()

# Extract main content
m_start = hosp_preview.find('<main>')
m_end = hosp_preview.find('</main>') + 7
hosp_preview_main = hosp_preview[m_start:m_end]

# remove style
style_end = hosp_preview_main.find('</style>')
if style_end != -1:
    hosp_preview_clean = hosp_preview_main[style_end+8:hosp_preview_main.rfind('</main>')].strip()
else:
    hosp_preview_clean = hosp_preview_main

with open(r'scratch\hospitals_preview_clean.html', 'w', encoding='utf-8') as out:
    out.write(hosp_preview_clean)

print("=== HOSPITALS PREVIEW CLEAN ===")
print(hosp_preview_clean)

print("\n=== CURRENT src/pages/en/hospitals/index.astro ===")
with open(r'src\pages\en\hospitals\index.astro', 'r', encoding='utf-8') as f:
    current_hosp = f.read()

print("Length of current hospitals/index.astro:", len(current_hosp))
print(current_hosp[:2000])
