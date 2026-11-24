import os, re

target_files = [
    'cookies.html', 'contact.html', 'disclaimer.html',
    'partnerships.html', 'observerships.html', 'standards.html',
    'terms.html', 'travel-visa.html', 'privacy.html', 'grievance.html'
]
src_dir = 'scratch/preview_source'

for fname in target_files:
    fpath = os.path.join(src_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Extract content of nh-pg
    # Note: travel-visa may have content before or after closing tag
    m = re.search(r'(<div class="nh-pg"[^>]*>.*?</section>\s*</div>)', html, re.DOTALL)
    if not m:
        # Fallback to search from <div class="nh-pg" to </main>
        start = html.find('<div class="nh-pg"')
        end = html.find('</main>')
        snippet = html[start:end].strip()
    else:
        snippet = m.group(1).strip()
    
    print(f'=== {fname} === (snippet length: {len(snippet)})')
    # Print the headings
    headings = re.findall(r'<(h[1-4])[^>]*>(.*?)</\1>', snippet, re.DOTALL)
    for tag, htext in headings[:5]:
        clean_h = re.sub(r'<[^>]+>', '', htext).strip()
        print(f'   <{tag}>: {clean_h}')
    if len(headings) > 5:
        print(f'   ... and {len(headings) - 5} more headings')
