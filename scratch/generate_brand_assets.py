import os, shutil, subprocess

uploaded_src = r'C:/Users/91818/.gemini/antigravity/brain/dac84c9a-66f7-4501-a1dc-e2aec6cc5d96/.user_uploaded/media_1795873801379_83d606da.jpg'
ffmpeg = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')

public_brand = os.path.abspath('public/images/brand')
dist_brand = os.path.abspath('dist/images/brand')
os.makedirs(public_brand, exist_ok=True)
os.makedirs(dist_brand, exist_ok=True)

# 1. Save full logo as JPG and PNG in public/images/brand/ and dist/images/brand/
full_jpg = os.path.join(public_brand, 'nuhavi-health-logo.jpg')
full_png = os.path.join(public_brand, 'nuhavi-health-logo.png')

shutil.copy2(uploaded_src, full_jpg)
shutil.copy2(uploaded_src, os.path.join(dist_brand, 'nuhavi-health-logo.jpg'))

# High quality PNG
subprocess.run([ffmpeg, '-y', '-i', uploaded_src, full_png], capture_output=True)
shutil.copy2(full_png, os.path.join(dist_brand, 'nuhavi-health-logo.png'))

print(f"Full logo saved to {full_jpg} and {full_png}")

# 2. Extract Icon Portion:
# In previous measurement, icon bbox: x=336..551 (w=216), y=209..424 (h=216)
# Let's crop x=336, y=209, w=216, h=216 with high quality
icon_png = os.path.join(public_brand, 'nuhavi-icon.png')
subprocess.run([
    ffmpeg, '-y',
    '-i', uploaded_src,
    '-filter:v', 'crop=216:216:336:209',
    icon_png
], capture_output=True)
shutil.copy2(icon_png, os.path.join(dist_brand, 'nuhavi-icon.png'))
print(f"Icon portion saved to {icon_png}")

# 3. Generate Favicon sizes (16x16, 32x32, 180x180, 192x192, 512x512)
favicons = [
    ('favicon-16x16.png', 16),
    ('favicon-32x32.png', 32),
    ('apple-touch-icon.png', 180),
    ('icon-192.png', 192),
    ('icon-512.png', 512),
]

for name, size in favicons:
    dst_pub = os.path.join('public', name)
    dst_dist = os.path.join('dist', name)
    subprocess.run([
        ffmpeg, '-y',
        '-i', icon_png,
        '-filter:v', f'scale={size}:{size}',
        dst_pub
    ], capture_output=True)
    shutil.copy2(dst_pub, dst_dist)
    print(f"Generated {name} ({size}x{size})")

# Generate favicon.ico (using 32x32)
subprocess.run([
    ffmpeg, '-y',
    '-i', os.path.join('public', 'favicon-32x32.png'),
    os.path.join('public', 'favicon.ico')
], capture_output=True)
shutil.copy2(os.path.join('public', 'favicon.ico'), os.path.join('dist', 'favicon.ico'))
print("Generated favicon.ico")

# Generate favicon.svg using embedded base64 of the icon
import base64
with open(os.path.join('public', 'favicon-32x32.png'), 'rb') as f:
    b64 = base64.b64encode(f.read()).decode('utf-8')

svg_content = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <image width="32" height="32" href="data:image/png;base64,{b64}"/>
</svg>'''

with open('public/favicon.svg', 'w', encoding='utf-8') as f:
    f.write(svg_content)
with open('dist/favicon.svg', 'w', encoding='utf-8') as f:
    f.write(svg_content)

print("Generated favicon.svg")
print("All brand and favicon assets created successfully!")
