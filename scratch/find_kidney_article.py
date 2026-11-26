import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# Find articles with kidney or transplant in slug or title
pattern = r"{\s*id:\s*['\"]([^'\"]+)['\"].*?title:\s*['\"]([^'\"]+)['\"].*?specialtySlug:\s*['\"]([^'\"]+)['\"].*?slug:\s*['\"]([^'\"]+)['\"]"
matches = re.findall(pattern, text, re.DOTALL)
print(f"Total articles found: {len(matches)}")
for m in matches:
    art_id, title, spec_slug, slug = m
    if 'kidney' in title.lower() or 'kidney' in slug.lower() or 'transplant' in title.lower() or 'transplant' in slug.lower():
        print(f"ID: {art_id} | Specialty: {spec_slug} | Slug: {slug} | Title: {title}")
