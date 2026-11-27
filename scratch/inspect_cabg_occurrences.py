def inspect_slug(filepath, slug):
    print(f"=== {filepath} ===")
    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
        c = f.read()
    idx = 0
    while True:
        idx = c.find(slug, idx)
        if idx == -1:
            break
        print(f"Match at {idx}:")
        start = max(0, idx - 100)
        end = min(len(c), idx + 400)
        print(c[start:end])
        print("-" * 50)
        idx += len(slug)

inspect_slug('src/data/knowledgeData.ts', 'heart-bypass-surgery-cabg-how-does-it-work')
inspect_slug('src/data/specialtyArticlesData.ts', 'heart-bypass-surgery-cabg-how-does-it-work')
