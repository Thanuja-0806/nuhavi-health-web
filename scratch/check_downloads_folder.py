import os, glob

dl_path = r"C:\Users\91818\Downloads"
files = glob.glob(os.path.join(dl_path, "*"))
# sort by mtime desc
files.sort(key=lambda x: os.path.getmtime(x), reverse=True)

print("Recent files in Downloads:")
for f in files[:25]:
    try:
        mt = os.path.getmtime(f)
        sz = os.path.getsize(f)
        bn = os.path.basename(f)
        print(f"  {bn} ({sz:,} bytes)")
    except:
        pass
