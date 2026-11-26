import os

checks = [
    ("dist/videos/nuhavi-kidney-transplant.mp4", "Video MP4 file"),
    ("dist/videos/poster-nuhavi-kidney-transplant.jpg", "Poster image file"),
    ("dist/videos/nuhavi-kidney-transplant.vtt", "WebVTT captions file"),
    ("dist/en/videos/index.html", "Videos page"),
    ("dist/en/knowledge-centre/kidney-transplant/when-does-a-patient-need-a-kidney-transplant/index.html", "KC Art-097"),
    ("dist/en/knowledge-centre/kidney-transplant/kidney-transplant-procedure-explained/index.html", "KC Art-098"),
    ("dist/en/knowledge-centre/kidney-transplant/what-happens-during-kidney-transplant-surgery/index.html", "KC Art-102")
]

print("--- DIST VERIFICATION CHECKS ---")
for path, desc in checks:
    exists = os.path.exists(path)
    size = os.path.getsize(path) if exists else 0
    print(f"[{'PASS' if exists else 'FAIL'}] {desc} ({path}) - {size} bytes")

print("\n--- HTML CONTENT CHECKS ---")
for path, desc in checks[3:]:
    with open(path, 'r', encoding='utf-8') as f:
        html = f.read()
    has_video = "nuhavi-kidney-transplant.mp4" in html
    has_poster = "poster-nuhavi-kidney-transplant.jpg" in html
    has_vtt = "nuhavi-kidney-transplant.vtt" in html
    print(f"{desc}: video_in_html={has_video}, poster_in_html={has_poster}, vtt_in_html={has_vtt}")
