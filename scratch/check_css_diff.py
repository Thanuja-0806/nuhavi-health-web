import os, re

with open('src/styles/nuhavi-preview.css', 'r', encoding='utf-8') as f:
    shared_css = f.read()

files = ['index.html', 'doctors.html', 'medical-camps.html']

for fn in files:
    fp = os.path.join('scratch', 'preview_zip_latest', fn)
    with open(fp, 'r', encoding='utf-8') as f:
        html = f.read()

    # find style block with "/* Nuhavi page sections"
    pos = html.find('/* Nuhavi page sections')
    if pos != -1:
        end_pos = html.find('</style>', pos)
        style_text = html[pos:end_pos]
        rules = [r.strip() + '}' for r in style_text.split('}') if r.strip()]
        missing = []
        for r in rules:
            sel = r.split('{')[0].strip()
            if sel not in shared_css:
                missing.append(sel)
        print(f"{fn}: Total rules in embedded CSS: {len(rules)}, missing selectors from shared_css: {len(missing)}")
        if missing:
            print("  Missing selectors:", missing[:10])
    else:
        print(f"{fn}: No 'Nuhavi page sections' style found!")
