import os, re

target_files = [
    'cookies.html', 'contact.html', 'disclaimer.html',
    'partnerships.html', 'observerships.html', 'standards.html',
    'terms.html', 'travel-visa.html', 'privacy.html', 'grievance.html'
]
src_dir = r'c:\Users\91818\OneDrive\Desktop\nuhavi-health-web\scratch\preview_source'

for fname in target_files:
    fpath = os.path.join(src_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Extract the main tag
    main_m = re.search(r'<main[^>]*>(.*?)</main>', html, re.DOTALL)
    if not main_m:
        print(f'{fname}: NO MAIN')
        continue
    main_html = main_m.group(1).strip()
    
    # Look for links and preconnect inside main
    inner_links = re.findall(r'<link[^>]*>', main_html)
    # Check if nh-pg is there
    pg_m = re.search(r'<div class="nh-pg"[^>]*>', main_html)
    print(f'=== {fname} ===')
    print(f'  main_html length: {len(main_html)}')
    print(f'  inner links: {inner_links}')
    print(f'  nh-pg tag: {pg_m.group(0) if pg_m else "NOT FOUND"}')
    # Check if there are scripts or svgs inside main
    scripts = re.findall(r'<script[^>]*>(.*?)</script>', main_html, re.DOTALL)
    svgs = re.findall(r'<svg[^>]*>', main_html)
    print(f'  scripts in main: {len(scripts)}, svgs in main: {len(svgs)}')
