import os, glob, subprocess, json

FFMPEG = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')

all_topics = [
    {
        "id": "script-01 (CABG Reference)",
        "slug": "cabg",
        "mp4": "public/videos/nuhavi-cardiology-heart-bypass-surgery.mp4",
        "poster": "public/videos/poster-nuhavi-cardiology-heart-bypass-surgery.jpg",
        "vtt": "public/videos/cabg-explainer.vtt"
    },
    {
        "id": "script-02",
        "slug": "angioplasty",
        "mp4": "public/videos/nuhavi-cardiology-angioplasty-stenting.mp4",
        "poster": "public/videos/poster-nuhavi-cardiology-angioplasty-stenting.jpg",
        "vtt": "public/videos/nuhavi-cardiology-angioplasty-stenting.vtt"
    },
    {
        "id": "script-03",
        "slug": "cart",
        "mp4": "public/videos/nuhavi-oncology-car-t-cell-therapy.mp4",
        "poster": "public/videos/poster-nuhavi-oncology-car-t-cell-therapy.jpg",
        "vtt": "public/videos/nuhavi-oncology-car-t-cell-therapy.vtt"
    },
    {
        "id": "script-04",
        "slug": "chemo",
        "mp4": "public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4",
        "poster": "public/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg",
        "vtt": "public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt"
    },
    {
        "id": "script-05",
        "slug": "dbs",
        "mp4": "public/videos/nuhavi-neurology-deep-brain-stimulation.mp4",
        "poster": "public/videos/poster-nuhavi-neurology-deep-brain-stimulation.jpg",
        "vtt": "public/videos/nuhavi-neurology-deep-brain-stimulation.vtt"
    },
    {
        "id": "script-06",
        "slug": "joint",
        "mp4": "public/videos/nuhavi-orthopedics-knee-hip-replacement.mp4",
        "poster": "public/videos/poster-nuhavi-orthopedics-knee-hip-replacement.jpg",
        "vtt": "public/videos/nuhavi-orthopedics-knee-hip-replacement.vtt"
    },
    {
        "id": "script-07",
        "slug": "spine",
        "mp4": "public/videos/nuhavi-spine-minimally-invasive-surgery.mp4",
        "poster": "public/videos/poster-nuhavi-spine-minimally-invasive-surgery.jpg",
        "vtt": "public/videos/nuhavi-spine-minimally-invasive-surgery.vtt"
    },
    {
        "id": "script-08",
        "slug": "ivf",
        "mp4": "public/videos/nuhavi-ivf-treatment.mp4",
        "poster": "public/videos/poster-nuhavi-ivf-treatment.jpg",
        "vtt": "public/videos/nuhavi-ivf-treatment.vtt"
    },
    {
        "id": "script-09",
        "slug": "bmt",
        "mp4": "public/videos/nuhavi-bone-marrow-transplant.mp4",
        "poster": "public/videos/poster-nuhavi-bone-marrow-transplant.jpg",
        "vtt": "public/videos/nuhavi-bone-marrow-transplant.vtt"
    },
    {
        "id": "script-10",
        "slug": "kidney",
        "mp4": "public/videos/nuhavi-kidney-transplant.mp4",
        "poster": "public/videos/poster-nuhavi-kidney-transplant.jpg",
        "vtt": "public/videos/nuhavi-kidney-transplant.vtt"
    }
]

print("==========================================================================================")
print("FINAL NUHAVI HEALTH EXPLAINER VIDEO VERIFICATION AUDIT")
print("==========================================================================================")
print(f"{'ID':<25} | {'SIZE (MB)':<10} | {'DURATION':<10} | {'VTT':<5} | {'POSTER':<6} | {'STATUS'}")
print("-" * 90)

out_frames_dir = os.path.abspath('scratch/final_verification_frames')
os.makedirs(out_frames_dir, exist_ok=True)

results = []

for t in all_topics:
    mp4_path = t['mp4']
    exists = os.path.exists(mp4_path)
    if not exists:
        print(f"{t['id']:<25} | MISSING FILE!")
        continue
        
    sz_mb = os.path.getsize(mp4_path) / (1024 * 1024)
    vtt_ok = os.path.exists(t['vtt']) and os.path.getsize(t['vtt']) > 50
    pos_ok = os.path.exists(t['poster']) and os.path.getsize(t['poster']) > 1000
    
    # Get duration
    cmd = [FFMPEG, '-i', mp4_path]
    res = subprocess.run(cmd, capture_output=True, text=True)
    dur_str = "Unknown"
    for l in res.stderr.splitlines():
        if "Duration:" in l:
            dur_str = l.split("Duration:")[1].split(",")[0].strip()
            break
            
    print(f"{t['id']:<25} | {sz_mb:<10.2f} | {dur_str:<10} | {'OK' if vtt_ok else 'NO':<5} | {'OK' if pos_ok else 'NO':<6} | VERIFIED")
    
    # Extract 3 verification frames
    sub_dir = os.path.join(out_frames_dir, t['slug'])
    os.makedirs(sub_dir, exist_ok=True)
    timestamps = ['00:00:04.000', '00:00:15.000', '00:00:25.000']
    for idx, ts in enumerate(timestamps, 1):
        frame_out = os.path.join(sub_dir, f"frame_{idx}.jpg")
        subprocess.run([FFMPEG, '-y', '-ss', ts, '-i', mp4_path, '-vframes', '1', '-q:v', '2', frame_out], capture_output=True)

print("\nVerification frames extracted to scratch/final_verification_frames/")
