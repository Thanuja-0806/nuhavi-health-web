with open("scratch/chrome_dump.html", "r", encoding="utf-8", errors="ignore") as f:
    text = f.read()

import re
print("Length of chrome_dump.html:", len(text))
print("Contains 'Families':", "Families" in text)
print("Contains 'India':", "India" in text)
print("Contains 'Doctors':", "Doctors" in text)

matches = [m.start() for m in re.finditer(r'Families', text, re.I)]
print("Families matches:", len(matches))
for m in matches[:5]:
    print("Match:", text[max(0, m-100):min(len(text), m+200)])
