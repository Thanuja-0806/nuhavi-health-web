import os, re

files = ['index.html', 'doctors.html', 'medical-camps.html']

for fn in files:
    fp = os.path.join('scratch', 'preview_zip_latest', fn)
    with open(fp, 'r', encoding='utf-8') as f:
        html = f.read()

    print("=" * 60)
    print(f"FILE: {fn} (Size: {len(html)} bytes)")
    print("=" * 60)

    # Title
    m_title = re.search(r'<title>(.*?)</title>', html, re.DOTALL)
    print("TITLE:", m_title.group(1).strip() if m_title else "None")

    # Meta description
    m_desc = re.search(r'<meta\s+name=["\']description["\']\s+content=["\'](.*?)["\']', html)
    print("META DESC:", m_desc.group(1).strip() if m_desc else "None")

    # Embedded styles
    styles = re.findall(r'<style>(.*?)</style>', html, re.DOTALL)
    print(f"Number of <style> blocks: {len(styles)}")
    for i, s in enumerate(styles):
        print(f"  Style block {i+1}: {len(s)} bytes")
        if '/* Nuhavi page sections' in s:
            print("    Contains /* Nuhavi page sections")

    # Find main tag
    main_start = html.find('<main')
    main_end = html.find('</main>')
    if main_start != -1 and main_end != -1:
        main_content = html[main_start:main_end+7]
        print(f"<main> block size: {len(main_content)} bytes")
    else:
        print("<main> not found directly!")
        main_content = html

    # Sections in main
    sections = re.findall(r'<section[^>]*class=["\']([^"\']*)["\'][^>]*>', main_content)
    print(f"Sections ({len(sections)}):")
    for s in sections:
        print(f"  - {s}")

    # Headings
    headings = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', main_content, re.DOTALL)
    print(f"\nHeadings ({len(headings)}):")
    for tag, text in headings:
        clean = re.sub(r'<[^>]+>', '', text).strip()
        clean = ' '.join(clean.split())
        print(f"  <{tag}> {clean}")

    # SVGs and Images
    svgs = len(re.findall(r'<svg[^>]*>', main_content))
    imgs = len(re.findall(r'<img[^>]*>', main_content))
    scripts = len(re.findall(r'<script[^>]*>', main_content))
    print(f"\nElements: {svgs} SVGs, {imgs} Images, {scripts} Scripts")
