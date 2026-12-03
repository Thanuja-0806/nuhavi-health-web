with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as fp:
    lines = fp.readlines()

count = 0
for idx, line in enumerate(lines):
    if 'videoExplainer:' in line:
        count += 1
        print(f'Line {idx+1}: {line.strip()}')
print(f'Total articles with videoExplainer set: {count}')
