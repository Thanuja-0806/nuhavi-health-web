import os, re
from html.parser import HTMLParser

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
    
    # Extract nh-pg content from both
    orig_m = re.search(r'<div class="nh-pg"[^>]*>(.*?)(?:</div>\s*</main>|</div>\s*<script)', orig, re.DOTALL)
    built_m = re.search(r'<div class="nh-pg"[^>]*>(.*?)(?:</div>\s*</main>|</div>\s*<script|</div>\s*<!--\s*Global Footer)', built, re.DOTALL)
    
    orig_body = orig_m.group(1).strip() if orig_m else ''
    built_body = built_m.group(1).strip() if built_m else ''
    
    # Headings
    orig_h = re.findall(r'<(h[1-4])[^>]*>(.*?)</\1>', orig_body, re.DOTALL)
    built_h = re.findall(r'<(h[1-4])[^>]*>(.*?)</\1>', built_body, re.DOTALL)
    
    clean_orig_h = [(t, re.sub(r'<[^>]+>', '', c).strip()) for t, c in orig_h]
    clean_built_h = [(t, re.sub(r'<[^>]+>', '', c).strip()) for t, c in built_h]
    
    headings_match = clean_orig_h == clean_built_h
    
    # Sections count
    orig_sections = re.findall(r'<section[^>]*class="([^"]*)"', orig_body)
    built_sections = re.findall(r'<section[^>]*class="([^"]*)"', built_body)
    sections_match = orig_sections == built_sections
    
    # Cards count
    orig_cards = len(re.findall(r'class="[^"]*nh-card[^"]*"', orig_body))
    built_cards = len(re.findall(r'class="[^"]*nh-card[^"]*"', built_body))
    cards_match = orig_cards == built_cards
    
    print(f'=== {route.upper():14} (Source: {src_file}) ===')
    print(f'  Sections: {len(orig_sections)} vs {len(built_sections)} -> {"MATCH" if sections_match else "DIFF"}')
    print(f'  Headings: {len(clean_orig_h)} vs {len(clean_built_h)} -> {"MATCH" if headings_match else "DIFF"}')
    print(f'  Cards   : {orig_cards} vs {built_cards} -> {"MATCH" if cards_match else "DIFF"}')
    
    if not headings_match:
        print('  Heading diffs:')
        for i in range(max(len(clean_orig_h), len(clean_built_h))):
            oh = clean_orig_h[i] if i < len(clean_orig_h) else 'NONE'
            bh = clean_built_h[i] if i < len(clean_built_h) else 'NONE'
            if oh != bh:
                print(f'    Orig : {oh}')
                print(f'    Built: {bh}')
