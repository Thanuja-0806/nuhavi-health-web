import os, re
from html.parser import HTMLParser

def analyze_preview_file(filename):
    filepath = os.path.join('scratch', 'preview_latest', filename)
    with open(filepath, 'r', encoding='utf-8') as f:
        html = f.read()

    print(f"==================================================")
    print(f"ANALYSIS OF {filename} ({len(html)} bytes)")
    print(f"==================================================")

    # Title
    m_title = re.search(r'<title>(.*?)</title>', html, re.DOTALL)
    print("TITLE:", m_title.group(1).strip() if m_title else "None")

    # Meta description
    m_desc = re.search(r'<meta\s+name=["\']description["\']\s+content=["\'](.*?)["\']', html)
    print("META DESC:", m_desc.group(1).strip() if m_desc else "None")

    # Style block
    m_style = re.search(r'<style>(.*?)</style>', html, re.DOTALL)
    if m_style:
        style_content = m_style.group(1)
        print(f"Embedded CSS size: {len(style_content)} bytes")
        # Extract page-specific rules
        selectors = re.findall(r'([^{]+)\{', style_content)
        page_selectors = [s.strip() for s in selectors if not s.strip().startswith('.nhx-nav') and not s.strip().startswith('.nhx-foot')]
        print(f"Unique page selectors count: {len(page_selectors)}")
        print("Sample selectors:", page_selectors[:15])

    # Extract main content (everything between header and footer)
    # Header usually ends with </header> or </nav>
    header_end = html.find('</header>')
    if header_end == -1:
        header_end = html.find('</nav>')
    
    # Footer starts with <footer
    footer_start = html.find('<footer')

    if header_end != -1 and footer_start != -1:
        main_content = html[header_end:footer_start]
    else:
        main_content = html

    print(f"Main body length: {len(main_content)} bytes")

    # Find sections
    sections = re.findall(r'<section[^>]*class=["\']([^"\']*)["\'][^>]*>', main_content)
    print("Sections found:", sections)

    # Find all headings
    headings = re.findall(r'<(h[1-6])[^>]*>(.*?)</\1>', main_content, re.DOTALL)
    print("\nHeadings in main body:")
    for tag, text in headings:
        clean_text = re.sub(r'<[^>]+>', '', text).strip()
        clean_text = ' '.join(clean_text.split())
        print(f"  <{tag}>: {clean_text}")

    # Check for svg graphics
    svgs = re.findall(r'<svg[^>]*>', main_content)
    print(f"\nTotal inline SVGs: {len(svgs)}")

    # Check for images <img>
    imgs = re.findall(r'<img[^>]*>', main_content)
    print(f"Total <img> tags: {len(imgs)}")
    for img in imgs:
        print("  IMG:", img)

    # Check for buttons or CTAs
    links = re.findall(r'<a[^>]+href=["\']([^"\']*)["\'][^>]*>(.*?)</a>', main_content, re.DOTALL)
    print(f"\nTotal links in main body: {len(links)}")
    for href, ltext in links[:15]:
        clean_ltext = re.sub(r'<[^>]+>', '', ltext).strip()
        print(f"  Link: '{clean_ltext}' -> {href}")

analyze_preview_file('treatments.html')
print("\n" + "="*60 + "\n")
analyze_preview_file('how-it-works.html')
