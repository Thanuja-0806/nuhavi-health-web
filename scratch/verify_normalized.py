import os, subprocess, json, shutil

ffmpeg_path = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')
public_dir = os.path.abspath('public/videos')
dist_dir = os.path.abspath('dist/videos')

target_videos = [
    'nuhavi-cardiology-heart-bypass-surgery.mp4',
    'nuhavi-cardiology-angioplasty-stenting.mp4',
    'nuhavi-oncology-car-t-cell-therapy.mp4',
    'nuhavi-oncology-chemotherapy-radiation-therapy.mp4',
    'nuhavi-neurology-deep-brain-stimulation.mp4',
    'nuhavi-orthopedics-knee-hip-replacement.mp4',
    'nuhavi-spine-minimally-invasive-surgery.mp4',
    'nuhavi-ivf-treatment.mp4',
    'nuhavi-bone-marrow-transplant.mp4',
    'nuhavi-kidney-transplant.mp4',
    'cabg-explainer.mp4'
]

audit_file = 'scratch/loudness_analysis.json'
orig_lookup = {}
if os.path.exists(audit_file):
    with open(audit_file, 'r', encoding='utf-8') as f:
        data_list = json.load(f)
        for item in data_list:
            orig_lookup[item.get('file')] = item

results = []

for v in target_videos:
    src_file = os.path.join(public_dir, v)
    if not os.path.exists(src_file):
        continue
    
    cmd = [
        ffmpeg_path,
        '-i', src_file,
        '-af', 'loudnorm=print_format=json',
        '-f', 'null', '-'
    ]
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    stderr = p.stderr
    
    start_idx = stderr.rfind('{')
    end_idx = stderr.rfind('}')
    if start_idx != -1 and end_idx != -1:
        json_str = stderr[start_idx:end_idx+1]
        try:
            data = json.loads(json_str)
            orig_item = orig_lookup.get(v, {})
            orig_lufs = orig_item.get('input_i', 'N/A')
            orig_tp = orig_item.get('input_tp', 'N/A')
            results.append({
                'filename': v,
                'before_lufs': orig_lufs,
                'before_tp': orig_tp,
                'after_lufs': float(data.get('input_i', 0)),
                'after_tp': float(data.get('input_tp', 0)),
                'after_lra': float(data.get('input_lra', 0))
            })
        except Exception as e:
            print(f'Failed parsing json for {v}: {e}')
    
    if os.path.exists(dist_dir):
        dst_file = os.path.join(dist_dir, v)
        shutil.copy2(src_file, dst_file)

with open('scratch/normalized_verification.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)

print(f"\n=== NORMALIZATION VERIFICATION RESULTS ({len(results)} videos) ===")
print("| Video File | Before LUFS | After LUFS | Before Peak | After Peak | Status |")
print("|---|---|---|---|---|---|")
for r in results:
    fn = r['filename']
    b_l = r['before_lufs']
    a_l = r['after_lufs']
    b_t = r['before_tp']
    a_t = r['after_tp']
    status = "PASS (-16 LUFS)" if abs(a_l - (-16.0)) <= 1.0 and a_t <= -0.9 else "CHECK"
    print(f"| {fn} | {b_l} LUFS | {a_l:.2f} LUFS | {b_t} dBTP | {a_t:.2f} dBTP | {status} |")
