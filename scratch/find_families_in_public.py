import re, json

with open("scratch/public_artifact.html", "r", encoding="utf-8") as f:
    text = f.read()

print(f"Total HTML length: {len(text)}")
matches = [m.start() for m in re.finditer(r'Families in India', text, re.IGNORECASE)]
print(f"Matches for 'Families in India': {len(matches)}")
for idx in matches:
    print("\n--- MATCH ---")
    print(text[max(0, idx-200):min(len(text), idx+600)])
