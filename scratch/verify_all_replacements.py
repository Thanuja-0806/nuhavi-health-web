import os, json, re, subprocess

print("=== VERIFYING ALL 17 EXPLAINER SCRIPTS & VIDEO ASSETS ===")

public_dir = os.path.abspath('public/videos')

# 1. Check explainerScripts.ts

with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

matches = re.findall(r'\"id\":\s*\"(script-\d+)\"', text)
print(f"Total scripts in explainerScripts.ts: {len(matches)}")
assert len(matches) == 17, f"Expected 17 scripts, got {len(matches)}"

# Check videoSrc and posterSrc existence
video_srcs = re.findall(r'\"videoSrc\":\s*\"([^\"]+)\"', text)
poster_srcs = re.findall(r'\"posterSrc\":\s*\"([^\"]+)\"', text)

for v in video_srcs:
    rel = v.lstrip('/')
    p = os.path.join(public_dir, os.path.basename(rel))
    assert os.path.exists(p), f"Missing video: {p}"

for p_src in poster_srcs:
    rel = p_src.lstrip('/')
    p = os.path.join(public_dir, os.path.basename(rel))
    assert os.path.exists(p), f"Missing poster: {p}"

print("All 17 explainer scripts have valid existing video & poster files!")

# 2. Check knowledgeData.ts
with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    kd_text = f.read()

kd_videos = set(re.findall(r'\"videoSrc\":\s*\"([^\"]+)\"', kd_text))
print(f"\nUnique videoSrc entries in knowledgeData.ts: {len(kd_videos)}")
for v in kd_videos:
    rel = v.lstrip('/')
    p = os.path.join(public_dir, os.path.basename(rel))
    assert os.path.exists(p), f"Missing knowledge article video: {p}"
    print(f"  Valid: {v}")

print("\nAll knowledgeData video references exist and are valid!")
