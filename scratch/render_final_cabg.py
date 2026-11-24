import os, subprocess, time

FFMPEG = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')
scenes_dir = os.path.abspath('scratch/cabg_scenes')
scratch_dir = os.path.abspath('scratch')
public_videos = os.path.abspath('public/videos')
os.makedirs(public_videos, exist_ok=True)

scenes = [
    ('scene1.jpg', 10.0, 300, "1 • Heart & Coronary Blood Supply", 0.0004),
    ('scene2.jpg', 15.0, 450, "2 • Plaque Buildup & Artery Narrowing", 0.0003),
    ('scene3.jpg', 15.0, 450, "3 • The Surgical Bypass Highway Analogy", 0.0003),
    ('scene4.jpg', 15.0, 450, "4 • Healthy Graft Vessel Sources", 0.0003),
    ('scene5.jpg', 15.0, 450, "5 • Graft Attachment & Restored Flow", 0.0003),
    ('scene6.jpg', 20.0, 600, "6 • Recovery & Cardiac Rehabilitation", 0.0002)
]

clip_paths = []

for idx, (img_name, dur, frames, label, zoom_rate) in enumerate(scenes, 1):
    clip_p = os.path.join(scratch_dir, f'clip{idx}.mp4')
    clip_paths.append(clip_p)
    img_p = os.path.join(scenes_dir, img_name)
    
    print(f"[{idx}/6] Rendering Scene {idx}: {label} ({dur}s, {frames} frames)...")
    t0 = time.time()
    
    # Filter string without -loop 1: zoompan creates frames directly
    filter_str = (
        f"scale=1920:1080:force_original_aspect_ratio=increase,"
        f"crop=1920:1080,"
        f"zoompan=z='min(zoom+{zoom_rate},1.12)':d={frames}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=30,"
        f"fade=t=in:st=0:d=0.5,"
        f"fade=t=out:st={dur-0.5:.2f}:d=0.5,"
        f"drawtext=text='NUHAVI HEALTH • CLINICAL EDUCATION':font='Segoe UI':fontcolor=white@0.85:fontsize=22:x=60:y=50:box=1:boxcolor=0x0A1830@0.7:boxborderw=8,"
        f"drawtext=text='{label}':font='Segoe UI':fontcolor=0xE8C170:fontsize=32:x=60:y=970:box=1:boxcolor=0x0A1830@0.75:boxborderw=12"
    )
    
    cmd = [
        FFMPEG, '-y',
        '-i', img_p,
        '-vf', filter_str,
        '-r', '30',
        '-c:v', 'libx264',
        '-pix_fmt', 'yuv420p',
        '-preset', 'veryfast',
        clip_p
    ]
    
    res = subprocess.run(cmd, capture_output=True, text=True)
    t1 = time.time()
    if res.returncode != 0:
        print(f"ERROR rendering clip {idx}:", res.stderr)
        exit(1)
    
    size_mb = os.path.getsize(clip_p) / (1024 * 1024)
    print(f" -> Scene {idx} done in {t1-t0:.2f}s ({size_mb:.2f} MB)")

# Concatenation and muxing with master audio
concat_file = os.path.join(scratch_dir, 'clips_concat.txt')
with open(concat_file, 'w', encoding='utf-8') as f:
    for cp in clip_paths:
        f.write(f"file '{cp.replace(chr(92), '/')}'\n")

final_mp4 = os.path.join(public_videos, 'cabg-explainer.mp4')
master_audio = os.path.join(scratch_dir, 'master_narration_90s.wav')

print("Concatenating 6 clips and muxing with master audio...")
t0 = time.time()
mux_cmd = [
    FFMPEG, '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', concat_file,
    '-i', master_audio,
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '20',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-ac', '2',
    '-t', '90.00',
    final_mp4
]

res = subprocess.run(mux_cmd, capture_output=True, text=True)
t1 = time.time()
if res.returncode != 0:
    print("Muxing error:", res.stderr)
    exit(1)

print(f"Muxing completed in {t1-t0:.2f}s!")
final_size_mb = os.path.getsize(final_mp4) / (1024 * 1024)
print(f"FINAL CABG EXPLAINER MP4: {final_mp4}")
print(f"Size: {final_size_mb:.2f} MB ({os.path.getsize(final_mp4)} bytes)")
