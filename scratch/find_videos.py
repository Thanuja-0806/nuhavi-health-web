with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if 'videoExplainer' in line or 'videoSrc' in line or 'MedicalVideo' in line:
        print(f"Line {i+1}: {line.strip()[:100]}")
