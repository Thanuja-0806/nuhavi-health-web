import os, re

files = ['index_clean.html', 'doctors_clean.html', 'medical-camps_clean.html']

for fn in files:
    with open(os.path.join('scratch', fn), 'r', encoding='utf-8') as f:
        html = f.read()

    links = re.findall(r'<a[^>]+href=["\']([^"\']*)["\'][^>]*>(.*?)</a>', html, re.DOTALL)
    print("=" * 60)
    print(f"LINKS IN {fn} ({len(links)} links):")
    print("=" * 60)
    for href, text in links:
        clean_text = re.sub(r'<[^>]+>', '', text).strip()
        print(f"  {clean_text[:40]:40} -> {href}")
