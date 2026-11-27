with open(r'src\pages\en\doctors\index.astro', 'r', encoding='utf-8') as f:
    print('DOCTORS INDEX:')
    print(f.read()[:1000])

with open(r'src\pages\en\medical-camps\index.astro', 'r', encoding='utf-8') as f:
    print('\nMEDICAL CAMPS INDEX:')
    print(f.read()[:1000])
