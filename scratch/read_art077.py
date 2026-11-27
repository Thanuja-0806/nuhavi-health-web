with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

start = text.find('"id": "art-077"')
if start != -1:
    print(text[start-20:start+1200])
