import os

dirs_to_check = [
    r'c:\Users\91818\OneDrive\Desktop',
    r'c:\Users\91818\OneDrive\Desktop\nuhavi-health-web',
    r'c:\Users\91818\Downloads',
    r'c:\Users\91818',
    r'C:\Users\91818\.gemini\antigravity\brain'
]

print("Scanning directories for zip and video files...")
for d in dirs_to_check:
    if not os.path.exists(d):
        continue
    try:
        entries = os.listdir(d)
        for e in entries:
            el = e.lower()
            if 'nuhavi' in el or 'video' in el or el.endswith('.zip') or el.endswith('.rar') or el.endswith('.7z'):
                full_path = os.path.join(d, e)
                is_dir = os.path.isdir(full_path)
                size = os.path.getsize(full_path) if not is_dir else 0
                print(f"Path: {full_path} | IsDir: {is_dir} | Size: {size}")
    except Exception as err:
        print(f"Error reading {d}: {err}")
