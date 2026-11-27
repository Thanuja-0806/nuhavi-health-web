with open(r'src\pages\en\hospitals\index.astro', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print("".join(lines[180:270]))
