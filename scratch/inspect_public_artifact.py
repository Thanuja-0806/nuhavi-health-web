with open("scratch/public_artifact.html", "r", encoding="utf-8") as f:
    text = f.read()

import re
print("Title:", re.findall(r'<title>(.*?)</title>', text))
# find all words with India or Doctor
print("Matches for 'India':", len(re.findall(r'India', text, re.I)))
print("Matches for 'Doctor':", len(re.findall(r'Doctor', text, re.I)))
print("Matches for 'Nuhavi':", len(re.findall(r'Nuhavi', text, re.I)))
print("Matches for 'Families':", len(re.findall(r'Families', text, re.I)))
print("Matches for 'Family':", len(re.findall(r'Family', text, re.I)))

# Check for JSON or NEXT_DATA
scripts = re.findall(r'<script[^>]*id="([^"]*)"[^>]*>(.*?)</script>', text, re.DOTALL)
print("Scripts with id:", [s[0] for s in scripts])
for s_id, s_content in scripts:
    print(f"Script {s_id}: {len(s_content)} chars")

all_scripts = re.findall(r'<script[^>]*>(.*?)</script>', text, re.DOTALL)
print(f"Total scripts: {len(all_scripts)}")
for i, s in enumerate(all_scripts):
    print(f"Script {i}: length {len(s)}")
    if len(s) > 100:
        print(f"  Start: {s[:150]}")
