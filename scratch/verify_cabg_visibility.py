import os, re

files = [
    'dist/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/index.html',
    'dist/en/knowledge-centre/cardiology/heart-attack-early-warning-signs-you-should-never-ignore/index.html',
    'dist/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/index.html'
]

for fpath in files:
    assert os.path.exists(fpath), f"File {fpath} does not exist!"
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()

    slug = fpath.split('/')[-2]
    print(f"\n==================== {slug} ====================")
    
    # 1. Section presence
    has_sec = '<section class="article-video-explainer-section" id="video-explainer"' in html
    print(f"1. Explainer Section: {has_sec}")
    
    # 2. Card presence
    has_card = 'class="medical-video-explainer-card' in html
    print(f"2. Explainer Card: {has_card}")
    
    # 3. Video tag with controls and playsinline
    has_video = '<video id="cabg-explainer-player"' in html
    has_controls = 'controls' in html
    has_playsinline = 'playsinline' in html
    has_no_autoplay = 'autoplay' not in html[html.find('<video'):html.find('</video>')]
    print(f"3. Video Element: exists={has_video}, controls={has_controls}, playsinline={has_playsinline}, no_autoplay={has_no_autoplay}")
    
    # 4. Poster
    has_poster = 'poster="/videos/poster-cabg-explainer.jpg"' in html
    print(f"4. Poster Source: {has_poster}")
    
    # 5. Video Source
    has_src = '<source src="/videos/cabg-explainer.mp4" type="video/mp4"' in html
    print(f"5. Video Source: {has_src}")
    
    # 6. Captions
    has_track = '<track kind="captions" src="/videos/cabg-explainer.vtt"' in html
    print(f"6. Captions Track: {has_track}")
    
    # 7. Transcript Accordion
    has_transcript = '<details class="explainer-transcript-accordion"' in html
    print(f"7. Transcript Accordion: {has_transcript}")
    
    # 8. Check TOC link
    has_toc = 'href="#video-explainer"' in html
    print(f"8. TOC Link: {has_toc}")

    # Check for any hiding CSS
    hiding_rules = re.findall(r'(#video-explainer|\.article-video-explainer-section|\.medical-video-explainer-card|\.explainer-video-stage|\.explainer-video-element)\s*\{[^}]*display\s*:\s*none', html)
    print(f"9. Any display:none applied: {hiding_rules}")

print("\nAsset files check:")
for asset in ['public/videos/cabg-explainer.mp4', 'public/videos/poster-cabg-explainer.jpg', 'public/videos/cabg-explainer.vtt',
              'dist/videos/cabg-explainer.mp4', 'dist/videos/poster-cabg-explainer.jpg', 'dist/videos/cabg-explainer.vtt']:
    exists = os.path.exists(asset)
    size = os.path.getsize(asset) if exists else 0
    print(f" - {asset}: exists={exists}, size={size} bytes")
