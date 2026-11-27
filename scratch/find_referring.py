import os

for root, dirs, files in os.walk("src"):
    for f in files:
        if f.endswith((".astro", ".ts", ".js", ".json", ".md")):
            p = os.path.join(root, f)
            with open(p, "r", encoding="utf-8", errors="ignore") as file:
                lines = file.readlines()
            for idx, line in enumerate(lines, 1):
                if "Referring" in line or "referring" in line:
                    print(f"{p}:{idx}: {line.strip()}")
