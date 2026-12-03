import os, subprocess, json, re

uploaded = r'C:/Users/91818/.gemini/antigravity/brain/dac84c9a-66f7-4501-a1dc-e2aec6cc5d96/.user_uploaded/media_1795873041334_fb4657e9.jpg'
ffmpeg = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')

cmd = [ffmpeg, '-i', uploaded]
p = subprocess.run(cmd, capture_output=True, text=True)
for line in p.stderr.split('\n'):
    if 'Stream #' in line or 'Input #' in line or 'Duration:' in line:
        print(line)

print("\n=== FINDING ALL LOGO AND FAVICON FILES IN PUBLIC/ AND SRC/ ===")
for root, dirs, files in os.walk('.'):
    if any(ign in root for ign in ['node_modules', '.git', 'dist', 'scratch']):
        continue
    for f in files:
        fl = f.lower()
        if any(k in fl for k in ['logo', 'favicon', 'brand', 'icon']):
            fp = os.path.join(root, f)
            print(f"  {fp} ({os.path.getsize(fp)} bytes)")

print("\n=== SEARCHING CODEBASE FOR LOGO REFERENCES ===")
code_matches = {}
for root, dirs, files in os.walk('src'):
    for f in files:
        if f.endswith(('.astro', '.ts', '.js', '.jsx', '.tsx', '.json', '.html', '.css')):
            fp = os.path.join(root, f)
            try:
                with open(fp, 'r', encoding='utf-8', errors='ignore') as fl:
                    content = fl.read()
                    matches = re.findall(r'([^\s\'\"\`\<\>\(\)]*(?:logo|favicon)[^\s\'\"\`\<\>\(\)]*)', content, re.IGNORECASE)
                    if matches:
                        clean_matches = list(set([m for m in matches if '.' in m or 'logo' in m.lower()]))
                        if clean_matches:
                            code_matches[fp] = clean_matches
            except Exception as e:
                pass

for fp, matches in code_matches.items():
    print(f"{fp}:")
    for m in matches[:5]:
        print(f"   {m}")
