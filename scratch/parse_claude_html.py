import re, json

with open("scratch/claude_artifact.html", "r", encoding="utf-8") as f:
    html = f.read()

print("HTML length:", len(html))
# Check if there is next_data or script tags
scripts = re.findall(r'<script[^>]*>(.*?)</script>', html, re.DOTALL)
print("Found", len(scripts), "script tags")

for idx, s in enumerate(scripts):
    if "Families" in s or "artifact" in s.lower() or "content" in s:
        print(f"Script {idx} length: {len(s)}")
        # Check if json
        if "{" in s:
            try:
                # search for "For Families in India"
                m = re.search(r'For Families in India.*', s)
                if m:
                    print("Found mention in script", idx, ":", m.group(0)[:200])
            except:
                pass

# Let's search raw html for "Families"
m = re.findall(r'.{0,100}Families.{0,100}', html)
print("Raw matches for 'Families':", len(m))
for match in m[:10]:
    print("  ->", match.strip())
