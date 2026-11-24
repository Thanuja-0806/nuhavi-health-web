import os

css_dir = 'dist/_astro'
css_files = [f for f in os.listdir(css_dir) if f.endswith('.css')]
print('CSS files in dist/_astro:', css_files)

for p in ['cookies', 'contact', 'disclaimer', 'partnerships', 'observerships', 'standards', 'terms', 'travel-visa', 'privacy', 'grievance']:
    html_path = f'dist/en/{p}/index.html'
    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
    
    # Replace href="/_astro/ with href="../../_astro/
    # And href="/favicon with href="../../favicon
    fixed_html = html.replace('href="/_astro/', 'href="../../_astro/')
    fixed_html = fixed_html.replace('href="/favicon', 'href="../../favicon')
    
    # Save a file-safe copy: dist/en/<p>/local_view.html
    local_path = f'dist/en/{p}/local_view.html'
    with open(local_path, 'w', encoding='utf-8') as f:
        f.write(fixed_html)
        
    print(f'Created {local_path} for disk inspection')
