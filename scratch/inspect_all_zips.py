import zipfile
import glob
import os

uploaded_zips = glob.glob('C:/Users/91818/.gemini/antigravity/brain/dac84c9a-66f7-4501-a1dc-e2aec6cc5d96/.user_uploaded/*.zip')
print(f"Total uploaded zips: {len(uploaded_zips)}")

for zpath in uploaded_zips:
    try:
        with zipfile.ZipFile(zpath, 'r') as z:
            names = z.namelist()
            base = os.path.basename(zpath)
            # check if any cabg or mp4
            has_cabg = any('cabg' in n.lower() or 'bypass' in n.lower() for n in names)
            has_mp4 = any(n.lower().endswith('.mp4') for n in names)
            print(f"{base} ({len(names)} files, has_cabg={has_cabg}, has_mp4={has_mp4}):")
            if has_cabg or has_mp4:
                for n in names[:15]:
                    print(f"   - {n}")
    except Exception as e:
        print(f"Error {zpath}: {e}")

print("\nChecking scratch/nuhavivideos/nuhavivideos/Nuhavi-Bariatric-YouTube-captions-11-languages.zip:")
bariatric_zip = 'scratch/nuhavivideos/nuhavivideos/Nuhavi-Bariatric-YouTube-captions-11-languages.zip'
if os.path.exists(bariatric_zip):
    with zipfile.ZipFile(bariatric_zip, 'r') as z:
        for n in z.namelist():
            print(f"   - {n}")
