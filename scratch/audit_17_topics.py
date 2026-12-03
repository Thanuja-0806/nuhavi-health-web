import re, os, glob

# Parse videoLanguagesData.ts
with open('src/data/videoLanguagesData.ts', 'r', encoding='utf-8') as f:
    vld = f.read()

# Extract keys in videoSubtitleMappings
keys = re.findall(r'[\'"]([a-zA-Z0-9_-]+)[\'"]\s*:\s*\[', vld)
print('Mapping keys in videoSubtitleMappings:', keys)

# Check all VTT files
for k in keys:
    sub_dir = os.path.join('public', 'subtitles', k)
    if os.path.exists(sub_dir):
        vtts = [f for f in os.listdir(sub_dir) if f.endswith('.vtt')]
        print(f'{k}: {len(vtts)} vtt files in {sub_dir} -> {vtts}')
    else:
        print(f'{k}: Directory {sub_dir} DOES NOT EXIST')

# Check articles embedding MedicalVideoExplainer
print('\n=== Checking articles embedding MedicalVideoExplainer ===')
kc_articles = glob.glob('src/pages/en/knowledge-centre/**/*.astro', recursive=True)
embedded_count = 0
for a in kc_articles:
    with open(a, 'r', encoding='utf-8') as f:
        c = f.read()
        if 'MedicalVideoExplainer' in c:
            embedded_count += 1
            # print specialty and article
            rel = os.path.relpath(a, 'src/pages/en/knowledge-centre')
            print(f'Embedded in: {rel}')
print(f'Total Knowledge Centre articles embedding video: {embedded_count}')
