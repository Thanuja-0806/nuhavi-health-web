import json, re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    c = f.read()

slugs = [
    'what-is-coronary-artery-disease',
    'heart-attack-early-warning-signs-you-should-never-ignore',
    'heart-bypass-surgery-cabg-how-does-it-work'
]

for s in slugs:
    idx = c.find(f'"slug": "{s}"')
    if idx == -1:
        print(f"Slug not found: {s}")
        continue
    # find start of object
    start = c.rfind('{', 0, idx)
    # find sections within this article
    sec_idx = c.find('"sections":', idx)
    # let's find the headings of the sections
    end = c.find('"whenToConsult":', idx)
    art_text = c[idx:end]
    headings = re.findall(r'"heading":\s*"([^"]+)"', art_text)
    print(f"=== {s} ===")
    print("Section headings:")
    for h in headings:
        print(f"  - {h}")
