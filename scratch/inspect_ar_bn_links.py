import re

def inspect_links(fname):
    with open(fname, 'r', encoding='utf-8') as f:
        c = f.read()
    links = re.findall(r'href=["\']([^"\']+)["\']', c)
    print(f'Links in {fname}:')
    for l in sorted(set(links)):
        print('  ', l)

inspect_links('scratch/ar_clean.html')
print('-' * 40)
inspect_links('scratch/bn_clean.html')
