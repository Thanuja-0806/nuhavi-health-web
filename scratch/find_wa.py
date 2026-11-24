import glob, re

for f in glob.glob('src/**/*.astro', recursive=True):
    with open(f, 'r', encoding='utf-8') as fl:
        c = fl.read()
        m = re.findall(r'https?://(?:wa\.me|t\.me)[^\s"\'<>]+', c)
        if m:
            print(f, m)
