import os
import glob

matches = []
for root, dirs, files in os.walk("."):
    # skip node_modules, .git, dist, .astro
    if any(p in root for p in ["node_modules", ".git", "dist", ".astro", "brain"]):
        continue
    for f in files:
        fl = f.lower()
        if any(k in fl for k in ["logo", "brand", "nuhavi", "icon", "svg", "png"]):
            matches.append(os.path.join(root, f))

for m in sorted(matches):
    print(m, f"({os.path.getsize(m)} bytes)")
