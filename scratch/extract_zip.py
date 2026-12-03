import os, zipfile, shutil

zip_path = r'C:\Users\91818\Downloads\nuhavivideos.zip'
dest_dir = os.path.abspath('scratch/nuhavivideos')

if os.path.exists(dest_dir):
    shutil.rmtree(dest_dir, ignore_errors=True)
os.makedirs(dest_dir, exist_ok=True)

print(f"Extracting {zip_path} to {dest_dir}...")
with zipfile.ZipFile(zip_path, 'r') as z:
    for item in z.infolist():
        print(f"Extracting: {item.filename} ({item.file_size} bytes)")
        z.extract(item, dest_dir)

print("\nExtraction complete. Listing all extracted files:")
for root, dirs, files in os.walk(dest_dir):
    for f in files:
        fp = os.path.join(root, f)
        print(f"  {os.path.relpath(fp, dest_dir)} ({os.path.getsize(fp)} bytes)")
