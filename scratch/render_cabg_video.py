import os, subprocess, json

FFMPEG = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')
assert os.path.exists(FFMPEG), f"FFmpeg not found at {FFMPEG}"

scenes_dir = os.path.abspath('scratch/cabg_scenes')
scratch_dir = os.path.abspath('scratch')
public_videos = os.path.abspath('public/videos')
os.makedirs(public_videos, exist_ok=True)

# 1. Master Audio Assembly
# Durations:
# Scene 1: delay 500ms
# Scene 2: delay 11500ms
# Scene 3: delay 25500ms
# Scene 4: delay 40500ms
# Scene 5: delay 55000ms
# Scene 6: delay 70000ms

audio_cmd = [
    FFMPEG, '-y',
    '-i', os.path.join(scratch_dir, 'scene1_audio.wav'),
    '-i', os.path.join(scratch_dir, 'scene2_audio.wav'),
    '-i', os.path.join(scratch_dir, 'scene3_audio.wav'),
    '-i', os.path.join(scratch_dir, 'scene4_audio.wav'),
    '-i', os.path.join(scratch_dir, 'scene5_audio.wav'),
    '-i', os.path.join(scratch_dir, 'scene6_audio.wav'),
    '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo',
    '-filter_complex',
    "[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay=500|500[a1];"
    "[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=11500|11500[a2];"
    "[2:a]aresample=48000,aformat=channel_layouts=stereo,adelay=25500|25500[a3];"
    "[3:a]aresample=48000,aformat=channel_layouts=stereo,adelay=40500|40500[a4];"
    "[4:a]aresample=48000,aformat=channel_layouts=stereo,adelay=55000|55000[a5];"
    "[5:a]aresample=48000,aformat=channel_layouts=stereo,adelay=70000|70000[a6];"
    "[6:a]atrim=duration=90[asil];"
    "[asil][a1][a2][a3][a4][a5][a6]amix=inputs=7:duration=first:dropout_transition=2[amaster]",
    '-map', '[amaster]',
    '-t', '90.00',
    '-c:a', 'pcm_s16le',
    os.path.join(scratch_dir, 'master_narration_90s.wav')
]

print("Assembling 90-second master audio...")
res = subprocess.run(audio_cmd, capture_output=True, text=True)
if res.returncode != 0:
    print("Audio Assembly Error:", res.stderr)
    exit(1)
print("Master narration audio successfully assembled!")

# 2. Render each scene video clip
# Scene specs: (image_name, duration_sec, scene_label)
scenes = [
    ('scene1.jpg', 11.2, "1 • Heart & Coronary Arteries"),
    ('scene2.jpg', 13.8, "2 • Plaque Buildup & Artery Narrowing"),
    ('scene3.jpg', 15.0, "3 • The Surgical Bypass Analogy"),
    ('scene4.jpg', 14.5, "4 • Healthy Graft Vessel Sources"),
    ('scene5.jpg', 15.0, "5 • Graft Attachment & Restored Flow"),
    ('scene6.jpg', 20.5, "6 • Recovery & Cardiac Rehabilitation")
]

clip_paths = []
for idx, (img, dur, label) in enumerate(scenes, 1):
    clip_p = os.path.join(scratch_dir, f'clip_scene{idx}.mp4')
    clip_paths.append(clip_p)
    img_p = os.path.join(scenes_dir, img)
    frames = int(dur * 30)

    # Zoom direction alternates for dynamic motion
    if idx % 2 == 1:
        zoom_expr = f"min(zoom+0.0006,1.15)"
        x_expr = "iw/2-(iw/zoom/2)"
        y_expr = "ih/2-(ih/zoom/2)"
    else:
        zoom_expr = f"if(eq(on,0),1.15,max(1.0,zoom-0.0006))"
        x_expr = "iw/2-(iw/zoom/2)"
        y_expr = "ih/2-(ih/zoom/2)"

    filter_str = (
        f"scale=1920:1080:force_original_aspect_ratio=increase,"
        f"crop=1920:1080,"
        f"zoompan=z='{zoom_expr}':d={frames}:x='{x_expr}':y='{y_expr}':s=1920x1080:fps=30,"
        f"fade=t=in:st=0:d=0.5,"
        f"fade=t=out:st={dur-0.5:.2f}:d=0.5,"
        f"drawtext=text='NUHAVI HEALTH • CLINICAL EDUCATION':font='Segoe UI':fontcolor=white@0.85:fontsize=22:x=60:y=50:box=1:boxcolor=0x0A1830@0.7:boxborderw=8,"
        f"drawtext=text='{label}':font='Segoe UI':fontcolor=0xE8C170:fontsize=32:x=60:y=970:box=1:boxcolor=0x0A1830@0.75:boxborderw=12"
    )

    cmd = [
        FFMPEG, '-y',
        '-loop', '1',
        '-t', str(dur),
        '-i', img_p,
        '-vf', filter_str,
        '-r', '30',
        '-c:v', 'libx264',
        '-pix_fmt', 'yuv420p',
        '-preset', 'fast',
        clip_p
    ]

    print(f"Rendering Clip {idx} ({dur}s)...")
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"Error rendering Clip {idx}:", res.stderr)
        exit(1)
    print(f"Clip {idx} rendered ({os.path.getsize(clip_p)} bytes)")

# 3. Concatenate video clips and mux with audio
concat_txt = os.path.join(scratch_dir, 'concat_list.txt')
with open(concat_txt, 'w', encoding='utf-8') as f:
    for cp in clip_paths:
        f.write(f"file '{cp.replace(chr(92), '/')}'\n")

final_mp4 = os.path.join(public_videos, 'cabg-explainer.mp4')

mux_cmd = [
    FFMPEG, '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', concat_txt,
    '-i', os.path.join(scratch_dir, 'master_narration_90s.wav'),
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '22',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    '-t', '90.00',
    final_mp4
]

print("Muxing final 90-second MP4 with H.264 video and AAC audio...")
res = subprocess.run(mux_cmd, capture_output=True, text=True)
if res.returncode != 0:
    print("Muxing Error:", res.stderr)
    exit(1)

print("SUCCESS!")
print(f"Final MP4 generated at: {final_mp4}")
print(f"File size: {os.path.getsize(final_mp4)} bytes ({os.path.getsize(final_mp4)/(1024*1024):.2f} MB)")
