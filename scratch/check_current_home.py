with open(r'src\pages\en\index.astro', 'r', encoding='utf-8') as f:
    c = f.read()

print('Length of current src/pages/en/index.astro:', len(c))
print(c[:1500])
