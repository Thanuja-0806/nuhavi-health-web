with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re
for art_id in ['art-014', 'art-015']:
    pos = text.find(f'"id": "{art_id}"')
    if pos != -1:
        end = text.find('},', pos)
        print(f"=== {art_id} ===")
        print(text[pos:pos+600])
