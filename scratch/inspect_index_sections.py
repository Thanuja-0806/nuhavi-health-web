import re

with open(r'scratch\index_clean.html', 'r', encoding='utf-8') as f:
    c = f.read()

# Let's inspect each section
sections = re.findall(r'<section[^>]*class=["\']([^"\']*)["\'][^>]*>(.*?)</section>', c, re.DOTALL)
print(f"Total sections found: {len(sections)}")

header_match = re.search(r'<header[^>]*class=["\']([^"\']*)["\'][^>]*>(.*?)</header>', c, re.DOTALL)
if header_match:
    print("\n--- HEADER ---")
    print(header_match.group(2)[:500])

for i, (cls, s_body) in enumerate(sections):
    print(f"\n--- SECTION {i+1} (class: {cls}) ---")
    # find h2 or h3
    hs = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', s_body, re.DOTALL)
    for tag, t in hs:
        clean = re.sub(r'<[^>]+>', '', t).strip()
        print(f"  <{tag}>: {clean}")
    # preview some text
    first_p = re.search(r'<p[^>]*>(.*?)</p>', s_body, re.DOTALL)
    if first_p:
        clean_p = re.sub(r'<[^>]+>', '', first_p.group(1)).strip()
        print(f"  First <p>: {clean_p[:120]}")
