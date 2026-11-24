import os

articles = [
    'dist/en/knowledge-centre/cardiology/what-is-coronary-artery-disease/index.html',
    'dist/en/knowledge-centre/cardiology/heart-attack-early-warning-signs-you-should-never-ignore/index.html',
    'dist/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/index.html'
]

checks = [
    "How Heart Bypass Surgery (CABG) Works",
    "90 seconds",
    "/videos/poster-cabg-explainer.jpg",
    "/videos/cabg-explainer.mp4",
    "/videos/cabg-explainer.vtt",
    'id="cabg-explainer-player"',
    'id="video-explainer"',
    "Video Narration & Storyboard Transcript",
    "Your heart is a muscle, and like every muscle it needs a steady supply of blood.",
    "Over time, fatty plaque can build up inside these arteries",
    "When several arteries are badly blocked, doctors may recommend bypass surgery.",
    "The surgeon uses a healthy blood vessel called a graft",
    "One end of the graft is attached above the blockage and the other end below it.",
    "Most patients spend a few days in hospital and recover over two to three months."
]

all_passed = True
for art in articles:
    print(f"=== Verifying {art} ===")
    if not os.path.exists(art):
        print(f"FAIL: File does not exist: {art}")
        all_passed = False
        continue
    with open(art, 'r', encoding='utf-8') as f:
        c = f.read()
    for chk in checks:
        if chk in c:
            print(f"  PASS: {chk[:45]}...")
        else:
            print(f"  FAIL: Missing {chk}")
            all_passed = False

print("\n" + "="*50)
print("FINAL CABG EXPLAINER VERIFICATION:", "ALL PASSED 100%" if all_passed else "SOME FAILED")
