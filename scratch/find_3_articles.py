import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    c = f.read()

slugs = [
    'what-is-coronary-artery-disease',
    'heart-attack-early-warning-signs-you-should-never-ignore',
    'heart-bypass-surgery-cabg-how-does-it-work'
]

for s in slugs:
    pos = c.find(f"slug: '{s}'")
    if pos != -1:
        print(f"Found slug '{s}' at pos {pos}")
        # print title and some surrounding text
        print(c[pos:pos+300])
        print("="*50)
    else:
        print(f"NOT FOUND: {s}")
