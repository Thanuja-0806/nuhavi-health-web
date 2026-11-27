import re

with open('scratch/preview_source/cookies.html', 'r', encoding='utf-8') as f:
    s2 = re.findall(r'<style[^>]*>(.*?)</style>', f.read(), re.DOTALL)[2]

# Split by }
rules = s2.split('}')
non_nh_pg = []
for r in rules:
    r = r.strip()
    if not r or r.startswith('@keyframes') or r.startswith('@media'):
        continue
    # Extract selector
    if '{' in r:
        selector = r.split('{')[0].strip()
        # Check subselectors
        for sub in selector.split(','):
            sub = sub.strip()
            if not sub.startswith('.nh-pg') and not sub.startswith(':root') and not sub.startswith('[dir="rtl"] .nh-pg'):
                non_nh_pg.append(sub)

print('Non-.nh-pg selectors in Style 2:', set(non_nh_pg))
