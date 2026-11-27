import os, re

def inspect(filename):
    with open(os.path.join('scratch', 'preview_latest', filename), 'r', encoding='utf-8') as f:
        html = f.read()

    classes = set()
    for c in re.findall(r'class=["\']([^"\']+)["\']', html):
        classes.update(c.split())
    
    # Filter out nav and foot classes
    page_classes = sorted([c for c in classes if not c.startswith('nhx-') and not c.startswith('nh-lang')])
    print(f"=== Page classes in {filename} ===")
    print(page_classes)

inspect('treatments.html')
print()
inspect('how-it-works.html')
