with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if '"id": "art-077"' in l:
        for j in range(i-5, i+25):
            print(f"Line {j+1}: {lines[j].rstrip()}")
        break
