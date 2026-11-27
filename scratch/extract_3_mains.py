import os, re

files = ['index.html', 'doctors.html', 'medical-camps.html']

for fn in files:
    fp = os.path.join('scratch', 'preview_zip_latest', fn)
    with open(fp, 'r', encoding='utf-8') as f:
        html = f.read()

    main_start = html.find('<main>')
    main_end = html.find('</main>') + 7
    main_html = html[main_start:main_end]

    # In main_html, remove the <link> fonts and <style> block
    style_end = main_html.find('</style>')
    if style_end != -1:
        clean_body = main_html[style_end+8:main_html.rfind('</main>')].strip()
    else:
        clean_body = main_html

    out_name = fn.replace('.html', '_clean.html')
    with open(os.path.join('scratch', out_name), 'w', encoding='utf-8') as out:
        out.write(clean_body)

    print(f"Written scratch/{out_name} (Length: {len(clean_body)} chars)")
