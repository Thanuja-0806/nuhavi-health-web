with open('src/pages/en/knowledge-centre/[specialty]/[slug].astro', 'r', encoding='utf-8') as f:
    text = f.read()

for i, l in enumerate(text.split('\n')):
    if 'videoExplainer' in l or 'MedicalVideoExplainer' in l:
        print(f"Line {i+1}: {l.strip()[:100]}")
