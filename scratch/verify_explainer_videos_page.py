with open('dist/en/videos/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

import re

# Count video tags in dist/en/videos/index.html
video_tags = re.findall(r'<video[^>]*id="([^"]+)"', html)
print('Video tag IDs found in /en/videos/:', video_tags)
assert len(video_tags) == 2, f"Expected 2 video tags (card + modal), found {len(video_tags)}"
assert 'cabg-card-player' in video_tags
assert 'modal-video-player' in video_tags

# Count 'Script ready, to be produced' occurrences
unproduced_count = html.count('Script ready, to be produced')
print(f"'Script ready, to be produced' count: {unproduced_count} (9 grid cards + 1 modal header + JSON payload)")

# Count 'Available to watch' occurrences
produced_count = html.count('Available to watch')
print(f"'Available to watch' badge count: {produced_count}")
assert produced_count >= 1

# Check all 3 cardiology articles still have the new video
art_paths = [
    'dist/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/index.html',
    'dist/en/knowledge-centre/cardiology/heart-attack-early-warning-signs-you-should-never-ignore/index.html',
    'dist/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/index.html'
]
for p in art_paths:
    with open(p, 'r', encoding='utf-8') as f:
        c = f.read()
        slug = p.split('/')[-2]
        has_new = 'nuhavi-cardiology-heart-bypass-surgery.mp4' in c
        print(f"Article [{slug}] has new video: {has_new}")
        assert has_new, f"Missing new video in {slug}"

print("\nALL PAGE VERIFICATIONS CONFIRMED SUCCESSFULLY!")
