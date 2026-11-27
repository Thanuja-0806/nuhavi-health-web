import re

with open("src/data/knowledgeData.ts", "r", encoding="utf-8") as f:
    content = f.read()

# Find all articles with specialtySlug: "oncology"
article_blocks = re.findall(r'\{\s*"id":\s*"(art-\d+)",\s*"specialtySlug":\s*"oncology".*?"title":\s*"(.*?)",\s*"readingTime":\s*"(.*?)".*?"slug":\s*"(.*?)"', content, re.DOTALL)

print(f"Found {len(article_blocks)} oncology articles:")
for art_id, title, rtime, slug in article_blocks:
    print(f"  {art_id}: '{title}' (slug: {slug})")
