import re

with open('src/pages/en/videos/index.astro', 'r', encoding='utf-8') as f:
    v_content = f.read()

print("=== VIDEOS DEFINED IN src/pages/en/videos/index.astro ===")
# Look for video list or items in videos/index.astro
items = re.findall(r'\{\s*id:\s*[\'"]([^\'"]+)[\'"][\s\S]*?title:\s*[\'"]([^\'"]+)[\'"][\s\S]*?specialty:\s*[\'"]([^\'"]+)[\'"][\s\S]*?videoSrc:\s*[\'"]([^\'"]+)[\'"][\s\S]*?articleHref:\s*[\'"]([^\'"]+)[\'"]', v_content)

print(f"Total video items found in videos/index.astro: {len(items)}")
for item in items:
    vid_id, title, spec, src, href = item
    print(f"ID: {vid_id}\n  Title: {title}\n  Spec: {spec}\n  Src: {src}\n  Href: {href}\n")

if not items:
    # Maybe different structure
    print("Searching for videoSrc in videos/index.astro:")
    for line in v_content.splitlines():
        if 'videoSrc' in line or 'articleHref' in line or '.mp4' in line:
            print(line.strip())
