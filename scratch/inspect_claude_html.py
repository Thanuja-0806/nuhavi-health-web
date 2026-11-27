with open("scratch/claude_artifact.html", "r", encoding="utf-8") as f:
    html = f.read()

import re
print("Title:", re.findall(r'<title>(.*?)</title>', html))
# print meta tags
for m in re.findall(r'<meta[^>]*>', html):
    print("Meta:", m)

# search for "UyvnvXKWUjSJJvPv4aqRPD"
print("ID in html:", "UyvnvXKWUjSJJvPv4aqRPD" in html)
matches = [m.start() for m in re.finditer(r'UyvnvXKWUjSJJvPv4aqRPD', html)]
for idx in matches:
    print("Context around ID:", html[max(0, idx-100):min(len(html), idx+200)])
