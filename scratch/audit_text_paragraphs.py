import os, re

PAGES = [
    ('cookies', 'cookies.html'),
    ('contact', 'contact.html'),
    ('disclaimer', 'disclaimer.html'),
    ('partnerships', 'partnerships.html'),
    ('observerships', 'observerships.html'),
    ('standards', 'standards.html'),
    ('terms', 'terms.html'),
    ('travel-visa', 'travel-visa.html'),
    ('privacy', 'privacy.html'),
    ('grievance', 'grievance.html')
]

for route, src_file in PAGES:
    preview_path = f'scratch/preview_source/{src_file}'
    dist_path = f'dist/en/{route}/index.html'
    
    with open(preview_path, 'r', encoding='utf-8') as f:
        orig = f.read()
    with open(dist_path, 'r', encoding='utf-8') as f:
        built = f.read()
    
    orig_m = re.search(r'<div class="nh-pg"[^>]*>(.*?)(?:</div>\s*</main>|</div>\s*<script)', orig, re.DOTALL)
    built_m = re.search(r'<div class="nh-pg"[^>]*>(.*?)(?:</div>\s*</main>|</div>\s*<script|</div>\s*<!--\s*Global Footer)', built, re.DOTALL)
    
    orig_body = orig_m.group(1).strip() if orig_m else ''
    built_body = built_m.group(1).strip() if built_m else ''
    
    # Strip HTML tags and normalize whitespace
    orig_text = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', orig_body)).strip()
    built_text = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', built_body)).strip()
    
    # Compare text lengths and sample
    len_diff = abs(len(orig_text) - len(built_text))
    
    print(f'=== {route.upper():14} ===')
    print(f'  Text Length: orig {len(orig_text)} vs built {len(built_text)} (diff: {len_diff})')
    print(f'  Match: {orig_text == built_text}')
    if orig_text != built_text:
        # Find where they first differ
        for i in range(min(len(orig_text), len(built_text))):
            if orig_text[i] != built_text[i]:
                print(f'  Diff at char {i}:')
                print('    Orig :', orig_text[max(0, i-20):i+40])
                print('    Built:', built_text[max(0, i-20):i+40])
                break
