import os, re

with open('dist/en/about/index.html', 'r', encoding='utf-8') as f:
    html = f.read()

hrefs = re.findall(r'href="([^"]+\.css)"', html)
print('CSS files:', hrefs)
for h in hrefs:
    clean_h = h.lstrip('/')
    dist_p = os.path.join('dist', clean_h)
    if os.path.exists(dist_p):
        with open(dist_p, 'r', encoding='utf-8') as cf:
            c = cf.read()
            for part in c.split('}'):
                if 'nh-mv-statement' in part or ('nh-band' in part and 'p' in part) or ('nh-about' in part and 'p' in part):
                    print(f"[{h}] {part.strip()}}}")
                if part.strip().startswith('p{') or part.strip().startswith('p {'):
                    print(f"[{h}] GLOBAL P: {part.strip()}}}")
