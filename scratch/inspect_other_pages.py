import glob, os, re

files = [
    'cookies.html',
    'disclaimer.html',
    'partnerships.html',
    'observerships.html',
    'standards.html',
    'terms.html',
    'travel-visa.html'
]

preview_dir = r'c:\Users\91818\OneDrive\Desktop\nuhavi-health-web\scratch\preview'

for fname in files:
    fpath = os.path.join(preview_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    m = re.search(r'(<div class="nh-pg".*?)(?=</main>|<footer|$)', html, re.S)
    if m:
        content = m.group(1).strip()
        h1 = re.search(r'<h1[^>]*>(.*?)</h1>', content, re.S)
        h1_text = re.sub(r'<[^>]+>', ' ', h1.group(1)).strip() if h1 else 'No H1'
        print(f"=== {fname} ({len(content)} chars) ===")
        print(f"  H1: {h1_text}")
        # Find all section headings
        h2s = re.findall(r'<h2[^>]*>(.*?)</h2>', content, re.S)
        print(f"  H2s: {[re.sub(r'<[^>]+>', '', h).strip() for h in h2s]}")
        # Check any links
        links = re.findall(r'href=[\'"]([^\'"]*)[\'"]', content)
        print(f"  Sample links: {list(set(links))[:5]}")
