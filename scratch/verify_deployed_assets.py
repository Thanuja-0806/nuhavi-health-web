import os, json

with open('scratch/all_17_mappings.json', 'r', encoding='utf-8') as f:
    mappings = json.load(f)

public_dir = os.path.abspath('public/videos')
dist_dir = os.path.abspath('dist/videos')

print(f"Verifying {len(mappings)} video mappings:")
all_ok = True
for m in mappings:
    v_pub = os.path.join(public_dir, m['dest_video'])
    p_pub = os.path.join(public_dir, m['poster'])
    v_dist = os.path.join(dist_dir, m['dest_video'])
    p_dist = os.path.join(dist_dir, m['poster'])
    
    ok = os.path.exists(v_pub) and os.path.exists(p_pub) and os.path.exists(v_dist) and os.path.exists(p_dist)
    if not ok:
        all_ok = False
        print(f"MISSING: {m['dest_video']} or {m['poster']}")
    else:
        v_size_mb = round(os.path.getsize(v_pub)/(1024*1024), 2)
        print(f"OK Video {m['num']:02d}: {m['dest_video']} ({v_size_mb} MB) | poster: {m['poster']}")

print(f"\nAll files verified in public/videos & dist/videos: {all_ok}")
