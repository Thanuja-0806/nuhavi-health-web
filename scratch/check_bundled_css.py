css_path = 'dist/_astro/BaseLayout.C8aVZgnH.css'
with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

print('CSS total length:', len(css))
print('Contains .nh-pg:', '.nh-pg' in css)
print('Contains .nh-legal:', '.nh-legal' in css)
print('Contains .nh-toc:', '.nh-toc' in css)
print('Contains .nh-video:', '.nh-video' in css)
print('Contains .nh-compare:', '.nh-compare' in css)
print('Contains .nh-card:', '.nh-card' in css)
