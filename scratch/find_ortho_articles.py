
import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

pattern = r'{\s*"id":\s*"([^"]+)",\s*"specialtySlug":\s*"orthopedics",\s*"specialtyTitle":\s*"[^"]*",\s*"slug":\s*"([^"]+)",\s*"title":\s*"([^"]+)"'
matches = re.findall(pattern, text)
print(f"Found {len(matches)} orthopedics articles:")
for m in matches:
    print(f"ID: {m[0]}, Slug: {m[1]}, Title: {m[2]}")
