import os, glob, subprocess, json, re

FFMPEG = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')

video_files = sorted(glob.glob('public/videos/*.mp4'))
print(f"Found {len(video_files)} MP4 files in public/videos.")

results = []

for v in video_files:
    fname = os.path.basename(v)
    cmd = [
        FFMPEG, '-i', v,
        '-af', 'loudnorm=I=-16:TP=-1.0:LRA=11:print_format=json',
        '-f', 'null', '-'
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    
    # Extract json block from stderr
    stderr = res.stderr
    json_match = re.search(r'\{\s*"input_i"\s*:.*?\}', stderr, re.DOTALL)
    if json_match:
        try:
            data = json.loads(json_match.group(0))
            input_i = float(data.get("input_i", -99))
            input_tp = float(data.get("input_tp", -99))
            input_lra = float(data.get("input_lra", -99))
            input_thresh = float(data.get("input_thresh", -99))
            results.append({
                "file": fname,
                "path": v,
                "input_i": input_i,
                "input_tp": input_tp,
                "input_lra": input_lra,
                "raw": data
            })
        except Exception as e:
            results.append({"file": fname, "path": v, "error": str(e)})
    else:
        results.append({"file": fname, "path": v, "error": "No loudnorm json found"})

print(f"{'FILE':<52} | {'INPUT I (LUFS)':<15} | {'TRUE PEAK (dBTP)':<18} | {'LRA':<6}")
print("-" * 100)
for r in results:
    if "input_i" in r:
        print(f"{r['file']:<52} | {r['input_i']:<15.2f} | {r['input_tp']:<18.2f} | {r['input_lra']:<6.2f}")
    else:
        print(f"{r['file']:<52} | {r.get('error', 'error')}")

with open('scratch/loudness_analysis.json', 'w') as f:
    json.dump(results, f, indent=2)
