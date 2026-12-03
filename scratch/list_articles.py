import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# Parse knowledgeArticles
# Look for { slug: '...', title: '...', specialtySlug: '...' }
matches = re.findall(r"\{\s*slug:\s*'([^']+)',\s*specialtySlug:\s*'([^']+)',\s*title:\s*'([^']+)'", text)
print(f"Total articles in knowledgeArticles: {len(matches)}")
by_spec = {}
for slug, spec, title in matches:
    if spec not in by_spec:
        by_spec[spec] = []
    by_spec[spec].append((slug, title))

for spec, arts in sorted(by_spec.items()):
    print(f"\nSpecialty: {spec} ({len(arts)} articles)")
    for slug, title in arts:
        print(f"   - {slug}: {title}")
