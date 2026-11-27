import re

def check_orig_hrefs(fname):
    with open(fname, 'r', encoding='utf-8') as f:
        c = f.read()
    links = re.findall(r'href=["\']([^"\']+)["\']', c)
    print(f'Original links in {fname}:')
    for l in sorted(set(links)):
        print('  ', l)

check_orig_hrefs('scratch/preview_zip_v4/index.ar.html')
print('-' * 40)
check_orig_hrefs('scratch/preview_zip_v4/index.bn.html')
