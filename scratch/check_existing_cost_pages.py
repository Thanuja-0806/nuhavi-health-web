import os

for path in ['src/pages/en/cost/oncology/index.astro', 'src/pages/en/how-it-works/costs-and-fees.astro']:
    print(f"=== {path} ===")
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
            print("".join(lines[:40]))
    else:
        print("Not found")
