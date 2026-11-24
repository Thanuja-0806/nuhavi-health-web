import os, re

files = [
    'cookies.html', 'contact.html', 'disclaimer.html',
    'partnerships.html', 'observerships.html', 'standards.html',
    'terms.html', 'travel-visa.html', 'privacy.html', 'grievance.html'
]
src_dir = 'scratch/preview_source'

for fname in files:
    fpath = os.path.join(src_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    title = re.search(r'<title>(.*?)</title>', html).group(1)
    
    # Check images
    imgs = re.findall(r'<img[^>]*src="([^"]*)"[^>]*>', html)
    # Check all hrefs
    hrefs = set(re.findall(r'href="([^"#][^"]*)"', html))
    # Filter out external http
    internal_hrefs = [h for h in hrefs if not h.startswith('http') and not h.startswith('mailto:')]
    
    print(f'=== {fname} ===')
    print(f'  Title: {title}')
    print(f'  Images: {imgs}')
    print(f'  Internal links: {sorted(internal_hrefs)}')
