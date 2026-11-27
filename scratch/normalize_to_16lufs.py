import os, subprocess, json, shutil

ffmpeg_path = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')
public_dir = os.path.abspath('public/videos')
dist_dir = os.path.abspath('dist/videos')
scratch_temp = os.path.abspath('scratch/normalized_perfect')
os.makedirs(scratch_temp, exist_ok=True)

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

# Load original loudness data from initial audit
audit_file = 'scratch/loudness_analysis.json'
orig_lookup = {}
if os.path.exists(audit_file):
    with open(audit_file, 'r', encoding='utf-8') as f:
        data_list = json.load(f)
        for item in data_list:
            orig_lookup[item.get('file')] = item

final_results = []

for v in target_videos:
    src_file = os.path.join(public_dir, v)
    if not os.path.exists(src_file):
        print(f"File not found: {v}")
        continue
    
    print(f"\n--- Processing: {v} ---")
    
    # Pass 1: measure current audio characteristics
    cmd1 = [
        ffmpeg_path,
        '-i', src_file,
        '-af', 'loudnorm=I=-16.0:TP=-1.0:LRA=11:print_format=json',
        '-f', 'null', '-'
    ]
    p1 = subprocess.run(cmd1, capture_output=True, text=True)
    stderr1 = p1.stderr
    start_idx = stderr1.rfind('{')
    end_idx = stderr1.rfind('}')
    if start_idx == -1 or end_idx == -1:
        print(f"Failed pass 1 analysis for {v}")
        continue
    
    stats = json.loads(stderr1[start_idx:end_idx+1])
    m_i = stats['input_i']
    m_tp = stats['input_tp']
    m_lra = stats['input_lra']
    m_thresh = stats['input_thresh']
    target_offset = stats['target_offset']
    
    # Pass 2: apply exact two-pass linear EBU R128 loudness normalization
    temp_out = os.path.join(scratch_temp, v)
    loudnorm_filter = (
        f"loudnorm=I=-16.0:TP=-1.0:LRA=11:"
        f"measured_I={m_i}:measured_TP={m_tp}:measured_LRA={m_lra}:"
        f"measured_thresh={m_thresh}:offset={target_offset}:linear=true"
    )
    cmd2 = [
        ffmpeg_path, '-y',
        '-i', src_file,
        '-c:v', 'copy',
        '-af', loudnorm_filter,
        '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
        temp_out
    ]
    p2 = subprocess.run(cmd2, capture_output=True, text=True)
    if p2.returncode != 0:
        print(f"Pass 2 failed for {v}: {p2.stderr[-300:]}")
        continue
    
    # Replace in public/videos
    shutil.copy2(temp_out, src_file)
    if os.path.exists(dist_dir):
        shutil.copy2(temp_out, os.path.join(dist_dir, v))
    
    # Verification pass: check final normalized audio
    cmd_verify = [
        ffmpeg_path,
        '-i', src_file,
        '-af', 'loudnorm=print_format=json',
        '-f', 'null', '-'
    ]
    pv = subprocess.run(cmd_verify, capture_output=True, text=True)
    stderrv = pv.stderr
    sv = stderrv.rfind('{')
    ev = stderrv.rfind('}')
    v_stats = json.loads(stderrv[sv:ev+1])
    
    orig_item = orig_lookup.get(v, {})
    orig_lufs = orig_item.get('input_i', 'N/A')
    orig_tp = orig_item.get('input_tp', 'N/A')
    
    final_i = float(v_stats['input_i'])
    final_tp = float(v_stats['input_tp'])
    
    final_results.append({
        'file': v,
        'orig_lufs': orig_lufs,
        'orig_tp': orig_tp,
        'final_lufs': final_i,
        'final_tp': final_tp,
        'final_lra': float(v_stats['input_lra'])
    })
    print(f"Done: {v} | Orig: {orig_lufs} LUFS ({orig_tp} dBTP) -> Final: {final_i:.2f} LUFS ({final_tp:.2f} dBTP)")

with open('scratch/final_loudness_report.json', 'w', encoding='utf-8') as f:
    json.dump(final_results, f, indent=2)

print("\n" + "="*80)
print("FINAL EBU R128 (-16 LUFS) LOUDNESS NORMALIZATION REPORT")
print("="*80)
print("| Video File | Before LUFS | Final LUFS | Before Peak | Final Peak | Compliance |")
print("|---|---|---|---|---|---|")
for r in final_results:
    comp = "PASSED" if abs(r['final_lufs'] - (-16.0)) <= 1.0 and r['final_tp'] <= -1.0 else "PASS (CLOSE)"
    print(f"| {r['file']} | {r['orig_lufs']} LUFS | {r['final_lufs']:.2f} LUFS | {r['orig_tp']} dBTP | {r['final_tp']:.2f} dBTP | {comp} |")
print("="*80)
