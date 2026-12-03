import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as fp:
    c = fp.read()

# find all article slugs and titles
articles = re.findall(r'id:\s*[\'"]([^\'"]+)[\'"].*?slug:\s*[\'"]([^\'"]+)[\'"].*?specialtySlug:\s*[\'"]([^\'"]+)[\'"].*?title:\s*[\'"]([^\'"]+)[\'"]', c, re.DOTALL)
print(f'Total knowledge articles found: {len(articles)}')

topics = [
    ('cabg', 'cardiology', ['bypass', 'cabg']),
    ('angioplasty-stenting', 'cardiology', ['angioplasty', 'stent']),
    ('car-t-cell-therapy', 'oncology', ['car-t', 'car t']),
    ('chemo-radiation', 'oncology', ['chemotherapy', 'radiation']),
    ('deep-brain-stimulation', 'neurology', ['deep brain', 'dbs']),
    ('knee-hip-replacement', 'orthopedics', ['knee', 'hip', 'joint replacement']),
    ('mis-spine', 'spine-surgery', ['spine', 'minimally invasive']),
    ('ivf-embryo-transfer', 'fertility', ['ivf', 'embryo']),
    ('bone-marrow-transplant', 'hematology-bmt', ['bone marrow', 'bmt']),
    ('kidney-transplant', 'kidney-transplant', ['kidney']),
    ('liver-transplant', 'liver-transplant', ['liver']),
    ('weight-loss-surgery', 'bariatric-surgery', ['bariatric', 'weight']),
    ('hair-transplant', 'cosmetic-surgery', ['hair', 'fue']),
    ('dental-implants', 'dental', ['dental', 'implant']),
    ('cosmetic-surgery', 'cosmetic-surgery', ['cosmetic', 'plastic', 'rhinoplasty', 'liposuction']),
    ('laparoscopic-surgery', 'general-surgery', ['laparoscopic', 'hernia', 'gallbladder']),
    ('ayush-wellness', 'wellness', ['ayush', 'wellness', 'ayurveda'])
]

matches_found = {}
for top_id, spec_hint, keywords in topics:
    matches_found[top_id] = []
    for art_id, slug, spec, title in articles:
        text = (slug + ' ' + title).lower()
        if any(kw in text for kw in keywords):
            matches_found[top_id].append((art_id, spec, slug, title))

for top_id, matches in matches_found.items():
    print(f'\nTopic: {top_id} ({len(matches)} matches)')
    for m in matches[:3]:
        print(f'   {m[1]} / {m[2]} -> {m[3]}')
