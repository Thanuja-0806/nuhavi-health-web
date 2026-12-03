import os
import json

sub_dir = "public/subtitles"
topics = sorted(os.listdir(sub_dir))

manifest = {}
for t in topics:
    tdir = os.path.join(sub_dir, t)
    if os.path.isdir(tdir):
        files = sorted(os.listdir(tdir))
        manifest[t] = [f.replace('.vtt', '') for f in files if f.endswith('.vtt')]

print("Detected subtitle languages by topic:")
for t, langs in manifest.items():
    print(f"  '{t}': {langs}")

with open('scratch/subtitles_manifest.json', 'w', encoding='utf-8') as f:
    json.dump(manifest, f, indent=2)
