with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as fp:
    lines = fp.readlines()

for i, line in enumerate(lines[:300]):
    if 'knowledgeArticles' in line:
        print(f'Line {i+1}: {line}')
        for k in range(i, i+30):
            print(f'  {k+1}: {lines[k]}', end='')
        break
