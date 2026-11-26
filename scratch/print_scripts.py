import json

scripts = json.load(open('scratch/all_9_scripts.json', encoding='utf-8'))
for s in scripts:
    print(f"\n=======================================================")
    print(f"ID: {s['id']} | Title: {s['title']} | Specialty: {s.get('specialtyTitle', s.get('specialtySlug'))}")
    print(f"Scenes count: {len(s['scenes'])}")
    for idx, sc in enumerate(s['scenes']):
        print(f"  Scene {idx+1} [{sc.get('time', '')}]: {sc['narration']}")
