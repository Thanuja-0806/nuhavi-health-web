import os
import re

search_patterns = [
    r'nhx-logo',
    r'header-logo',
    r'footer-logo',
    r'logo',
]

root_dir = r"c:\Users\91818\OneDrive\Desktop\nuhavi-health-web\src"

matches = []
for dirpath, dirnames, filenames in os.walk(root_dir):
    for f in filenames:
        if f.endswith(('.astro', '.ts', '.tsx', '.js', '.jsx', '.css', '.html')):
            path = os.path.join(dirpath, f)
            try:
                with open(path, 'r', encoding='utf-8') as file:
                    content = file.read()
                    for line_no, line in enumerate(content.splitlines(), 1):
                        if any(re.search(pat, line, re.IGNORECASE) for pat in ['nhx-logo', 'logo-mark', 'logo-text', 'NUHAVI<span>HEALTH</span>']):
                            matches.append((path, line_no, line.strip()))
            except Exception as e:
                pass

print(f"Total matching lines found: {len(matches)}")
for path, line_no, line in matches[:40]:
    rel_path = os.path.relpath(path, root_dir)
    print(f"{rel_path}:{line_no} -> {line}")
