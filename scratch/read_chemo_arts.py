with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re

for art_id in ['art-014', 'art-015']:
    idx = text.find(f'\"id\": \"{art_id}\"')
    if idx != -1:
        print(f"=== {art_id} ===")
        print(text[idx:idx+1200])
