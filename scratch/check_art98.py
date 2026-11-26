with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('"id": "art-098"')
if idx != -1:
    print(text[idx:idx+800])
