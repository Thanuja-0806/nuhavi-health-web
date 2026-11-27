with open("scratch/chrome_rendered.html", "r", encoding="utf-8", errors="ignore") as f:
    text = f.read()

import re
print("Length:", len(text))
print("Contains 'Families':", "Families" in text)
print("Contains 'India':", "India" in text)
print("Contains 'Doctors':", "Doctors" in text)
print("Contains 'Nuhavi':", "Nuhavi" in text)

# Print any text inside tags
tags = re.findall(r'<p[^>]*>(.*?)</p>', text)
print("Paragraphs found:", len(tags))
for p in tags[:10]:
    print("  P:", p[:100])

h_tags = re.findall(r'<h[1-6][^>]*>(.*?)</h[1-6]>', text)
print("Headings found:", len(h_tags))
for h in h_tags:
    print("  H:", h)
