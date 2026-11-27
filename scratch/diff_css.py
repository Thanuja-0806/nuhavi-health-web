with open('src/styles/nuhavi-preview.css', 'r', encoding='utf-8') as f:
    shared = f.read()

with open('scratch/preview_latest/treatments.html', 'r', encoding='utf-8') as f:
    t_html = f.read()

style_start = t_html.find('/* Nuhavi page sections v1')
style_end = t_html.find('</style>', style_start)
t_style = t_html[style_start:style_end]

# Split into rules by '}'
rules = [r.strip() + '}' for r in t_style.split('}') if r.strip()]

print(f"Total rules in treatments.html: {len(rules)}")

missing_rules = []
for r in rules:
    # Get selector
    sel = r.split('{')[0].strip()
    if sel not in shared:
        missing_rules.append(r)

print(f"Missing selectors count: {len(missing_rules)}")
for m in missing_rules[:20]:
    print("  ", m[:100])
