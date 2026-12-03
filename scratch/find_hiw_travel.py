import glob, os

files = glob.glob('src/**/*.ts', recursive=True) + glob.glob('src/**/*.astro', recursive=True)
for f in files:
    with open(f, 'r', encoding='utf-8') as fp:
        c = fp.read()
        if 'hiw-' in c or 'travel-' in c:
            print(f, 'references hiw or travel')
