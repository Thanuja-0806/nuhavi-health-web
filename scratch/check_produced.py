import re

with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# find each object block
blocks = text.split('"id":')
for b in blocks[1:]:
    id_val = b.split('"')[1]
    is_produced = 'true' in b.split('"isProduced":')[1].split(',')[0] if '"isProduced":' in b else False
    video_src = b.split('"videoSrc":')[1].split('"')[1] if '"videoSrc":' in b else ''
    print(f"ID: {id_val}, isProduced: {is_produced}, videoSrc: {video_src}")
