with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if 'art-048' in l or 'art-046' in l or 'art-050' in l or 'minimally-invasive-spine' in l or 'videoExplainer' in l:
        print(f"Line {i+1}: {l.strip()[:100]}")
