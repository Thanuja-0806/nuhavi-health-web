import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

matches = re.findall(r'videoSrc:\s*[\'"]([^\'"]+)[\'"]', text)
print('Unique videoSrc in knowledgeData:', set(matches))
