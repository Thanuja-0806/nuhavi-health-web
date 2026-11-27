import glob, os

kc_pages = glob.glob('dist/en/knowledge-centre/**/*.html', recursive=True)
print(f"Total Knowledge Centre built HTML files in dist: {len(kc_pages)}")

specialties = set()
for p in kc_pages:
    rel = os.path.relpath(p, 'dist/en/knowledge-centre').replace('\\', '/')
    parts = rel.split('/')
    if len(parts) > 1 and parts[0] not in ('search', 'videos'):
        specialties.add(parts[0])

print(f"Specialties covered ({len(specialties)}):", sorted(specialties))
print(f"Search page exists: {os.path.exists('dist/en/knowledge-centre/search/index.html')}")
