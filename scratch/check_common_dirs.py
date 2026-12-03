import os

targets = [
    r"c:\Users\91818\Downloads",
    r"c:\Users\91818\OneDrive\Desktop",
    r"c:\Users\91818\OneDrive\Desktop\nuhavi-health-web",
    r"c:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96"
]

for t in targets:
    if os.path.exists(t):
        print(f"\n--- Checking {t} ---")
        for f in os.listdir(t):
            if any(k in f.lower() for k in ['video', 'nuhavi', 'captions', 'subtitles', 'cabg', 'bariatric', 'weight']):
                print(" ", f)
