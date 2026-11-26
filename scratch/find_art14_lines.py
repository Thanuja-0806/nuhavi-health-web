with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if '"id": "art-014"' in line or '"id": "art-015"' in line:
        print(f"Line {i+1}: {line.strip()}")
        for j in range(i, min(i+16, len(lines))):
            print(f"  {j+1}: {lines[j].strip()}")
