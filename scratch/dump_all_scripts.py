import re, json

with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# Find start of list
list_start = text.find('explainerScriptsList: ExplainerScript[] = [')
# Parse each script block
pattern = r'\{\s*"id":\s*"(script-(?:0[2-9]|10))".*?\n  \}'
matches = re.finditer(pattern, text[list_start:], re.DOTALL)

all_scripts = []
for m in matches:
    block = m.group(0)
    sid = re.search(r'"id":\s*"([^"]+)"', block).group(1)
    title = re.search(r'"title":\s*"([^"]+)"', block).group(1)
    specialty = re.search(r'"specialtySlug":\s*"([^"]+)"', block).group(1)
    specialty_title = re.search(r'"specialtyTitle":\s*"([^"]+)"', block).group(1)
    dur = re.search(r'"duration":\s*"([^"]+)"', block).group(1)
    
    # Extract scenes
    scenes_raw = re.findall(r'\{\s*"time":\s*"([^"]+)".*?"narration":\s*"([^"]+)"', block, re.DOTALL)
    
    script_data = {
        "id": sid,
        "title": title,
        "specialtySlug": specialty,
        "specialtyTitle": specialty_title,
        "duration": dur,
        "scenes": [{"time": t, "narration": n} for t, n in scenes_raw]
    }
    all_scripts.append(script_data)

with open('scratch/all_9_scripts.json', 'w', encoding='utf-8') as out:
    json.dump(all_scripts, out, indent=2)

print(f"Dumped {len(all_scripts)} scripts to scratch/all_9_scripts.json:")
for s in all_scripts:
    print(f"- {s['id']}: {s['title']} ({len(s['scenes'])} scenes)")
