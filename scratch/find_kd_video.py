with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as fp:
    lines = fp.readlines()

for idx, line in enumerate(lines):
    if 'videoExplainer' in line:
        print(f'Line {idx+1}: {line.strip()}')
        for j in range(max(0, idx-5), min(len(lines), idx+15)):
            print(f'  {j+1}: {lines[j].strip()}')
        break
