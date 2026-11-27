p = r"C:\Users\91818\Downloads\index.html"
with open(p, "r", encoding="utf-8", errors="ignore") as f:
    text = f.read()

import re
print("Title:", re.findall(r'<title>(.*?)</title>', text))
h = re.findall(r'<h[1-4][^>]*>(.*?)</h[1-4]>', text)
print(f"Headings ({len(h)}):")
for item in h[:20]:
    print("  ", item[:80])
