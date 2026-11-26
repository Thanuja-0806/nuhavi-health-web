import os, glob

# Check git log or diff
print("=== GIT SEARCH ===")
import subprocess
try:
    r = subprocess.run(["git", "log", "-S", "Families in India", "--oneline"], capture_output=True, text=True)
    print("Git log -S 'Families in India':", r.stdout)
    r2 = subprocess.run(["git", "log", "-S", "For Doctors", "--oneline"], capture_output=True, text=True)
    print("Git log -S 'For Doctors':", r2.stdout)
    r3 = subprocess.run(["git", "log", "-S", "For Referring Doctors", "--oneline"], capture_output=True, text=True)
    print("Git log -S 'For Referring Doctors':", r3.stdout)
except Exception as e:
    print("Git error:", e)

# Check scratch or other markdown files
print("\n=== SEARCH IN PROJECT & DOWNLOADS ===")
for root, dirs, files in os.walk("."):
    if ".git" in root or "node_modules" in root or ".astro" in root or "dist" in root:
        continue
    for f in files:
        if f.endswith((".ts", ".astro", ".md", ".json", ".txt", ".html")):
            path = os.path.join(root, f)
            try:
                with open(path, "r", encoding="utf-8", errors="ignore") as file:
                    txt = file.read()
                    if "Families in India" in txt or "families-in-india" in txt.lower():
                        print(f"Found in {path}!")
            except:
                pass
