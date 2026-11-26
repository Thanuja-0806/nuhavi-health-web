with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = [m.start() for m in re.finditer(r'nuhavi-cardiology-heart-bypass-surgery\.mp4', text)]
for idx in matches:
    start = text.rfind('"id":', 0, idx)
    print(text[start:start+180])
