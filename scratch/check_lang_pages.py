import os

all_pages = []
for root, dirs, files in os.walk('src/pages'):
    for f in files:
        if f.endswith('.astro'):
            rel = os.path.relpath(os.path.join(root, f), 'src/pages')
            all_pages.append(rel.replace('\\', '/'))

print('Arabic pages:')
for p in sorted(all_pages):
    if p.startswith('ar/'):
        print(' ', p)

print('\nRussian pages:')
for p in sorted(all_pages):
    if p.startswith('ru/'):
        print(' ', p)

print('\nFrench pages:')
for p in sorted(all_pages):
    if p.startswith('fr/'):
        print(' ', p)

print('\nBangla pages:')
for p in sorted(all_pages):
    if p.startswith('bn/'):
        print(' ', p)
