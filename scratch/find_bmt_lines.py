with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    for art in ['art-087', 'art-089', 'art-091']:
        if f'"{art}"' in line:
            print(f'Line {i+1}: {line.strip()}')
            for j in range(i, min(len(lines), i+15)):
                print(f'  {j+1}: {lines[j].strip()}')
