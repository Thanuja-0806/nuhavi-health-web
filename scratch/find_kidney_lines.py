with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    for art in ['art-097', 'art-098', 'art-102']:
        if f'"{art}"' in line:
            print(f'Line {i+1}: {line.strip()}')
            for j in range(i, min(len(lines), i+12)):
                print(f'  {j+1}: {lines[j].strip()}')
