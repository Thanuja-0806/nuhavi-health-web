import os, json, re, zipfile

base_zip = os.path.abspath('scratch/nuhavivideos/nuhavivideos')
scripts_path = 'src/data/explainerScripts.ts'

with open(scripts_path, 'r', encoding='utf-8') as f:
    scripts_content = f.read()

# Load mapping data
with open('scratch/all_17_mappings.json', 'r', encoding='utf-8') as f:
    mappings = json.load(f)

new_scripts = []
for m in mappings:
    if m['num'] >= 11:
        # Extract narration from srt file in zip_captions
        narration_text = ""
        czip = os.path.join(base_zip, m['zip_captions'])
        if os.path.exists(czip):
            with zipfile.ZipFile(czip, 'r') as z:
                for zf in z.namelist():
                    if '-en-' in zf or 'English' in zf:
                        raw = z.read(zf).decode('utf-8', errors='ignore')
                        lines = [line.strip() for line in raw.split('\n') if line.strip() and not line.strip().isdigit() and '-->' not in line]
                        narration_text = " ".join(lines)
                        break
        
        words_count = len(narration_text.split()) if narration_text else 140
        
        script_obj = {
            "id": m['id'],
            "title": m['title'],
            "specialtySlug": m['specialtySlug'],
            "specialtyTitle": m['specialtyTitle'],
            "duration": m['duration'],
            "targetDurationSeconds": m['targetDurationSeconds'],
            "wordCount": f"{words_count} narration words",
            "style": "3D medical animation, warm medical palette, on-screen captions; no graphic surgical footage",
            "coreMessage": f"Plain-language animated clinical explainer: {m['title']}.",
            "targetAudience": f"Patients and families exploring {m['specialtyTitle']} treatment options in India.",
            "isProduced": True,
            "videoSrc": f"/videos/{m['dest_video']}",
            "posterSrc": f"/videos/{m['poster']}",
            "captionsSrc": f"/videos/{m['captions_vtt']}",
            "scenes": [
                {
                    "time": f"0:00-0:{m['targetDurationSeconds']}",
                    "visual": f"3D medical animation detailing {m['title']}",
                    "narration": narration_text,
                    "timestamp": f"0:00-0:{m['targetDurationSeconds']}",
                    "visualDirection": f"3D realistic medical animation illustrating {m['title']} and procedure steps",
                    "audioVoiceover": narration_text,
                    "onScreenGraphics": f"Nuhavi Health · {m['title']}"
                }
            ]
        }
        new_scripts.append(script_obj)

print(f"Generated {len(new_scripts)} new script objects.")

# Format as TypeScript code
ts_addition = ""
for s in new_scripts:
    s_json = json.dumps(s, indent=4)
    ts_addition += f",\n  {s_json}"

# Insert right before the closing bracket of explainerScriptsList
last_bracket_idx = scripts_content.rfind('];')
if last_bracket_idx != -1:
    updated_scripts = scripts_content[:last_bracket_idx] + ts_addition + "\n];\n"
    with open(scripts_path, 'w', encoding='utf-8') as f:
        f.write(updated_scripts)
    print("Successfully appended scripts 11-17 to src/data/explainerScripts.ts!")
else:
    print("Could not find closing bracket in explainerScripts.ts")
