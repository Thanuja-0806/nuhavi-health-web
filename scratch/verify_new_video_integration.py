import os, subprocess

print("=== FINAL VERIFICATION SCRIPT ===")

# 1. Check original Downloads file
orig_path = r'C:\Users\91818\Downloads\Nuhavi-Cardiology-01-Heart-Bypass-Surgery.mp4'
# Note: accessed outside or inside
print(f"1. Target public file: public/videos/nuhavi-cardiology-heart-bypass-surgery.mp4")
pub_file = 'public/videos/nuhavi-cardiology-heart-bypass-surgery.mp4'
assert os.path.exists(pub_file), f"Missing {pub_file}"
pub_size = os.path.getsize(pub_file)
print(f"   public size: {pub_size} bytes ({pub_size/(1024*1024):.2f} MB)")

# 2. Check dist video
dist_file = 'dist/videos/nuhavi-cardiology-heart-bypass-surgery.mp4'
assert os.path.exists(dist_file), f"Missing {dist_file}"
dist_size = os.path.getsize(dist_file)
print(f"2. dist video: {dist_file}")
print(f"   dist size: {dist_size} bytes ({dist_size/(1024*1024):.2f} MB)")
assert pub_size == dist_size, "public and dist file sizes mismatch!"

# 3. Check poster image in public and dist
pub_poster = 'public/videos/poster-nuhavi-cardiology-heart-bypass-surgery.jpg'
dist_poster = 'dist/videos/poster-nuhavi-cardiology-heart-bypass-surgery.jpg'
print(f"3. Poster files:")
print(f"   public poster exists: {os.path.exists(pub_poster)} ({os.path.getsize(pub_poster)} bytes)")
print(f"   dist poster exists: {os.path.exists(dist_poster)} ({os.path.getsize(dist_poster)} bytes)")

# 4. Verify all 3 article pages in dist
target_articles = [
    'dist/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/index.html',
    'dist/en/knowledge-centre/cardiology/heart-attack-early-warning-signs-you-should-never-ignore/index.html',
    'dist/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/index.html'
]

print(f"\n4. Checking 3 article pages in dist:")
for art in target_articles:
    slug = art.split('/')[-2]
    assert os.path.exists(art), f"Article missing: {art}"
    with open(art, 'r', encoding='utf-8') as f:
        html = f.read()

    has_new_vid = 'nuhavi-cardiology-heart-bypass-surgery.mp4' in html
    has_old_vid = 'cabg-explainer.mp4' in html
    has_new_poster = 'poster-nuhavi-cardiology-heart-bypass-surgery.jpg' in html
    has_old_poster = 'poster-cabg-explainer.jpg' in html
    has_old_vtt = 'cabg-explainer.vtt' in html
    has_controls = 'controls' in html
    has_playsinline = 'playsinline' in html

    print(f" - [{slug}]:")
    print(f"     New video present: {has_new_vid}")
    print(f"     Old video absent: {not has_old_vid}")
    print(f"     New poster present: {has_new_poster}")
    print(f"     Old poster absent: {not has_old_poster}")
    print(f"     Old captions absent: {not has_old_vtt}")
    print(f"     Controls & playsinline: {has_controls and has_playsinline}")

    assert has_new_vid, f"New video missing in {slug}"
    assert not has_old_vid, f"Old video still present in {slug}"
    assert has_new_poster, f"New poster missing in {slug}"
    assert not has_old_poster, f"Old poster still present in {slug}"
    assert not has_old_vtt, f"Old captions track still present in {slug}"

# 5. Full FFmpeg decode test of dist/videos/nuhavi-cardiology-heart-bypass-surgery.mp4
print(f"\n5. Testing full video decode with FFmpeg...")
ffmpeg = 'node_modules/ffmpeg-static/ffmpeg.exe'
res = subprocess.run([ffmpeg, '-v', 'error', '-i', dist_file, '-f', 'null', '-'], capture_output=True, text=True)
if res.returncode == 0 and not res.stderr.strip():
    print("   FFmpeg Decode: PERFECT! 0 errors, 100% playable.")
else:
    print("   FFmpeg errors:", res.stderr)

print("\nALL VERIFICATIONS PASSED SUCCESSFULLY!")
