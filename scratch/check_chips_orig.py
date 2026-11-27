import re

with open('scratch/preview_zip_v4/index.ar.html', 'r', encoding='utf-8') as f:
    ar_chips = re.findall(r'<div class="nh-chips">([\s\S]*?)</div>', f.read())
    if ar_chips:
        print('AR Chips:')
        for link in re.findall(r'<a[^>]+href="([^"]+)"[^>]*>([^<]+)</a>', ar_chips[0]):
            print(' ', link)

with open('scratch/preview_zip_v4/index.bn.html', 'r', encoding='utf-8') as f:
    bn_chips = re.findall(r'<div class="nh-chips">([\s\S]*?)</div>', f.read())
    if bn_chips:
        print('BN Chips:')
        for link in re.findall(r'<a[^>]+href="([^"]+)"[^>]*>([^<]+)</a>', bn_chips[0]):
            print(' ', link)
