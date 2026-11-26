with open('src/data/knowledgeData.ts', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        if 'art-014' in line or 'art-015' in line:
            print(f"Line {i+1}: {line.strip()}")
