with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    c = f.read()

import re
matches = re.findall(r'videoExplainer\s*:', c)
print('Total videoExplainer blocks in knowledgeData.ts:', len(matches))

srcs = re.findall(r'videoSrc\s*:\s*[\'"]([^\'"]+)[\'"]', c)
print('Unique video srcs in knowledgeData.ts:', len(set(srcs)))
for s in sorted(set(srcs)):
    print(' ', s)
