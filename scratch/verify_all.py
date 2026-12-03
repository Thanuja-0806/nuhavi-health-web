import os
import re

with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# Find all occurrences of videoExplainer in articles
pattern = re.compile(
    r"slug:\s*['\"]([^'\"]+)['\"].*?title:\s*['\"]([^'\"]+)['\"].*?videoExplainer:\s*\{\s*title:\s*['\"]([^'\"]+)['\"],\s*duration:\s*['\"]([^'\"]+)['\"],\s*videoSrc:\s*['\"]([^'\"]+)['\"]",
    re.DOTALL
)

matches = pattern.findall(text)
print(f"Total matched articles with videoExplainer: {len(matches)}")

for slug, art_title, vid_title, duration, videoSrc in matches:
    # check if video exists
    vid_path = os.path.join('public', videoSrc.lstrip('/'))
    exists = os.path.exists(vid_path)
    print(f"Article: {slug}")
    print(f"  VideoSrc: {videoSrc} (Exists: {exists})")

print("\nChecking public/subtitles/ directory:")
sub_dirs = [d for d in os.listdir('public/subtitles') if os.path.isdir(os.path.join('public/subtitles', d))]
for d in sorted(sub_dirs):
    vtts = [f for f in os.listdir(os.path.join('public/subtitles', d)) if f.endswith('.vtt')]
    print(f"  {d}: {len(vtts)} tracks -> {', '.join(sorted(vtts))}")
