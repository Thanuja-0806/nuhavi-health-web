import os

print("=== VERIFYING DIST OUTPUT ===")

# 1. Check dist/videos/
dist_videos = 'dist/videos'
if not os.path.exists(dist_videos):
    print("FAIL: dist/videos does not exist!")
else:
    files = os.listdir(dist_videos)
    print(f"Total files in dist/videos: {len(files)}")
    
    mp4s = [f for f in files if f.endswith('.mp4')]
    caps = [f for f in files if f.startswith('cap-')]
    posters = [f for f in files if f.startswith('poster-')]
    
    print(f"  MP4 videos: {len(mp4s)} (expected 22)")
    print(f"  Caption files: {len(caps)} (expected >= 22)")
    print(f"  Posters: {len(posters)} (expected 2)")
    
    missing_mp4s = []
    for pfx in ['hiw', 'travel']:
        for l in ['en','hi','ar','bn','fr','es','pt','ru','sw','uz','so']:
            name = f"{pfx}-{l}.mp4"
            if name not in mp4s:
                missing_mp4s.append(name)
    if missing_mp4s:
        print("  FAIL: Missing MP4s:", missing_mp4s)
    else:
        print("  PASS: All 22 MP4 videos present in dist/videos!")

# 2. Check dist/en/how-it-works/index.html
hiw_path = 'dist/en/how-it-works/index.html'
with open(hiw_path, 'r', encoding='utf-8') as f:
    hiw_html = f.read()

print("\n=== How It Works Page Verification ===")
for check in [
    'id="v-hiw"',
    'id="lang-hiw"',
    'poster="/videos/poster-hiw.jpg"',
    'Your journey with Nuhavi',
    'value="en"',
    'value="ar"',
    'value="bn"',
    'value="hi"',
    'value="fr"',
    'value="es"',
    'value="pt"',
    'value="ru"',
    'value="sw"',
    'value="uz"',
    'value="so"',
    '/videos/hiw-en.mp4'
]:
    if check in hiw_html:
        print(f"  PASS: {check}")
    else:
        print(f"  FAIL: {check}")

# 3. Check dist/en/travel-visa/index.html
travel_path = 'dist/en/travel-visa/index.html'
with open(travel_path, 'r', encoding='utf-8') as f:
    travel_html = f.read()

print("\n=== Travel & Visa Page Verification ===")
for check in [
    'id="v-travel"',
    'id="lang-travel"',
    'poster="/videos/poster-travel.jpg"',
    'Coming to India for treatment',
    'value="en"',
    'value="ar"',
    'value="bn"',
    'value="hi"',
    'value="fr"',
    'value="es"',
    'value="pt"',
    'value="ru"',
    'value="sw"',
    'value="uz"',
    'value="so"',
    '/videos/travel-en.mp4'
]:
    if check in travel_html:
        print(f"  PASS: {check}")
    else:
        print(f"  FAIL: {check}")
