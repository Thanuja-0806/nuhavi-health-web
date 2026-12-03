with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

import re

scripts = re.split(r'\n\s*\{\s*id:\s*[\'\"](script-\d+)[\'\"]', text)

print(f"Total split sections: {len(scripts)}")
for i in range(1, len(scripts), 2):
    s_id = scripts[i]
    content = scripts[i+1]
    
    title_m = re.search(r'title:\s*[\'\"]([^\'\"]+)[\'\"]', content)
    spec_m = re.search(r'specialtySlug:\s*[\'\"]([^\'\"]+)[\'\"]', content)
    prod_m = re.search(r'isProduced:\s*(true|false)', content)
    src_m = re.search(r'videoSrc:\s*[\'\"]([^\'\"]+)[\'\"]', content)
    
    title = title_m.group(1) if title_m else 'N/A'
    spec = spec_m.group(1) if spec_m else 'N/A'
    is_prod = prod_m.group(1) if prod_m else 'N/A'
    vsrc = src_m.group(1) if src_m else 'N/A'
    
    print(f"[{s_id}] {spec} | {title} | isProduced: {is_prod} | videoSrc: {vsrc}")
