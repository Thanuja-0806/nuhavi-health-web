with open('dist/en/videos/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re
video_cards = re.findall(r'<video[^>]+>', html)
sources = re.findall(r'<source\s+src="([^"]+)"', html)

print(f"Total video elements in Videos page: {len(video_cards)}")
print(f"Total source elements: {len(sources)}")
for i, s in enumerate(sources, 1):
    print(f"  {i:02d}. {s}")
