import re

def print_section(fname, slot_name):
    print(f"=== {fname} ({slot_name}) ===")
    with open(fname, 'r', encoding='utf-8') as f:
        c = f.read()
    idx = c.find(f'data-slot="{slot_name}"')
    if idx != -1:
        start = c.rfind('<section', 0, idx)
        end = c.find('</section>', idx) + 10
        print(c[start:end])
    else:
        print("Not found")

print_section('src/pages/en/how-it-works/index.astro', 'how-it-works')
print_section('src/pages/en/travel-visa/index.astro', 'travel-arrival')
