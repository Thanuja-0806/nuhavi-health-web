import os, re

p = r"C:\Users\91818\Downloads\index.html"
if os.path.exists(p):
    with open(p, "r", encoding="utf-8", errors="ignore") as f:
        text = f.read()
    print("Length of Downloads/index.html:", len(text))
    print("Contains 'Families in India':", "Families in India" in text)
    print("Contains 'For Families in India':", "For Families in India" in text)
    print("Contains 'For Doctors':", "For Doctors" in text)
    print("Contains 'For Referring Doctors':", "For Referring Doctors" in text)
    
    matches = [m.start() for m in re.finditer(r'Families in India', text, re.I)]
    print("Matches for 'Families in India':", len(matches))
    for m in matches:
        print("\n--- MATCH ---")
        print(text[max(0, m-200):min(len(text), m+1000)])
else:
    print("Does not exist!")
